// ---------------------------------------------------------------------------
// check-lesson-progress.mjs — what lets her move on (Dec 4 2026).
//
// Reported: "Azianna was able to go to her next lessons without completing
// them or taking the tests at the end of the week." Decided the same day:
//
//   1. A lesson counts only when its practice is passed — the quick check
//      (at most one miss), or the extra round at 70%+.
//   2. A week's test must reach 70% before the next week opens; after the
//      third attempt the week opens whatever the score.
//   3. Applied to everything she has already done (no grandfathering).
//
// And because picks are locked once made, a lesson she did not pass must be
// re-tryable, or rule 1 would strand her for good: resetPractice clears the
// Quick check and extra round and stops old answers being rebuilt.
//
// Run: node checks/check-lesson-progress.mjs        (self-test: --self-test)
// ---------------------------------------------------------------------------
import { readFileSync, cpSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';

const here = dirname(fileURLToPath(import.meta.url));
const arg = process.argv.find((a) => a.startsWith('--root='));
const root = arg ? arg.slice(7) : join(here, '..');

if (process.argv.includes('--self-test')) {
  const bugs = [
    ['a lesson with failed practice counts again', 'lib/rotatingBlock.js',
      (s) => s.replace("if (!p || p.passed !== false) return true;", 'return true;')],
    ['sitting the week test once is enough again', 'lib/rotatingBlock.js',
      (s) => s.replace('if (list.some((a) => Number(a.percent) >= WEEK_TEST_PASS_PERCENT)) return true;', 'if (list.length) return true;')],
    ['the week test never opens after three tries', 'lib/rotatingBlock.js',
      (s) => s.replace('return list.length >= WEEK_TEST_MAX_ATTEMPTS;', 'return false;')],
    ['the week test no longer gates the next week', 'lib/rotatingBlock.js',
      (s) => s.replace("if (written && !weekTestCleared(attemptsByTest[w.id])) {", 'if (false) {')],
    ['the lesson list ignores the new rules', 'components/Lessons/LessonsView.jsx',
      (s) => s.replace('lessonIsOpen(lid, c, lessonsRead, undefined, progress)', 'lessonIsOpen(lid, c, lessonsRead)')],
    ['Today blocks ignore the new rules', 'components/Schedule/TodayView.jsx',
      (s) => s.replace('resolveBlockTarget(b, strands, khanGrades, lessonsRead, new Date(), {', 'resolveBlockTarget(b, strands, khanGrades, lessonsRead, new Date(), null && {')],
    ['a retry still gets the old answers back', 'components/Lessons/LessonReader.jsx',
      (s) => s.replace('alreadyRead && !work.practiceRetry ? checkFromEvents', 'alreadyRead ? checkFromEvents')],
    ['the retry flag is dropped when work is loaded', 'lib/lessonWork.js',
      (s) => s.replace('  w.practiceRetry = raw.practiceRetry === true;\n', '')]
  ];
  let ok = true;
  for (const [name, file, f] of bugs) {
    const d = mkdtempSync(join(tmpdir(), 'clp-'));
    cpSync(join(here, '..'), d, { recursive: true });
    const p = join(d, file);
    const a = readFileSync(p, 'utf8');
    const b = f(a);
    if (a === b) {
      console.log('CANNOT apply:', name);
      ok = false;
      continue;
    }
    writeFileSync(p, b);
    const r = spawnSync('node', [join(d, 'checks/check-lesson-progress.mjs'), '--root=' + d], { encoding: 'utf8' });
    console.log((r.status !== 0 ? 'caught   ' : 'MISSED   ') + name);
    if (r.status === 0) ok = false;
  }
  process.exit(ok ? 0 : 1);
}

const R = await import(pathToFileURL(join(root, 'lib/rotatingBlock.js')).href + '?t=' + Date.now());
const W = await import(pathToFileURL(join(root, 'lib/lessonWork.js')).href + '?t=' + Date.now());
const A = await import(pathToFileURL(join(root, 'config/assessment.js')).href + '?t=' + Date.now());
const fails = [];

// ---- 1. what counts as a finished lesson ----
const row = (practice) => ({ lessonId: 'x', firstReadAt: '2026-12-01T10:00:00Z', practice });
if (R.lessonCounts(null)) fails.push('an unread lesson counts');
if (!R.lessonCounts(row(undefined))) fails.push('a lesson read before the practice gate existed does not count');
if (!R.lessonCounts(row({ passed: true }))) fails.push('a passed lesson does not count');
if (R.lessonCounts(row({ passed: false, extraServed: 0, extraCorrect: 0 }))) fails.push('a failed lesson with no extra round counts');
if (!R.lessonCounts(row({ passed: false, extraServed: 5, extraCorrect: 4 }))) fails.push('80% on the extra round does not count');
if (R.lessonCounts(row({ passed: false, extraServed: 4, extraCorrect: 2 }))) fails.push('50% on the extra round counts');

// ---- 2. what clears a week test ----
if (R.weekTestCleared([])) fails.push('a test never sat is cleared');
if (R.weekTestCleared([{ percent: 60 }])) fails.push('one attempt at 60% clears the test');
if (!R.weekTestCleared([{ percent: 60 }, { percent: 75 }])) fails.push('a 75% retake does not clear the test');
if (!R.weekTestCleared([{ percent: 30 }, { percent: 40 }, { percent: 50 }])) {
  fails.push('three attempts, all under 70%, still lock the week — she would be stuck for good');
}

// ---- 3. the next step, on the real Herbalism weeks ----
const weeks = A.WEEKS.herbalism;
const w1 = weeks[0];
const w2 = weeks[1];
const reads = {};
for (const l of w1.lessons) reads[l] = row({ passed: true });
let step = R.nextStepFor('herbalism', { lessonReads: reads, attemptsByTest: {} });
if (step?.kind !== 'test' || step.week.id !== w1.id) fails.push(`week 1 done, test not sat: next step should be the week 1 test (got ${JSON.stringify(step && { kind: step.kind, id: step.lessonId || step.week?.id })})`);
if (R.lessonIsOpen(w2.lessons[0], 'herbalism', Object.keys(reads), undefined, { lessonReads: reads, attemptsByTest: {} })) {
  fails.push('week 2 lesson 1 opens before the week 1 test is passed');
}
step = R.nextStepFor('herbalism', { lessonReads: reads, attemptsByTest: { [w1.id]: [{ percent: 55 }] } });
if (step?.kind !== 'test') fails.push('a 55% week 1 test lets her into week 2');
step = R.nextStepFor('herbalism', { lessonReads: reads, attemptsByTest: { [w1.id]: [{ percent: 55 }, { percent: 80 }] } });
if (step?.kind !== 'lesson' || step.lessonId !== w2.lessons[0]) fails.push('passing the week 1 test does not open week 2 lesson 1');

const failed = { ...reads, [w1.lessons[1]]: row({ passed: false, extraServed: 2, extraCorrect: 0 }) };
step = R.nextStepFor('herbalism', { lessonReads: failed, attemptsByTest: { [w1.id]: [{ percent: 90 }] } });
if (step?.kind !== 'lesson' || step.lessonId !== w1.lessons[1] || !step.redo) {
  fails.push('a lesson whose practice was not passed is not the next step (to redo)');
}
if (!R.lessonIsOpen(w1.lessons[2], 'herbalism', Object.keys(failed), undefined, { lessonReads: failed, attemptsByTest: {} })) {
  fails.push('a lesson she already read cannot be re-read (going back must always be allowed)');
}

// ---- 4. a fresh try at the practice ----
let work = W.emptyWork();
work = W.recordPick(work, 'check', 'Q1?', 'A');
work = W.recordPick(work, 'extra', 'q-1', 'B');
work = W.setFlag(work, 'extraOpen', true);
const fresh = W.resetPractice(work);
if (Object.keys(fresh.check).length || Object.keys(fresh.extra).length) fails.push('resetPractice keeps old answers');
if (fresh.extraOpen) fails.push('resetPractice leaves the extra round open');
if (!fresh.practiceRetry) fails.push('resetPractice does not mark a fresh try');
if (!W.cleanWork(JSON.parse(JSON.stringify(fresh))).practiceRetry) fails.push('the fresh-try mark is lost when saved work is loaded');
if (W.recordPick(fresh, 'check', 'Q1?', 'C').check['Q1?'] !== 'C') fails.push('after a reset she cannot answer the Quick check again');

// ---- 5. wiring, read as text ----
const txt = (p) => readFileSync(join(root, p), 'utf8');
if (!txt('components/Lessons/LessonsView.jsx').includes('lessonIsOpen(lid, c, lessonsRead, undefined, progress)')) {
  fails.push('the lesson list does not ask the gate with her progress');
}
if (!txt('components/Schedule/TodayView.jsx').includes('resolveBlockTarget(b, strands, khanGrades, lessonsRead, new Date(), {')) {
  fails.push('Today does not hand her progress to the blocks');
}
const reader = txt('components/Lessons/LessonReader.jsx');
if (!reader.includes('alreadyRead && !work.practiceRetry ? checkFromEvents')) fails.push('a fresh try refills the old answers');
if (!reader.includes('retryPractice')) fails.push('the lesson screen has no way to try the practice again');
if (!txt('lib/catchUp.js').includes('weekTestCleared(attemptsByTest[w.id])')) fails.push('Catch-Up still treats one sitting as clearing a test');
if (A.PRACTICE_GATE.blocking !== true) fails.push('PRACTICE_GATE.blocking should be true since Dec 4 2026');

if (fails.length) {
  console.log('FAIL\n- ' + fails.join('\n- '));
  process.exit(1);
}
console.log(
  'PASS: a lesson counts only with its practice passed (or 70% on the extra round); a week test must reach 70% ' +
  'before the next week opens, and opens after the third try; a lesson not passed is the next step to redo; going ' +
  'back is always allowed; "Try the practice again" clears the old answers and they stay cleared; the lesson list, ' +
  'Today and Catch-Up all use the same rule.\nNOT TESTED HERE: how the screens look.'
);
