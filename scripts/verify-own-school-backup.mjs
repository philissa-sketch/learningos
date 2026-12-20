/**
 * verify-own-school-backup — Dec 20, 2026. PLATFORM scope.
 *
 * The audit found that schools keeping their records in a database of their
 * own were in NONE of the automatic backups: the backup read only databases
 * named with DB_PREFIX. A year of answers, tests, writing and grades had no
 * copy anywhere. This holds:
 *
 *   1. Every own-school database at the address is backed up, each in its own
 *      file; platform databases and the platform's helper databases are not.
 *   2. The own-school files are NOT mixed into the migration file (its restore
 *      would write them into the wrong school).
 *   3. Restoring a school file puts missing rows back and never removes newer
 *      ones.
 *   4. The automatic backup writes latest, daily and monthly files for each
 *      school, and keeps the earlier copy when a school's rows drop.
 */
import 'fake-indexeddb/auto';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import Dexie from 'dexie';

const mod = (rel) => pathToFileURL(path.join(process.cwd(), rel)).href;
globalThis.location = { origin: 'https://test.example' };
const mem = {};
globalThis.localStorage = { getItem: (k) => mem[k] ?? null, setItem: (k, v) => { mem[k] = v; } };
const fails = [];
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails.push(m); };

// A platform school, a household, a school with its own database, and the platform's helpers.
const h = new Dexie('LearningOSDB_household'); h.version(1).stores({ academies: 'id' });
await h.academies.put({ id: 'kid' });
const plat = new Dexie('LearningOSDB_kid'); plat.version(1).stores({ attendance: '++id' });
await plat.attendance.add({ d: 1 });
const own = new Dexie('SomeSchool_kid2'); own.version(1).stores({ answers: '++id, itemId', meta: 'key' });
await own.answers.bulkAdd([{ itemId: 'q1', correct: true }, { itemId: 'q2', correct: false }]);
await own.meta.put({ key: 'name', value: 'Kid Two' });
const helper = new Dexie('LearningOS-recycle-bin'); helper.version(1).stores({ entries: '++seq' });
await helper.entries.add({ x: 1 });
[h, plat, own, helper].forEach((d) => d.close());

const fb = await import(mod('src/lib/fullBackup.js'));

// ---- 1 & 2 ----
const list = await fb.listOwnSchoolDatabases();
ok(list.length === 1 && list[0] === 'SomeSchool_kid2', 'only the own-school database is listed: ' + list.join(', '));
const backups = await fb.buildOwnSchoolBackups();
ok(backups.length === 1 && backups[0].file.kind === fb.OWN_SCHOOL_KIND, 'one own-school file is built');
ok(backups[0].file.manifest.totalRows === 3 && backups[0].file.tables.answers.length === 2, 'every row of every table is in it');
const full = await fb.buildFullBackup();
ok(!Object.keys(full.tables).some((k) => k.startsWith('SomeSchool_')), 'the migration file does not carry own-school tables');

// ---- 3: restore merges ----
{
  const fileCopy = JSON.parse(JSON.stringify(backups[0].file));
  const d = new Dexie('SomeSchool_kid2'); d.version(1).stores({ answers: '++id, itemId', meta: 'key' });
  await d.answers.delete(1); // a lost answer
  await d.answers.add({ itemId: 'q3', correct: true }); // newer work
  d.close();
  const r = await fb.restoreOwnSchoolFile(fileCopy);
  ok(r.rows === 3 && r.skipped.length === 0, 'restore writes every row in the file');
  const d2 = new Dexie('SomeSchool_kid2'); d2.version(1).stores({ answers: '++id, itemId', meta: 'key' });
  const items = (await d2.answers.toArray()).map((a) => a.itemId).sort().join();
  ok(items === 'q1,q2,q3', 'the lost answer is back and the newer one is kept: ' + items);
  d2.close();
  let threw = false;
  try { await fb.restoreOwnSchoolFile({ kind: 'something-else' }); } catch { threw = true; }
  ok(threw, 'a file that is not a school records file is refused');
  threw = false;
  try { await fb.restoreOwnSchoolFile({ ...fileCopy, database: 'NeverOpened_x' }); } catch { threw = true; }
  ok(threw, 'a school never opened on this computer is refused, not guessed at');
}

// ---- 4: the automatic backup ----
{
  const files = new Map();
  const dir = {
    name: 'LearningOS Backups',
    queryPermission: async () => 'granted',
    requestPermission: async () => 'granted',
    getDirectoryHandle: async () => dir,
    getFileHandle: async (n) => ({
      createWritable: async () => { let buf = ''; return { write: async (t) => { buf += t; }, close: async () => { files.set(n, buf); } }; },
      getFile: async () => ({ text: async () => files.get(n) })
    }),
    removeEntry: async (n) => { files.delete(n); },
    keys: async function* () { yield* [...files.keys()]; }
  };
  globalThis.window = { showDirectoryPicker: async () => dir };
  const ab = await import(mod('src/lib/autoBackup.js') + '?own');
  ab.__useMemorySettingsForTest();
  const first = await ab.chooseBackupFolder();
  ok(first.ok, 'automatic backup runs: ' + (first.error || ''));
  const fn = ab.schoolFileNames('SomeSchool_kid2');
  ok(files.has(fn.latest) && files.has(fn.daily) && files.has(fn.monthly), 'latest, daily and monthly school files are written');
  ok(JSON.parse(files.get(fn.latest)).tables.answers.length === 3, 'the school file holds the school records');
  ok(first.last.schools.includes('SomeSchool_kid2'), 'the status reports which schools were saved');

  const d = new Dexie('SomeSchool_kid2'); d.version(1).stores({ answers: '++id, itemId', meta: 'key' });
  await d.answers.clear();
  d.close();
  const second = await ab.runAutoBackup();
  ok(second.ok && !second.skipped, 'a change only in the own-school database is noticed and saved');
  const kept = [...files.keys()].filter((n) => n.startsWith(`${fn.base}kept-`));
  ok(kept.length === 1 && JSON.parse(files.get(kept[0])).tables.answers.length === 3, 'when school rows drop, the copy from before is kept');

  const names = [];
  for (let i = 1; i <= 20; i++) names.push(`${fn.base}2026-11-${String(i).padStart(2, '0')}.json`);
  names.push(fn.monthly, fn.latest);
  const pruned = ab.schoolFilesToPrune(names, 'SomeSchool_kid2');
  ok(pruned.length === 6 && !pruned.includes(fn.monthly) && !pruned.includes(fn.latest), 'school daily files capped at 14; monthly and latest never pruned');
}

process.exit(fails.length ? 1 : 0);
