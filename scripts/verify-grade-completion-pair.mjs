// ---------------------------------------------------------------------------
// A GRADE AND A COMPLETION TRAVEL TOGETHER, IN BOTH DIRECTIONS.
// Run: node scripts/verify-grade-completion-pair.mjs
//
// The store already stated the rule, for one direction only: "a B- attached to
// a unit now marked unfinished would be a worse record than either state on
// its own." So "Not done" cleared the grade. Clearing the grade did not clear
// "done" — and the letter-grade picker set completed:true whatever arrived,
// so choosing the blank option marked the unit FINISHED and wiped its grade in
// the same action.
//
// An audit found the row that makes: a Reading unit, complete, ungraded. It
// counted as done for pacing and reached the report card as nothing. That is
// the one combination that makes the year look further along than the
// transcript can support, which is the failure this school can least afford —
// every pacing decision is made off these flags.
//
// Three callers now decide "this unit has no grade" and all three read one
// definition. This guard runs all three for real and asserts they agree.
// ---------------------------------------------------------------------------
import fs from 'node:fs';
// The real parsers, not stand-ins: a fake that disagreed with them would make
// this guard green over a store that rejects what she actually types.
import { percentToLetter, parsePercent } from '../src/lib/gradeScale.js';
import { unitTestResult, awaitingRetake } from '../src/lib/unitMastery.js';

// The school's semester plan, switched per test (null = no mastery rule).
let planForTest = null;

let pass = 0;
const fails = [];
const ok = (cond, label) => (cond ? (pass += 1) : fails.push(label));
const eq = (a, b, label) => ok(JSON.stringify(a) === JSON.stringify(b), `${label} (got ${JSON.stringify(a)})`);

const src = fs.readFileSync('src/store/useAppStore.js', 'utf8');

/** Pull one store action out of the file by name, braces matched. */
function action(name) {
  const start = src.indexOf(`  async ${name}(`) >= 0
    ? src.indexOf(`  async ${name}(`)
    : src.indexOf(`  ${name}(`);
  if (start < 0) return null;
  let depth = 0, end = -1;
  for (let i = src.indexOf('{', start); i < src.length; i += 1) {
    if (src[i] === '{') depth += 1;
    else if (src[i] === '}') { depth -= 1; if (depth === 0) { end = i + 1; break; } }
  }
  return src.slice(start, end);
}

const NAMES = ['_khanGradeClearedChanges', '_unitXpChanges', 'markKhanAcademyAssignmentNotDone',
               'setKhanAcademyAssignmentGrade', 'setKhanAcademyAssignmentPercent'];
const bodies = {};
for (const n of NAMES) {
  bodies[n] = action(n);
  ok(Boolean(bodies[n]), `${n} was found in the store`);
}

/** Build a live store object from the real sources, over a fake database. */
function harness(rows, { xp = 0 } = {}) {
  const writes = [];
  // `get()` in this store returns state AND actions on one object, so the
  // harness has to as well: the real code reads `get()._unitXpChanges` and
  // `state.khanAcademyAssignments` off the same value.
  const store = {};
  const state = store;
  Object.assign(store, { khanAcademyAssignments: rows, xp, streak: 0, lastActiveDate: null, currentRank: null, lessonProgress: {} });
  const get = () => store;
  const set = (patch) => Object.assign(store, typeof patch === 'function' ? patch(store) : patch);
  const deps = {
    get, set,
    updateKhanAcademyAssignmentRecord: async (id, changes) => { writes.push({ id, changes }); },
    saveMeta: async () => {},
    percentToLetter, parsePercent,
    unitTestResult, awaitingRetake,
    academyContent: () => ({}), catchUpPlanFor: () => planForTest,
    getCurrentRank: () => 'rank', totalMasteredCount: () => 0
  };
  Object.assign(store, new Function(
    ...Object.keys(deps),
    `return { ${NAMES.map((n) => bodies[n]).join(',\n')} };`
  )(...Object.values(deps)));
  return { store, state, writes };
}

const unit = (over = {}) => ({
  id: 1, subject: 'reading', skillTitle: 'Themes, figures of speech, and comparing texts (reading strategies)',
  batchLabel: 'Q2 2026-2027', completed: true, grade: 'B-', gradePercent: 82, gradeRaw: '9/11',
  unitXpAwardedAt: '2026-10-01T00:00:00.000Z', ...over
});

const CLEARED = (r) => r.completed === false && r.completedAt === null && r.grade === null
  && r.gradePercent === null && r.gradeRaw === null;

// ---- 1. all three ways of saying "no grade" agree -------------------------
{
  const shapes = [];
  for (const run of [
    async (h) => h.store.markKhanAcademyAssignmentNotDone(1),
    async (h) => h.store.setKhanAcademyAssignmentGrade(1, ''),
    async (h) => h.store.setKhanAcademyAssignmentPercent(1, '')
  ]) {
    const h = harness([unit()]);
    await run(h);
    const r = h.state.khanAcademyAssignments[0];
    ok(CLEARED(r), `clearing leaves no grade AND no completion (${JSON.stringify({ c: r.completed, g: r.grade })})`);
    ok(h.writes.length === 1, 'the clear is written to the database exactly once');
    shapes.push(Object.keys(h.writes[0].changes).sort().join(','));
  }
  ok(new Set(shapes).size === 1, `all three clears write the SAME fields (${[...new Set(shapes)].join(' | ')})`);
}

