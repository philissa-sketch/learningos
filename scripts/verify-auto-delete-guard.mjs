import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

/**
 * =============================================================================
 * AN AUTOMATIC REPAIR MAY NEVER DELETE A LEARNER'S WORK.  (Dec 20, 2026)
 * =============================================================================
 *
 * The parent: "I believe work went missing during audits, change of schedule,
 * trying to figure out how to balance the school work. What can we do for
 * that not to happen again?"
 *
 * Every delete the app makes on its own while loading a school goes through
 * one door, autoRepairDelete (src/lib/protectedWork.js). This check holds:
 *
 *   1. A row carrying work (completed, a grade, a score, feedback, text…) is
 *      never deleted by a clean-up.
 *   2. A duplicate carrying work is deleted only when its surviving copy
 *      already holds every piece of that work, with the same grade.
 *   3. Every row that IS deleted lands in the recycle bin first.
 *   4. The store's load function (_hydrateOnce) never calls a db.js delete
 *      function directly. A new clean-up that does fails the build.
 *   5. The auto-backup keeps a never-pruned monthly copy, and keeps the
 *      previous copy whenever rows drop.
 */

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const mod = (p) => pathToFileURL(path.join(ROOT, p)).href;
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const fails = [];
const ok = (cond, msg) => {
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${msg}`);
  if (!cond) fails.push(msg);
};

const pw = await import(mod('src/lib/protectedWork.js'));
const bin = await import(mod('src/lib/recycleBin.js'));
bin.__useMemoryRecycleBinForTest();

// ---- 1. work is protected ----
ok(pw.isProtectedWork({ id: 1, completed: true }), 'a completed row is protected');
ok(pw.isProtectedWork({ id: 1, grade: 'B-' }), 'a graded row is protected');
ok(pw.isProtectedWork({ id: 1, gradePercent: 0 }), 'a grade of 0% is still a grade');
ok(pw.isProtectedWork({ id: 1, feedback: 'Nice work' }), 'a row with feedback is protected');
ok(pw.isProtectedWork({ id: 1, status: 'in-progress' }), 'a row in progress is protected');
ok(!pw.isProtectedWork({ id: 1, completed: false, grade: null, status: 'not-started' }), 'an untouched seed row is not protected');
ok(!pw.isProtectedWork({ id: 1, notes: 'Seeded trip description', status: 'planned' }), 'seeded notes alone do not count as work');

{
  const rows = [
    { id: 'a', skillTitle: 'Nouns', completed: false },
    { id: 'b', skillTitle: 'Verbs', completed: true, grade: 'A-' }
  ];
  const plan = pw.planAutoDelete({ ids: ['a', 'b', 'zz'], rows });
  ok(plan.remove.map((r) => r.id).join() === 'a', 'retire clean-up deletes only the untouched row');
  ok(plan.keep.some((k) => k.id === 'b' && k.reason === 'carries-work'), 'the graded row is kept, with a reason');
  ok(plan.keep.some((k) => k.id === 'zz' && k.reason === 'unseen'), 'an id the caller cannot see is never deleted');
}

// ---- 2. duplicates ----
{
  const key = (r) => r.slotId;
  const keeper = { id: 1, slotId: 's1', grade: 'A', completedAt: '2026-10-01' };
  const sameWork = { id: 2, slotId: 's1', grade: 'A', completedAt: '2026-10-01' };
  const otherGrade = { id: 3, slotId: 's1', grade: 'C', completedAt: '2026-10-02' };
  const moreWork = { id: 4, slotId: 's1', grade: 'A', feedback: 'Redo the intro' };
  const orphan = { id: 5, slotId: 's9', grade: 'B' };
  const rows = [keeper, sameWork, otherGrade, moreWork, orphan];
  const plan = pw.planAutoDelete({ ids: [2, 3, 4, 5], rows, survivors: [keeper], keyOf: key });
  const removed = plan.remove.map((r) => r.id);
  ok(removed.includes(2), 'a true duplicate of the keeper may go');
  ok(!removed.includes(3), 'a copy with a DIFFERENT grade is kept');
  ok(!removed.includes(4), 'a copy holding feedback the keeper lacks is kept');
  ok(!removed.includes(5), 'a graded row with no surviving copy is kept');
}

// ---- 3. recycle bin ----
{
  const deletedIds = [];
  const rows = [
    { id: 10, title: 'old seed' },
    { id: 11, title: 'his work', completed: true }
  ];
  const res = await pw.autoRepairDelete({
    label: 'test clean-up',
    table: 'khanAcademyAssignments',
    ids: [10, 11],
    rows,
    remove: async (id) => deletedIds.push(id)
  });
  ok(deletedIds.join() === '10', 'only the untouched row reaches the database delete');
  ok(res.deleted.join() === '10' && res.kept.length === 1, 'the result reports what was deleted and what was kept');
  const entries = await bin.readRecycleBin();
  ok(entries.length === 1 && entries[0].row.id === 10 && entries[0].label === 'test clean-up', 'the deleted row is in the recycle bin with its reason');
}

// ---- 4. the load function uses the door ----
{
  const store = read('src/store/useAppStore.js');
  ok(/import \{ autoRepairDelete \} from '\.\.\/lib\/protectedWork\.js';/.test(store), 'the store imports autoRepairDelete');
  const start = store.indexOf('async _hydrateOnce()');
  ok(start > 0, 'found _hydrateOnce in the store');
  const after = store.slice(start + 10);
  const next = after.search(/\n  async [A-Za-z_]+\(/);
  const body = next > 0 ? after.slice(0, next) : after;
  const db = read('src/db/db.js');
  const deleteFns = [...db.matchAll(/export async function (delete[A-Za-z]*)\(/g)].map((m) => m[1]);
  ok(deleteFns.length > 5, `found the db.js delete functions (${deleteFns.length})`);
  const direct = [];
  for (const fn of deleteFns) {
    const re = new RegExp(`\\b${fn}\\s*\\(`, 'g');
    let m;
    while ((m = re.exec(body))) {
      const line = store.slice(0, start + 10 + m.index).split('\n').length;
      direct.push(`${fn} at useAppStore.js:${line}`);
    }
  }
  ok(direct.length === 0, 'no automatic clean-up calls a delete directly (use autoRepairDelete): ' + (direct.join(', ') || 'none'));
  ok((body.match(/autoRepairDelete\(/g) || []).length >= 14, 'every known clean-up goes through the door');
}

// ---- 5. backups remember further back than 14 days ----
{
  const ab = await import(mod('src/lib/autoBackup.js'));
  ok(ab.monthlyName(new Date(2026, 11, 20)) === 'learningos-migration-monthly-2026-12.json', 'monthly snapshot is named by month');
  const names = ['learningos-migration-monthly-2026-11.json', 'learningos-migration-latest.json'];
  for (let i = 1; i <= 20; i++) names.push(`learningos-migration-auto-2026-12-${String(i).padStart(2, '0')}.json`);
  ok(!ab.dailyFilesToPrune(names).some((n) => n.includes('monthly')), 'monthly snapshots are never pruned');
  const kept = [];
  for (let i = 1; i <= 35; i++) kept.push(`learningos-migration-kept-2026-12-${String(i % 28 + 1).padStart(2, '0')}T0${i % 10}-00.json`);
  ok(ab.keptFilesToPrune(kept).length === kept.length - ab.KEEP_DROP_COPIES, 'drop copies are capped, newest kept');
  const drops = ab.countDrops({ 'db::khan': 163, 'db::xp': 4 }, { 'db::khan': 153, 'db::xp': 9 });
  ok(drops.length === 1 && drops[0].before === 163 && drops[0].after === 153, 'a table with fewer rows is detected');
  ok(ab.countDrops(null, { a: 1 }).length === 0, 'no earlier backup -> no drop reported');
  ok(/keptName\(\)/.test(read('src/lib/autoBackup.js')) && /countDrops\(/.test(read('src/lib/autoBackup.js')), 'the backup writer saves the earlier copy when rows drop');
}

process.exit(fails.length ? 1 : 0);
