// ---------------------------------------------------------------------------
// DELETED REWARD COPIES. Run: node scripts/verify-reward-cleanup.mjs
//
// The import used to re-add every deleted reward row from the other computer
// as a new deleted copy. These checks hold the fix (only real deletions come
// in), the one-time clear-out (never removes a live row or one a request
// points at), and the wiring in the store and the build.
// ---------------------------------------------------------------------------
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const moduleUrl = (rel) => pathToFileURL(path.join(REPO, rel)).href;
const read = (rel) => fs.readFileSync(path.join(REPO, rel), 'utf8');

let passed = 0;
const failures = [];
function ok(cond, label) {
  if (cond) { passed += 1; console.log('PASS  ' + label); }
  else { failures.push(label); console.log('FAIL  ' + label); }
}

const R = await import(moduleUrl('src/lib/rewardCleanup.js'));
const { mergeBySyncId } = await (async () => {
  // mergeBySyncId lives in the store, which needs a browser; copy its rule
  // through the source instead of importing the store.
  const src = read('src/store/useAppStore.js');
  const start = src.indexOf('export function mergeBySyncId');
  const end = src.indexOf('\n}\n', start) + 3;
  const body = src.slice(start, end).replace('export function', 'function');
  return { mergeBySyncId: new Function(body + '\nreturn mergeBySyncId;')() };
})();

const keyOf = (r) => r?.syncId || (r?.name ? `name:${r.name}` : null);
const fallback = (r) => (r?.name ? `name:${r.name}` : null);
const live = [
  { id: 1, syncId: 'a', name: 'Book', createdAt: '2026-08-01', updatedAt: '2026-08-01' },
  { id: 2, syncId: 'b', name: 'Kite', createdAt: '2026-08-01', updatedAt: '2026-08-01' }
];
const incoming = [
  { id: 50, syncId: 'x1', name: 'Book', deletedAt: '2026-11-27', updatedAt: '2026-11-27' },
  { id: 51, syncId: 'x2', name: 'Book', deletedAt: '2026-11-27', updatedAt: '2026-11-27' },
  { id: 9, syncId: 'b', name: 'Kite', deletedAt: '2026-12-01', updatedAt: '2026-12-01' },
  { id: 10, syncId: 'c', name: 'Drone', createdAt: '2026-12-02', updatedAt: '2026-12-02' }
];
const kept = R.importableRewards(live, incoming, keyOf);
ok(kept.length === 2 && kept.some((r) => r.syncId === 'b') && kept.some((r) => r.syncId === 'c'), 'only live rows and real deletions come in');
const merged = mergeBySyncId(live, kept, fallback);
ok(merged.changed.length === 2, 'importing the same file adds no deleted copies');
ok(merged.merged.find((r) => r.syncId === 'b')?.deletedAt, 'a deletion made on the other computer still travels');
const again = mergeBySyncId(merged.merged, R.importableRewards(merged.merged, incoming, keyOf), fallback);
ok(again.changed.length === 0, 'a second import of the same file changes nothing');

const rows = [
  { id: 1, deletedAt: null },
  { id: 2, deletedAt: '2026-11-27' },
  { id: 3, deletedAt: '2026-11-27' },
  { id: 4, deletedAt: '2026-11-27' }
];
const plan = R.planRewardTombstonePurge(rows, [{ rewardId: 3 }, { rewardId: null }]);
ok(JSON.stringify(plan.deleteIds) === JSON.stringify([2, 4]), 'clear-out removes deleted rows only, keeping one a request points at');
ok(R.planRewardTombstonePurge([], undefined).deleteIds.length === 0, 'empty input is safe');

const store = read('src/store/useAppStore.js');
ok(/if \(!meta\?\.rewardTombstonesPurged\)/.test(store) && /rewardTombstonesPurged: new Date/.test(store), 'the clear-out runs once and stamps itself');
ok(/importableRewards\(state\.rewards, importedData\.rewards/.test(store), 'the import filters incoming rewards');
ok(/export async function purgeRewardRows/.test(read('src/db/db.js')), 'the database has the purge writer');

const vite = read('vite.config.js');
ok(/manualChunks\(id\)/.test(vite) && /BIG_DATA_FOLDERS/.test(vite) && /school-shared/.test(vite), 'big school data folders get their own download files');

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) process.exit(1);
