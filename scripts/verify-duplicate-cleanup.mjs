// ---------------------------------------------------------------------------
// THE AUGUST DUPLICATE CLEANUP DOES WHAT IT SAYS, AND NOTHING ELSE.
// Run: node scripts/verify-duplicate-cleanup.mjs
//
// Her database held 2,074 field-trip rows across 21 real destinations and 206
// reward rows across 34 real rewards — all of it created on three days in
// August 2026, when the v3→v4 seed migrations ran before the syncId merge key
// landed. The pass in _hydrateOnce retires the copies.
//
// This guard EXTRACTS THE REAL FUNCTION FROM useAppStore.js AND RUNS IT,
// rather than asserting the source contains some sentence. A check that goes
// red when the code gets better is testing the wrong thing, and this project
// has recorded that mistake eight times.
//
// The properties that matter are all "never touched" properties: a completed
// trip is Georgia record, and a wrong delete here is not recoverable from the
// other computer.
// ---------------------------------------------------------------------------
import fs from 'node:fs';

let pass = 0;
const fails = [];
const ok = (cond, label) => (cond ? (pass += 1) : fails.push(label));
const eq = (a, b, label) => ok(JSON.stringify(a) === JSON.stringify(b), `${label} (got ${JSON.stringify(a)})`);

// ---- extract the real function -------------------------------------------
const src = fs.readFileSync('src/store/useAppStore.js', 'utf8');
const start = src.indexOf('const retireDuplicates = async (');
ok(start > -1, 'retireDuplicates was found in the store');
let depth = 0, end = -1;
for (let i = src.indexOf('{', start); i < src.length; i += 1) {
  if (src[i] === '{') depth += 1;
  else if (src[i] === '}') { depth -= 1; if (depth === 0) { end = i + 1; break; } }
}
const fnSrc = src.slice(start, end);
const retireDuplicates = new Function(`${fnSrc}; return retireDuplicates;`)();

// a recording stand-in for the soft-delete helper
const makeRemover = () => {
  const called = [];
  return { called, fn: async (id) => { called.push(id); } };
};

const TRIP_KEY = (t) => (t.destination ? `${t.destination}|${t.date || ''}` : null);
const TRIP_PROTECTED = (t) => t.status === 'completed' || t.status === 'missed';
const REWARD_KEY = (r) => (r.catalogId ? `${r.kind || ''}|${r.catalogId}` : null);

// ---- 1. the basic collapse ------------------------------------------------
{
  const rows = [
    { id: 7, destination: 'Museum of Aviation', date: '2026-09-01', status: 'planned', syncId: 'uuid-a' },
    { id: 3, destination: 'Museum of Aviation', date: '2026-09-01', status: 'planned', syncId: 'ft::museum' },
    { id: 9, destination: 'Museum of Aviation', date: '2026-09-01', status: 'planned', syncId: 'Museum of Aviation|2026-09-01' }
  ];
  const r = makeRemover();
  const n = await retireDuplicates(rows, TRIP_KEY, TRIP_PROTECTED, r.fn);
  ok(n === 2, 'three copies collapse to one');
  eq(r.called.sort(), [7, 9], 'the LOWEST id survives — ids 7 and 9 retired, 3 kept');
  ok(rows.find((x) => x.id === 3).deletedAt === undefined, 'the survivor is not tombstoned');
  ok(rows.filter((x) => x.deletedAt).length === 2, 'the losers are tombstoned in memory too');
  ok(rows.every((x) => !x.deletedAt || x.updatedAt === x.deletedAt), 'a tombstone also stamps updatedAt — the import merge compares it');
  ok(rows.length === 3, 'no row is removed from the array — soft delete, not splice');
}

