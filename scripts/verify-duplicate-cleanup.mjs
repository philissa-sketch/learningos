// ---------------------------------------------------------------------------
// THE DUPLICATE REWARD CLEANUP DOES WHAT IT SAYS, AND NOTHING ELSE.
// Run: node scripts/verify-duplicate-cleanup.mjs
//
// 206 reward rows across 34 real rewards, all created on four days in August
// 2026 when the seed migrations ran. Nothing has cleaned that table since.
//
// ---- WHY THIS GUARD ALSO WATCHES FIELD TRIPS, BY FORBIDDING THEM ----
//
// The first version of this pass deduped field trips too. It should not have:
// `planFieldTripDedupe` has done that since Sept 6, it ranks copies by
// `fieldTripKeepScore` so the row carrying real work wins rather than merely
// the oldest, and it keys on `fieldTripSyncId`, which resolves the rename map.
// The second implementation keyed on `destination|date` — the mutable key that
// CAUSED the original duplicates. `verify-book-swap` caught it.
//
// Section 4 below keeps that lesson enforced: there must be exactly one field
// trip dedupe in the store, and it must be the real one.
// ---------------------------------------------------------------------------
import fs from 'node:fs';

let pass = 0;
const fails = [];
const ok = (cond, label) => (cond ? (pass += 1) : fails.push(label));
const eq = (a, b, label) => ok(JSON.stringify(a) === JSON.stringify(b), `${label} (got ${JSON.stringify(a)})`);

const src = fs.readFileSync('src/store/useAppStore.js', 'utf8');
// The store's clean-ups delete through the guard (src/lib/protectedWork.js); hand the real one in.
const { autoRepairDelete } = await import('../src/lib/protectedWork.js');
(await import('../src/lib/recycleBin.js')).__useMemoryRecycleBinForTest();

// ---- extract and run the real function ------------------------------------
const start = src.indexOf('const retireDuplicateRewards = async () => {');
ok(start > -1, 'the rewards cleanup was found in the store');
let depth = 0, end = -1;
for (let i = src.indexOf('{', start); i < src.length; i += 1) {
  if (src[i] === '{') depth += 1;
  else if (src[i] === '}') { depth -= 1; if (depth === 0) { end = i + 1; break; } }
}
const fnSrc = src.slice(start, end);

async function run(rewardRows) {
  const deleted = [];
  const fn = new Function(
    'rewardRows', 'deleteRewardRecord', 'autoRepairDelete',
    `${fnSrc}; return retireDuplicateRewards();`
  );
  const n = await fn(rewardRows, async (id) => { deleted.push(id); }, autoRepairDelete);
  return { n, deleted, live: rewardRows.filter((r) => !r.deletedAt) };
}

// ---- 1. the collapse ------------------------------------------------------
{
  const rows = [
    { id: 5, catalogId: 'rw-screen', kind: 'reward', name: 'screen time' },
    { id: 2, catalogId: 'rw-screen', kind: 'reward', name: 'screen time' },
    { id: 9, catalogId: 'rw-screen', kind: 'reward', name: 'screen time' }
  ];
  const r = await run(rows);
  ok(r.n === 2, 'three copies collapse to one');
  eq(r.deleted.sort((a, b) => a - b), [5, 9], 'the LOWEST id survives');
  ok(rows.find((x) => x.id === 2).deletedAt === undefined, 'the survivor is not tombstoned');
  ok(rows.every((x) => !x.deletedAt || x.updatedAt === x.deletedAt),
    'a tombstone also stamps updatedAt — the import merge compares it, and without it the stale copy on the other computer wins');
  ok(rows.length === 3, 'no row leaves the array — soft delete, not splice');
}

// ---- 2. what is never touched ---------------------------------------------
{
  const rows = [
    { id: 1, catalogId: null, kind: 'reward', name: 'hand-made by her' },
    { id: 2, catalogId: null, kind: 'reward', name: 'also hand-made' },
    { id: 3, catalogId: 'rw-x', kind: 'reward', deletedAt: '2026-10-01T00:00:00.000Z' },
    { id: 4, catalogId: 'rw-x', kind: 'reward' }
  ];
  const r = await run(rows);
  ok(r.n === 0, 'a reward with no catalogId is unidentifiable, so never retired');
  ok(!rows.find((x) => x.id === 4).deletedAt, 'an already-tombstoned row is not a competitor, and the live one survives');
}
{
  const rows = [
    { id: 1, catalogId: 'rw-screen', kind: 'reward' },
    { id: 2, catalogId: 'rw-screen', kind: 'dream' }
  ];
  const r = await run(rows);
  ok(r.n === 0, 'the same catalogId under a different kind is a different reward');
}

// ---- 3. convergence -------------------------------------------------------
{
  const rows = [
    { id: 1, catalogId: 'rw-a', kind: 'reward' },
    { id: 2, catalogId: 'rw-a', kind: 'reward' },
    { id: 3, catalogId: 'rw-a', kind: 'reward' }
  ];
  const first = await run(rows);
  const second = await run(rows);
  const third = await run(rows);
  ok(first.n === 2, 'first run retires the copies');
  ok(second.n === 0 && third.n === 0, 'every later run is a no-op — it can run every boot and converge');
  ok(second.deleted.length === 0, '...and issues no writes once clean');
}

// ---- 4. FIELD TRIPS ARE NOT DEDUPED HERE ----------------------------------
// The lesson from the first version of this file, kept enforced.
ok(
  !/\$\{t\.destination\}\|\$\{t\.date/.test(src) && !/\$\{row\.destination\}\|\$\{row\.date/.test(src),
  'the mutable destination|date key — the one that CAUSED the duplicates — is not in the store'
);
ok(
  (src.match(/planFieldTripDedupe\(/g) || []).length >= 1,
  'field trips are deduped by planFieldTripDedupe, which ranks by fieldTripKeepScore and keys on fieldTripSyncId'
);
ok(
  !/retireDuplicates\(\s*fieldTripRows/.test(src),
  'there is no second field-trip dedupe beside it — one implementation, not two that disagree'
);
ok(
  /deleteRewardRecord\(|remove: deleteRewardRecord\b/.test(fnSrc) && !/db\.rewards\.delete/.test(fnSrc),
  'rewards are soft-deleted through the helper, never hard-deleted'
);
ok(
  !/deleteFieldTripRecord/.test(fnSrc),
  'the rewards pass does not reach into field trips at all'
);

// ---------------------------------------------------------------------------
for (const f of fails) console.log('FAIL  ' + f);
console.log(`\n${pass} passed / ${fails.length} failed`);
process.exit(fails.length ? 1 : 0);