// ---- 2. the combination the audit found can no longer be made -------------
{
  for (const empty of ['', null, undefined]) {
    const h = harness([unit({ completed: false, grade: null, gradePercent: null, gradeRaw: null })]);
    await h.store.setKhanAcademyAssignmentGrade(1, empty);
    const r = h.state.khanAcademyAssignments[0];
    ok(!(r.completed && !r.grade), `an empty pick (${JSON.stringify(empty)}) never marks a unit done`);
  }
  const h = harness([unit({ completed: false, grade: null, gradePercent: null, gradeRaw: null })]);
  await h.store.setKhanAcademyAssignmentPercent(1, '');
  ok(!h.state.khanAcademyAssignments[0].completed, 'an empty percentage never marks a unit done');
}

// ---- 3. a real grade still completes, and still records -------------------
{
  const h = harness([unit({ completed: false, grade: null, gradePercent: null, gradeRaw: null, unitXpAwardedAt: null })], { xp: 100 });
  await h.store.setKhanAcademyAssignmentGrade(1, 'A-');
  const r = h.state.khanAcademyAssignments[0];
  ok(r.completed === true && r.grade === 'A-', 'a real letter grade still completes the unit');
  ok(typeof r.completedAt === 'string', 'and stamps completedAt');
  ok(typeof r.gradedAt === 'string', 'and stamps gradedAt, which is what lets a regrade win on the other computer');
  ok(h.state.xp === 120, `the 20 XP is paid once on a first grade (xp ${h.state.xp})`);
}
{
  const h = harness([unit({ completed: false, grade: null, gradePercent: null, gradeRaw: null, unitXpAwardedAt: null })], { xp: 100 });
  // The screen passes what she typed as a third argument; the fraction itself
  // is stored beside the percentage because it says something the percentage
  // cannot — the test had eleven questions on it.
  await h.store.setKhanAcademyAssignmentPercent(1, '9/11', '9/11');
  const r = h.state.khanAcademyAssignments[0];
  ok(r.completed === true && r.gradePercent === 82, `a fraction still scores (${r.gradePercent})`);
  ok(r.gradeRaw === '9/11', `Khan's own fraction is kept — a transcript reviewer can check it (${r.gradeRaw})`);
}
{
  const h = harness([unit({ completed: false, grade: null, gradePercent: null, gradeRaw: null, unitXpAwardedAt: null })], { xp: 100 });
  await h.store.setKhanAcademyAssignmentPercent(1, 88);
  ok(h.state.khanAcademyAssignments[0].gradeRaw === null,
    'a bare percentage records no fraction rather than inventing one');
}

// ---- 4. XP: never clawed back, never paid twice ---------------------------
{
  const h = harness([unit()], { xp: 500 });
  await h.store.setKhanAcademyAssignmentGrade(1, '');
  ok(h.state.khanAcademyAssignments[0].unitXpAwardedAt === '2026-10-01T00:00:00.000Z',
    'the XP receipt survives a clear — a correction to our record must not cost him points');
  ok(h.state.xp === 500, 'and no XP is taken back');
}
{
  const h = harness([unit({ completed: false, grade: null })], { xp: 500 });
  await h.store.setKhanAcademyAssignmentGrade(1, 'A');
  ok(h.state.xp === 500, 'regrading an already-receipted unit pays nothing extra');
}

// ---- 5. one definition, not three copies ---------------------------------
{
  ok(/_khanGradeClearedChanges\(\)\s*\{/.test(src), 'the cleared-grade fields are defined once');
  const calls = (src.match(/_khanGradeClearedChanges\(\)/g) || []).length;
  ok(calls >= 4, `and every caller reads that definition (${calls} references incl. the definition)`);
  // the three callers must not hand-roll the fields
  for (const n of ['markKhanAcademyAssignmentNotDone', 'setKhanAcademyAssignmentGrade', 'setKhanAcademyAssignmentPercent']) {
    ok(!/gradePercent: null,\s*gradeRaw: null/.test(bodies[n]),
      `${n} does not keep its own copy of the cleared fields`);
  }
}

// ---- 6. the rule stated in the other direction still holds ---------------
{
  ok(/completed: false/.test(bodies._khanGradeClearedChanges),
    'the shared definition clears completion — without this line the audited row returns');
  ok(!/unitXpAwardedAt/.test(bodies._khanGradeClearedChanges),
    'and it deliberately leaves the XP receipt alone');
}

// ---- 7. the semester mastery rule (Jan 2, 2027) ----------------------------
// Under the pass mark the score is a real grade on an OPEN unit: the retake
// is owed. That is a grade without a completion on purpose, and only ever
// with a retake date beside it.
{
  planForTest = { mastery: { passPercent: 80, retakeAfterDays: 2 } };
  const h = harness([unit({ completed: false, grade: null, gradePercent: null, gradeRaw: null, unitXpAwardedAt: null })], { xp: 100 });
  await h.store.setKhanAcademyAssignmentPercent(1, '70');
  const r = h.state.khanAcademyAssignments[0];
  ok(r.completed === false && r.gradePercent === 70 && Boolean(r.retakeOn), 'under 80% the score is kept, the unit stays open, a retake date is set');
  ok(h.state.xp === 100, '...and no unit XP is paid yet');
  ok(Array.isArray(r.attempts) && r.attempts.length === 1, '...and the try is recorded');
  await h.store.setKhanAcademyAssignmentPercent(1, '85');
  const r2 = h.state.khanAcademyAssignments[0];
  ok(r2.completed === true && r2.gradePercent === 85 && r2.retakeOn === null, 'the retake at 85% finishes it; newest score counts');
  ok(h.state.xp === 120 && r2.attempts.length === 2, '...pays the unit XP once and keeps both tries');
  planForTest = null;
}

if (fails.length) {
  console.error(`\nverify-grade-completion-pair: ${pass} passed, ${fails.length} FAILED\n`);
  for (const f of fails) console.error(`  ✗ ${f}`);
  process.exit(1);
}
console.log(`verify-grade-completion-pair: ${pass} checks passed`);
