// ---------------------------------------------------------------------------
// check-quarter-hold.mjs — no Quarter 3 course work before it opens (Dec 28 2026).
//
// Gigi: "Azianna's school work has went into Qtr 3 work which doesn't start
// until Jan 4th."
//
//   1. nextStepFor holds a step in an unopened quarter ({ kind: 'hold' }).
//   2. Finish Up lists no lesson, redo or test from an unopened quarter, and
//      lists them again on the day it opens.
//   3. A Today block on a held course sends her to Finish Up, not into Q3.
//   4. LessonsView, the garden and linked tests all respect the hold.
//   5. Nothing is deleted: the hold only filters what is offered.
//   6. Quarter 3 starts over (Gigi, Dec 28): early Q3+ lesson reads, tests,
//      review items and projects are set aside at load; Q1/Q2 untouched;
//      Q3 work from Jan 4 counts; the set-aside rows go to the recycle bin.
//
// Run: node checks/check-quarter-hold.mjs [--self-test]
// ---------------------------------------------------------------------------
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const read = (p) => readFileSync(join(root, p), 'utf8');
const imp = (p) => import(pathToFileURL(join(root, p)));

const { QUARTER_OPENS, quarterIsOpen } = await imp('config/quarterOpens.js');
const { nextStepFor } = await imp('lib/rotatingBlock.js');
const { catchUpList } = await imp('lib/catchUp.js');
const { WEEKS } = await imp('config/assessment.js');
const { setAsideEarlyLaterQuarters, RESTART_ON } = await imp('lib/q3Restart.js');

const herb = WEEKS.herbalism;
const lastQ2 = [...herb].reverse().find((w) => w.quarter === 2);
const firstQ3 = herb.find((w) => w.quarter === 3);

// Every Herbalism lesson through Q2 passed and every Q2 test passed.
const passedRead = { lastReadAt: '2026-12-10T12:00:00.000Z', practice: { passed: true } };
const lessonReads = {};
const attemptsByTest = {};
for (const w of herb.filter((x) => x.quarter <= 2)) {
  for (const l of w.lessons) lessonReads[l] = { lessonId: l, ...passedRead };
  attemptsByTest[w.id] = [{ kind: 'weekly', at: '2026-12-10', percent: 90 }];
}
// Dec 28 2026: from Jan 4 each quarter waits on its exam (check-quarter-exam-gate.mjs).
for (const q of [1, 2]) attemptsByTest[`herbalism-q${q}-final`] = [{ kind: 'quarter', at: '2026-12-10', percent: 80 }];

