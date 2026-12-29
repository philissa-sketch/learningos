// ---------------------------------------------------------------------------
// check-quarter-exam-gate.mjs — the quarter exam before the next quarter (Dec 28 2026).
//
// Gigi: "at the end of the qtr there are qtr exams. Azianna was able to move
// forward to the next qtr without completing them. That needs to be fixed."
//
//   1. From EXAM_GATE_FROM (Jan 4 2027), when every week of a quarter is
//      cleared, nextStepFor returns { kind: 'exam' } before the next quarter's
//      first lesson. Before that date nothing changes.
//   2. The exam clears the same way a week test does: 70%+, or all 3 tries.
//   3. The last quarter's exam is owed too before the course is finished.
//   4. A quarter that is not fully written owes no exam.
//   5. A Today block and the "You are up to" card both send her to the exam.
//
// Run: node checks/check-quarter-exam-gate.mjs [--self-test]
// ---------------------------------------------------------------------------
import { readFileSync, mkdtempSync, cpSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const arg = process.argv.find((a) => a.startsWith('--root='));
const root = arg ? arg.slice(7) : join(here, '..');

if (process.argv.includes('--self-test')) {
  const bugs = [
    ['no exam gate', 'lib/rotatingBlock.js', (s) => s.replace('      if (owed) return owed;\n', '')],
    ['exam cleared by sitting it once', 'lib/rotatingBlock.js', (s) => s.replace('    if (weekTestCleared(attemptsByTest[examId])) return null;', '    if ((attemptsByTest[examId] || []).length) return null;')],
    ['gate on before Jan 4', 'config/quarterOpens.js', (s) => s.replace("export const EXAM_GATE_FROM = '2027-01-04';", "export const EXAM_GATE_FROM = '2026-01-01';")],
    ['last exam not owed', 'lib/rotatingBlock.js', (s) => s.replace('  return examOwed(prevQuarter);\n}', '  return null;\n}')],
    ['unwritten quarter owes an exam', 'lib/rotatingBlock.js', (s) => s.replace('    if (!allWritten) return null;\n', '')],
    ['Today block ignores the exam', 'lib/blockLinks.js', (s) => s.replace("if (step?.kind === 'exam') {", "if (step?.kind === 'exam-x') {")],
    ['"You are up to" ignores the exam', 'components/Lessons/LessonsView.jsx', (s) => s.replace("if (step.kind === 'exam') {", "if (step.kind === 'exam-x') {")]
  ];
  let ok = true;
  for (const [name, file, f] of bugs) {
    const d = mkdtempSync(join(tmpdir(), 'qeg-'));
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
    const r = spawnSync('node', [join(d, 'checks/check-quarter-exam-gate.mjs'), '--root=' + d], { encoding: 'utf8' });
    console.log((r.status !== 0 ? 'caught   ' : 'MISSED   ') + name);
    if (r.status === 0) ok = false;
  }
  process.exit(ok ? 0 : 1);
}

const imp = (p) => import(pathToFileURL(join(root, p)).href + '?t=' + Date.now());
const { nextStepFor } = await imp('lib/rotatingBlock.js');
const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); };

// A made-up course: two weeks in Quarter 1, one in Quarter 2.
const WEEKS = {
  demo: [
    { id: 'demo-q1-w1', course: 'demo', quarter: 1, n: 1, lessons: ['a', 'b'], planned: 2 },
    { id: 'demo-q1-w2', course: 'demo', quarter: 1, n: 2, lessons: ['c'], planned: 1 },
    { id: 'demo-q2-w1', course: 'demo', quarter: 2, n: 1, lessons: ['d'], planned: 1 }
  ],
  half: [
    { id: 'half-q1-w1', course: 'half', quarter: 1, n: 1, lessons: ['x'], planned: 1 },
    { id: 'half-q1-w2', course: 'half', quarter: 1, n: 2, lessons: [], planned: 2 },
    { id: 'half-q2-w1', course: 'half', quarter: 2, n: 1, lessons: ['y'], planned: 1 }
  ]
};
const read = (ids) => Object.fromEntries(ids.map((id) => [id, { lessonId: id, practice: { passed: true } }]));
const pass = (p = 90) => [{ percent: p }];
const q1Done = { 'demo-q1-w1': pass(), 'demo-q1-w2': pass() };
const step = (lessonReads, attemptsByTest, today) => nextStepFor('demo', { lessonReads, attemptsByTest, today }, WEEKS);

// 1
const before = step(read(['a', 'b', 'c']), q1Done, '2027-01-03');
ok(before?.kind === 'lesson' && before.lessonId === 'd', 'before Jan 4 the next quarter opens without the exam (no change yet)');
const after = step(read(['a', 'b', 'c']), q1Done, '2027-01-04');
ok(after?.kind === 'exam' && after.quarter === 1 && after.examId === 'demo-q1-final', 'from Jan 4 the Quarter 1 exam comes before Quarter 2');
// 2
ok(step(read(['a', 'b', 'c']), { ...q1Done, 'demo-q1-final': pass(65) }, '2027-01-05')?.kind === 'exam', 'a 65% exam does not open the next quarter');
ok(step(read(['a', 'b', 'c']), { ...q1Done, 'demo-q1-final': pass(70) }, '2027-04-05')?.lessonId === 'd', 'a 70% exam opens the next quarter (Quarter 2 opens again Apr 1 in round 2)');
ok(step(read(['a', 'b', 'c']), { ...q1Done, 'demo-q1-final': [{ percent: 40 }, { percent: 50 }, { percent: 60 }] }, '2027-04-05')?.lessonId === 'd', 'after three tries the next quarter opens anyway');
// still on Quarter 1 work: no exam yet
ok(step(read(['a', 'b']), { 'demo-q1-w1': pass() }, '2027-01-05')?.lessonId === 'c', 'no exam while Quarter 1 still has lessons');
// 3
const allDone = { ...q1Done, 'demo-q1-final': pass(), 'demo-q2-w1': pass() };
const last = step(read(['a', 'b', 'c', 'd']), allDone, '2027-01-05');
ok(last?.kind === 'exam' && last.quarter === 2, 'the last quarter’s exam is owed before the course is finished');
ok(step(read(['a', 'b', 'c', 'd']), { ...allDone, 'demo-q2-final': pass() }, '2027-01-05') === null, 'with every exam cleared the course is finished');
// 4
const half = nextStepFor('half', { lessonReads: read(['x']), attemptsByTest: { 'half-q1-w1': pass() }, today: '2027-01-05' }, WEEKS);
ok(half?.kind !== 'exam', 'a quarter still being written owes no exam');
// 5
const src = (p) => readFileSync(join(root, p), 'utf8');
ok(/if \(step\?\.kind === 'exam'\) \{[\s\S]{0,200}label: `Take your Quarter \$\{step\.quarter\} exam`/.test(src('lib/blockLinks.js')), 'a Today block sends her to the exam');
ok(/if \(step\.kind === 'exam'\) \{[\s\S]{0,600}data-up-to-exam/.test(src('components/Lessons/LessonsView.jsx')), '"You are up to" shows the exam');

if (fails.length) {
  console.log('FAIL\n- ' + fails.join('\n- '));
  process.exit(1);
}
console.log('PASS: from Jan 4 the quarter exam (70%+ or 3 tries) comes before the next quarter and before a course is finished; unwritten quarters owe none; Today and My Lessons both point to it.');
