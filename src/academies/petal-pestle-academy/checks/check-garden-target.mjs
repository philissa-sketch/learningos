// ---------------------------------------------------------------------------
// check-garden-target.mjs — a test card opens the work itself (Dec 21 2026).
//
// Gigi: "When Azianna does her Finish Up, My re-take garden, when she selects
// the card it needs to take her directly to the work that needs to be done."
//
//   1. gardenTarget(): a lesson still to re-read opens that lesson; otherwise
//      the test opens; flowers and rested plots open the course; a quarter
//      exam is a course test (it used to open the Reading screen); reading
//      tests open the Reading screen.
//   2. The wiring: Finish Up's garden uses it (the "Tests still to sit" list
//      was removed Dec 21; skipped tests are bare garden plots),
//      HerSchool passes `testId`, LessonsView starts the test behind the same
//      gates and shows the reason when it cannot.
//
// Run: node checks/check-garden-target.mjs [--self-test]
// ---------------------------------------------------------------------------
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const read = (p) => readFileSync(join(root, p), 'utf8');

const { gardenTarget, courseTestOf } = await import(pathToFileURL(join(root, 'lib/gardenTarget.js')));
const { retakeGarden } = await import(pathToFileURL(join(root, 'lib/retakeGarden.js')));

function run({ target = gardenTarget, files = {} } = {}) {
  const fails = [];
  const ok = (c, m) => { if (!c) fails.push(m); return c; };
  const src = (p) => files[p] ?? read(p);

  const wk = 'herbalism-q1-w2';
  const at = '2026-12-10T15:00:00.000Z';
  const attempt = { kind: 'weekly', at, dayKey: '2026-12-10', percent: 38, fraction: 0.38, rows: [],
    revisit: [{ lesson: 'hb-m1-04' }, { lesson: 'hb-m1-05' }] };
  const byTest = { [wk]: [attempt] };

  let t = target({ testId: wk, state: 'wilted' }, { attemptsByTest: byTest, lessonReads: {} });
  ok(t.view === 'lessons' && t.course === 'herbalism' && t.lesson === 'hb-m1-04' && !t.test,
    'wilted, lessons not re-read: opens the first lesson to re-read');

  t = target({ testId: wk, state: 'wilted' }, { attemptsByTest: byTest,
    lessonReads: { 'hb-m1-04': { lastReadAt: '2026-12-11T10:00:00.000Z' } } });
  ok(t.lesson === 'hb-m1-05', 'one re-read: opens the next one still owed');

  const later = { lastReadAt: '2026-12-11T10:00:00.000Z' };
  t = target({ testId: wk, state: 'wilted' }, { attemptsByTest: byTest,
    lessonReads: { 'hb-m1-04': later, 'hb-m1-05': later } });
  ok(t.view === 'lessons' && t.test === wk && !t.lesson, 'all re-read: opens the test itself');

  t = target({ testId: 'sciencelab-q1-w1', state: 'empty' }, { attemptsByTest: {}, lessonReads: {} });
  ok(t.test === 'sciencelab-q1-w1' && t.course === 'sciencelab', 'never sat: opens the test');

  t = target({ testId: 'humanbody-q1-final', state: 'wilted' }, { attemptsByTest: {}, lessonReads: {} });
  ok(t.view === 'lessons' && t.course === 'humanbody' && t.test === 'humanbody-q1-final',
    'quarter exam: opens the exam in its course, not the Reading screen');

  for (const state of ['bloom', 'rested']) {
    t = target({ testId: wk, state }, { attemptsByTest: byTest, lessonReads: {} });
    ok(t.view === 'lessons' && t.course === 'herbalism' && !t.test && !t.lesson, `${state}: opens the course only`);
  }

  t = target({ testId: 'reading-q1-t3', state: 'wilted' }, {});
  ok(t.view === 'readingLesson', 'reading test: opens the Reading screen');
  ok(courseTestOf('herbalism-q2-final')?.quarter === 2, 'courseTestOf reads a quarter exam id');

  const cu = src('components/Schedule/CatchUpView.jsx');
  ok(/onOpen=\{\(plot\) => goTo\(plot\)\}/.test(cu), 'Finish Up garden cards use gardenTarget');
  ok(!cu.includes('Tests still to sit'), 'the "Tests still to sit" list stays removed');
  ok(/owedTestIds=\{\(work\.tests \|\| \[\]\)\.map/.test(cu), 'skipped tests still plant bare plots in the garden');
  ok(/onNavigate\?\.\(t\.view, t\.course \|\| null, t\.lesson \|\| null, t\.test \|\| null\)/.test(cu), 'goTo passes lesson and test on');

  // Dec 21: every try's score shows, oldest first, on the plot and in the gradebook.
  const bed = retakeGarden({ attemptsByTest: { [wk]: [
    { kind: 'weekly', at: '2026-12-01', percent: 50 }, { kind: 'weekly', at: '2026-12-03', percent: 37.5 },
    { kind: 'weekly', at: '2026-12-08', percent: 50 }] } });
  ok(JSON.stringify(bed.plots[0]?.scores) === '[50,38,50]', 'garden plot carries every try score, oldest first');
  ok(/p\.scores\.map\(\(n\) => `\$\{n\}%`\)\.join\(' → '\)/.test(src('components/Rewards/RetakeGarden.jsx')), 'garden card shows every try score');
  ok(/data-try-scores/.test(src('components/Parent/GradebookPanel.jsx')) && /scores=\{list\.map\(\(a\) => a\.percent\)\}/.test(src('components/Parent/GradebookPanel.jsx')), 'gradebook week row shows every try score');

  const hs = src('screens/HerSchool/HerSchool.jsx');
  ok(/testId=\{viewTest\}/.test(hs) && /setViewTest\(test \|\| null\)/.test(hs), 'HerSchool hands testId to LessonsView');

  const lv = src('components/Lessons/LessonsView.jsx');
  ok(/testId: requestedTestId = null/.test(lv), 'LessonsView takes testId');
  ok(/if \(!gate\.allowed\) \{\s*setTestNote\(gate\.reason\)/.test(lv), 'LessonsView keeps the re-take gate on a linked test');
  ok(/if \(!ready\.ready\) \{\s*setTestNote/.test(lv), 'LessonsView keeps the lessons-read gate on a linked test');
  ok(/\{testNote && \(/.test(lv), 'LessonsView shows why a linked test did not start');
  return fails;
}

if (process.argv.includes('--self-test')) {
  const mutants = {
    'card opens the course only': { target: (p) => ({ view: 'lessons', course: courseTestOf(p.testId)?.course }) },
    'garden back to course list': { files: { 'components/Schedule/CatchUpView.jsx':
      read('components/Schedule/CatchUpView.jsx').replace('onOpen={(plot) => goTo(plot)}', "onOpen={() => onNavigate?.('lessons')}") } },
    'linked test skips gate': { files: { 'components/Lessons/LessonsView.jsx':
      read('components/Lessons/LessonsView.jsx').replace('if (!gate.allowed) {', 'if (false) {') } }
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
if (fails.length) {
  for (const f of fails) console.log(`FAIL  ${f}`);
  process.exit(1);
}
console.log('PASS  check-garden-target: every test card opens the work itself');