// ---- 2. the "never touched" properties ------------------------------------
{
  const rows = [
    { id: 1, destination: 'Victory Creek Waterfall', date: '2026-08-12', status: 'completed', hours: 2.5 },
    { id: 2, destination: 'Victory Creek Waterfall', date: '2026-08-12', status: 'completed', hours: 2.5 },
    { id: 3, destination: 'Chess Club', date: '2026-09-10', status: 'missed' },
    { id: 4, destination: 'Chess Club', date: '2026-09-10', status: 'missed' }
  ];
  const r = makeRemover();
  const n = await retireDuplicates(rows, TRIP_KEY, TRIP_PROTECTED, r.fn);
  ok(n === 0, 'a completed or missed trip is never retired, even in duplicate');
  ok(r.called.length === 0, '...and no delete is issued for one');
  ok(rows.every((x) => !x.deletedAt), '...and none is tombstoned');
}
{
  const rows = [
    { id: 1, destination: 'Zoo', date: '2026-09-01', status: 'planned', deletedAt: '2026-10-01T00:00:00.000Z' },
    { id: 2, destination: 'Zoo', date: '2026-09-01', status: 'planned' }
  ];
  const r = makeRemover();
  const n = await retireDuplicates(rows, TRIP_KEY, TRIP_PROTECTED, r.fn);
  ok(n === 0, 'an already-tombstoned row is not counted as a duplicate, and the live one survives');
  ok(!rows.find((x) => x.id === 2).deletedAt, '...the single live row is left alone');
}
{
  const rows = [
    { id: 1, destination: '', date: '2026-09-01', status: 'planned' },
    { id: 2, destination: '', date: '2026-09-01', status: 'planned' }
  ];
  const r = makeRemover();
  ok((await retireDuplicates(rows, TRIP_KEY, TRIP_PROTECTED, r.fn)) === 0, 'rows with no identifiable key are never retired');
}

// ---- 3. two visits to one place on different days both survive ------------
{
  const rows = [
    { id: 1, destination: 'Tellus Science Museum', date: '2026-09-01', status: 'planned' },
    { id: 2, destination: 'Tellus Science Museum', date: '2027-02-10', status: 'planned' },
    { id: 3, destination: 'Tellus Science Museum', date: '2027-02-10', status: 'planned' }
  ];
  const r = makeRemover();
  const n = await retireDuplicates(rows, TRIP_KEY, TRIP_PROTECTED, r.fn);
  ok(n === 1, 'the same place on two different dates is two trips, not a duplicate');
  eq(r.called, [3], 'only the genuine same-date copy is retired');
}

// ---- 4. convergence -------------------------------------------------------
{
  const rows = [
    { id: 1, destination: 'Zoo', date: '2026-09-01', status: 'planned' },
    { id: 2, destination: 'Zoo', date: '2026-09-01', status: 'planned' },
    { id: 3, destination: 'Zoo', date: '2026-09-01', status: 'planned' }
  ];
  const first = makeRemover();
  const a = await retireDuplicates(rows, TRIP_KEY, TRIP_PROTECTED, first.fn);
  const second = makeRemover();
  const b = await retireDuplicates(rows, TRIP_KEY, TRIP_PROTECTED, second.fn);
  const third = makeRemover();
  const c = await retireDuplicates(rows, TRIP_KEY, TRIP_PROTECTED, third.fn);
  ok(a === 2, 'first run retires the copies');
  ok(b === 0 && c === 0, 'every later run is a no-op — the pass converges and can run every boot');
  ok(second.called.length === 0 && third.called.length === 0, '...and issues no writes once clean');
}

// ---- 5. rewards -----------------------------------------------------------
{
  const rows = [
    { id: 5, catalogId: 'rw-screen', kind: 'reward', name: '30 minutes extra screen time' },
    { id: 2, catalogId: 'rw-screen', kind: 'reward', name: '30 minutes extra screen time' },
    { id: 8, catalogId: 'rw-screen', kind: 'dream', name: 'something else entirely' },
    { id: 9, catalogId: null, kind: 'reward', name: 'hand-made by her' }
  ];
  const r = makeRemover();
  const n = await retireDuplicates(rows, REWARD_KEY, () => false, r.fn);
  ok(n === 1, 'reward duplicates collapse');
  eq(r.called, [5], 'the lowest id survives here too');
  ok(!rows.find((x) => x.id === 8).deletedAt, 'the same catalogId under a different kind is a different reward');
  ok(!rows.find((x) => x.id === 9).deletedAt, "a reward she made herself, with no catalogId, is never touched");
}