function run({ files = {}, opens = quarterIsOpen } = {}) {
  const fails = [];
  const ok = (c, m) => { if (!c) fails.push(m); };
  const src = (p) => files[p] ?? read(p);

  ok(QUARTER_OPENS[3] === '2027-01-04', 'Quarter 3 opens Monday Jan 4 2027');
  // Dec 28 2026: round 2 (lib/round2.js). From Jan 4 she does Quarters 1 and 2
  // again, so the Quarter 3 lessons wait until Aug 2 2027 (ROUND2_OPENS).
  ok(!opens(3, '2027-01-03') && !opens(3, '2027-01-04') && opens(3, '2027-08-02') && opens(2, '2026-12-28'), 'quarterIsOpen reads the date (round 2: Q3 lessons from Aug 2 2027)');

  const dec = nextStepFor('herbalism', { lessonReads, attemptsByTest, today: '2026-12-28' });
  ok(dec?.kind === 'hold' && dec.quarter === 3, 'Dec 28: Herbalism after Q2 is held, not a Q3 lesson');
  const jan = nextStepFor('herbalism', { lessonReads, attemptsByTest, today: '2027-01-04' });
  ok(jan?.kind === 'hold' && jan.quarter === 3, 'Jan 4: round 2 starts, the Q3 lessons stay held');
  const aug = nextStepFor('herbalism', { lessonReads, attemptsByTest, today: '2027-08-02' });
  ok(aug?.kind === 'lesson' && aug.week.id === firstQ3.id, 'Aug 2 2027: the first Q3 lesson opens');

  const args = {
    lessonsRead: Object.keys(lessonReads),
    attemptsByTest: { ...attemptsByTest, [firstQ3.id]: [{ kind: 'weekly', at: '2026-12-12', percent: 40 }] },
    lessonReadRows: [...Object.values(lessonReads), { lessonId: firstQ3.lessons[0], lastReadAt: '2026-12-12T12:00:00Z', practice: { passed: false } }],
    sessionsByCourse: { herbalism: 3 }
  };
  const inQ3 = (id) => firstQ3.lessons.includes(id) || herb.some((w) => w.quarter === 3 && w.lessons.includes(id));
  const d = catchUpList({ ...args, today: new Date(2026, 11, 28, 12) });
  ok(!d.lessons.some((l) => inQ3(l.lessonId)), 'Dec 28: Finish Up lists no new Q3 lesson');
  ok(!d.redo.some((l) => inQ3(l.lessonId)), 'Dec 28: Finish Up lists no Q3 lesson to redo');
  ok(!d.tests.some((t) => t.testId === firstQ3.id), 'Dec 28: Finish Up lists no Q3 test');
  const j = catchUpList({ ...args, today: new Date(2027, 7, 2, 12) });
  ok(j.redo.some((l) => inQ3(l.lessonId)) && j.lessons.some((l) => inQ3(l.lessonId)), 'Aug 2 2027: Q3 work comes back');
  ok(Boolean(lastQ2), 'Herbalism has a Quarter 2');

  // 6. Quarter 3 starts over.
  const q3l = firstQ3.lessons[0];
  const q2w = herb.find((w) => w.quarter === 2);
  const r = setAsideEarlyLaterQuarters({
    lessonReadRows: [{ lessonId: q3l, lastReadAt: '2026-12-17T12:00:00Z' }, { lessonId: q2w.lessons[0], lastReadAt: '2026-12-17T12:00:00Z' },
      { lessonId: firstQ3.lessons[1], lastReadAt: '2027-01-05T12:00:00Z' }],
    attemptRows: [{ testId: firstQ3.id, dayKey: '2026-12-12', percent: 25 }, { testId: q2w.id, dayKey: '2026-12-12', percent: 40 },
      { testId: firstQ3.id, dayKey: '2027-01-06', percent: 80 }, { testId: 'sciencelab-q3-w2', dayKey: '2026-10-22', percent: 50 }],
    projectRows: [{ projectId: 'pj-m9', doneAt: '2026-12-11T15:58:41Z' }, { projectId: 'pj-m5', doneAt: '2026-12-11T15:58:41Z' }]
  });
  ok(RESTART_ON === '2027-01-04', 'Quarter 3 restarts on Jan 4');
  ok(r.setAside.lessonReadRows.length === 1 && r.setAside.lessonReadRows[0].lessonId === q3l, 'early Q3 lesson read is set aside; Q2 and Jan 5 reads kept');
  ok(r.setAside.attemptRows.length === 1 && r.setAside.attemptRows[0].dayKey === '2026-12-12', 'early Q3 test is ungraded; Q2 test and Jan 6 Q3 test kept');
  ok(r.kept.attemptRows.some((a) => a.testId === 'sciencelab-q3-w2'), 'Science Lab "q3" ids are Quarter 2 and are kept');
  ok(r.setAside.projectRows.length === 1 && r.setAside.projectRows[0].projectId === 'pj-m9', 'early Q3 project undone; Q2 project kept');
  const store = src('store/useAppStore.js');
  // Round 2 (Dec 28) splits the kept rows once more, so hydrate loads round.live.
  ok(/lessonReadRows: restart\.kept\.lessonReadRows/.test(store) && /attemptRows: restart\.kept\.attemptRows/.test(store)
    && /projectRows: restart\.kept\.projectRows/.test(store) && /restart\.kept\.reviewRows/.test(store)
    && /for \(const row of round\.live\.lessonReadRows\)/.test(store) && /attempts: \[\.\.\.round\.live\.attemptRows\]/.test(store), 'hydrate loads only the kept rows');
  ok(/addToRecycleBin\(\[\{[\s\S]*?table: 'q3-restart-snapshot'/.test(store), 'the set-aside rows are copied to the recycle bin');
  ok(!/delete|clear\(/.test(src('lib/q3Restart.js').replace(/deleted/g, '')), 'the restart deletes nothing');

  ok(/step\?\.kind === 'hold'/.test(src('lib/blockLinks.js')), 'a Today block on a held course goes to Finish Up');
  const lv = src('components/Lessons/LessonsView.jsx');
  ok(/const quarterHeld = !quarterIsOpen\(shownQuarter\)/.test(lv), 'LessonsView knows a quarter is held');
  ok(/const open = !quarterHeld && lessonIsOpen/.test(lv), 'held quarter: no lesson opens from the list');
  ok(/\) : quarterHeld \? \(\s*<p className="mt-2\.5/.test(lv), 'held quarter: week test does not start');
  ok(/if \(!quarterIsOpen\(which\.quarter\)\)/.test(lv), 'held quarter: a linked test does not start');
  ok(/step\.kind === 'hold'/.test(lv), '"You are up to" says when the quarter opens');
  ok(/openQuartersOnly\(useAppStore\.getState\(\)\.attemptsByTest\(\)\)/.test(src('components/Schedule/CatchUpView.jsx')), 'garden shows no held-quarter plot');
  ok(!/\.delete\(|bulkDelete|clear\(\)/.test(src('config/quarterOpens.js')), 'the hold deletes nothing');
  return fails;
}

if (process.argv.includes('--self-test')) {
  const mutants = {
    'no date gate': { opens: () => true },
    'list opens held lessons': { files: { 'components/Lessons/LessonsView.jsx':
      read('components/Lessons/LessonsView.jsx').replace('const open = !quarterHeld && lessonIsOpen', 'const open = lessonIsOpen') } },
    'hydrate loads everything': { files: { 'store/useAppStore.js':
      read('store/useAppStore.js').replace('attemptRows: restart.kept.attemptRows', 'attemptRows: attemptRows || []') } },
    'garden unfiltered': { files: { 'components/Schedule/CatchUpView.jsx':
      read('components/Schedule/CatchUpView.jsx').replace('openQuartersOnly(useAppStore.getState().attemptsByTest())', 'useAppStore.getState().attemptsByTest()') } }
  };
  let bad = 0;
  for (const [name, m] of Object.entries(mutants)) {
    const f = run(m);
    console.log(`${f.length ? 'caught ' : 'MISSED '} ${name}`);
    if (!f.length) bad++;
  }
  process.exit(bad ? 1 : 0);
}

const fails = run();
if (fails.length) { for (const f of fails) console.log(`FAIL  ${f}`); process.exit(1); }
console.log('PASS  check-quarter-hold: no Quarter 3 work before Jan 4, nothing deleted');