// ---- 6. the shape the real damage had -------------------------------------
// 138 copies of one destination, four syncIds across three key schemes, plus
// the completed trip for the same place. Only the planned copies collapse.
{
  const rows = [];
  for (let i = 1; i <= 138; i += 1) {
    rows.push({
      id: i,
      destination: 'FAB STEM Friday — Clayton County Library (Lovejoy)',
      date: '2026-08-28',
      status: 'planned',
      syncId: ['uuid-1', 'uuid-2', 'ft::fab-stem', 'FAB STEM Friday — Clayton County Library (Lovejoy)|2026-08-28'][i % 4]
    });
  }
  rows.push({ id: 999, destination: 'FAB STEM Friday — Clayton County Library (Lovejoy)', date: '2026-08-28', status: 'completed' });
  const r = makeRemover();
  const n = await retireDuplicates(rows, TRIP_KEY, TRIP_PROTECTED, r.fn);
  ok(n === 137, '137 of 138 planned copies retired');
  ok(!r.called.includes(999), 'the completed trip for the same place and date is untouched');
  ok(rows.filter((x) => !x.deletedAt).length === 2, 'two rows remain live: one planned, one completed');
  ok(!rows.find((x) => x.id === 1).deletedAt, 'the survivor is id 1, the first copy written');
}

// ---- 7. THE REAL CALL SITES, not my copies of them -----------------------
//
// Sections 1-6 run the real function with keys this file defines. That tests
// the engine and not the wiring: a call site that keyed on destination alone,
// or forgot to protect completed trips, would pass everything above. So the
// two lambdas are extracted from the store and executed.
function lambdasOf(callName) {
  const at = src.indexOf(`const ${callName} = await retireDuplicates(`);
  if (at === -1) return null;
  let depth = 0, close = -1;
  for (let i = src.indexOf('(', at); i < src.length; i += 1) {
    if (src[i] === '(') depth += 1;
    else if (src[i] === ')') { depth -= 1; if (depth === 0) { close = i; break; } }
  }
  const args = src.slice(src.indexOf('(', at) + 1, close);
  // split on top-level commas
  const parts = []; let d = 0, last = 0;
  for (let i = 0; i < args.length; i += 1) {
    const c = args[i];
    if ('([{'.includes(c)) d += 1;
    else if (')]}'.includes(c)) d -= 1;
    else if (c === ',' && d === 0) { parts.push(args.slice(last, i)); last = i + 1; }
  }
  parts.push(args.slice(last));
  return parts.map((x) => x.trim());
}

const tripArgs = lambdasOf('retiredTrips');
ok(tripArgs && tripArgs.length === 4, 'the field-trip call site was found with four arguments');
ok(tripArgs[0] === 'fieldTripRows', 'it is called on the field-trip rows');
ok(/deleteFieldTripRecord/.test(tripArgs[3]), 'it deletes through the soft-delete helper, not a hard delete');
const tripKey = new Function(`return ${tripArgs[1]};`)();
const tripProt = new Function(`return ${tripArgs[2]};`)();
ok(
  tripKey({ destination: 'Zoo', date: '2026-09-01' }) !== tripKey({ destination: 'Zoo', date: '2027-02-10' }),
  'the real trip key separates two visits to one place on different dates'
);
ok(tripKey({ destination: '', date: 'x' }) === null, 'the real trip key refuses a row with no destination');
ok(tripProt({ status: 'completed' }) === true, 'the real call site protects completed trips');
ok(tripProt({ status: 'missed' }) === true, 'the real call site protects missed trips');
ok(tripProt({ status: 'planned' }) === false, 'a planned trip is not protected');

const rewardArgs = lambdasOf('retiredRewards');
ok(rewardArgs && rewardArgs.length === 4, 'the rewards call site was found with four arguments');
ok(rewardArgs[0] === 'rewardRows', 'it is called on the reward rows');
ok(/deleteRewardRecord/.test(rewardArgs[3]), 'rewards are soft-deleted too');
const rewardKey = new Function(`return ${rewardArgs[1]};`)();
ok(rewardKey({ catalogId: null }) === null, 'a reward with no catalogId is unidentifiable and so untouchable');
ok(
  rewardKey({ catalogId: 'rw-screen', kind: 'reward' }) !== rewardKey({ catalogId: 'rw-screen', kind: 'dream' }),
  'kind is part of the reward key'
);

// ---------------------------------------------------------------------------
for (const f of fails) console.log('FAIL  ' + f);
console.log(`\n${pass} passed / ${fails.length} failed`);
process.exit(fails.length ? 1 : 0);
