// ---------------------------------------------------------------------------
// check-reading-retake.mjs — reading tests are re-taken like weekly tests
// (Dec 4 2026).
//
// Decided: "Option A — add the same 3-attempt/2-day-wait/re-read-required
// system that weekly tests have in lib/assessmentEngine.js + lib/testGate.js,
// applied to lib/readingProgress.js and components/Assess/ReadingLessonView.jsx".
// With the pass mark her lesson locks use: 70%.
//
//   1. A Thursday or quarter reading test is CLEARED at 70%+, or after three
//      tries whatever the score. Until then the line does not move past it.
//   2. A re-take waits two days (RETAKE.minDaysBetween).
//   3. Before a re-take she reads that week's lessons again (a quarter test:
//      the last lesson of each module in the quarter), and only a re-read
//      AFTER the failed try counts.
//   4. The try number is saved with the attempt, and ON HER OWN counts only the
//      latest try of a test (not every try).
//
// Run: node checks/check-reading-retake.mjs        (self-test: --self-test)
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
    ['one sitting clears a reading test again', 'lib/readingProgress.js',
      (s) => s.replace('    if (OWN_KINDS.includes(a.kind)) tests.add(a.testId);', '    if (OWN_KINDS.includes(a.kind)) done.add(a.testId);')],
    ['three tries no longer open the line', 'lib/readingProgress.js',
      (s) => s.replace('  return l.length >= RETAKE.maxAttempts;\n}', '  return false;\n}')],
    ['no two-day wait', 'lib/readingProgress.js',
      (s) => s.replace('  if (waited < RETAKE.minDaysBetween) {', '  if (false) {')],
    ['re-reading is not required', 'lib/readingProgress.js',
      (s) => s.replace('  if (reReadFirst.length) {\n    return {', '  if (false) {\n    return {')],
    ['a re-read BEFORE the failed try counts', 'lib/readingProgress.js',
      (s) => s.replace('return !(at && latest.at && at > latest.at);', 'return !at;')],
    ['the block opens a re-take that is not allowed', 'lib/readingProgress.js',
      (s) => s.replace(' && (!retake || retake.allowed),', ',')],
    ['every try counts toward On her own', 'lib/readingProgress.js',
      (s) => s.replace("    if (OWN_KINDS.includes(a.kind) && latestOwn.get(a.testId) !== a) continue;\n", '')],
    ['the try number is always 1 again', 'store/useAppStore.js',
      (s) => s.replace('      attempt: earlier.length + 1,\n      module: form.module,', '      attempt: 1,\n      module: form.module,')],
    ['the reading screen has no "read it again"', 'components/Assess/ReadingLessonView.jsx',
      (s) => s.replace('await markReadingReread(rereading);', '')],
    ['Today ignores the re-reads', 'components/Schedule/TodayView.jsx',
      (s) => s.replace('readingToday(allAttempts, new Date(), undefined, readingRereads)', 'readingToday(allAttempts, new Date())')]
  ];
  let ok = true;
  for (const [name, file, f] of bugs) {
    const d = mkdtempSync(join(tmpdir(), 'crr-'));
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
    const r = spawnSync('node', [join(d, 'checks/check-reading-retake.mjs'), '--root=' + d], { encoding: 'utf8' });
    console.log((r.status !== 0 ? 'caught   ' : 'MISSED   ') + name);
    if (r.status === 0) ok = false;
  }
  process.exit(ok ? 0 : 1);
}

const R = await import(pathToFileURL(join(root, 'lib/readingProgress.js')).href + '?t=' + Date.now());
const { READING_MODULES } = await import(pathToFileURL(join(root, 'data/reading/course/readingCourse.js')).href);
const fails = [];
const K = R.READING_KINDS;

// Monday Nov 30 – Friday Dec 4 2026, local time.
const MON = new Date('2026-11-30T10:00:00');
const TUE = new Date('2026-12-01T10:00:00');
const WED = new Date('2026-12-02T10:00:00');
const key = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

// Module 1 week 1 done: its three lessons, then the Thursday test failed Monday.
const line = R.readingLine();
const t1 = line.find((p) => p.type === 'test');
const before = line.slice(0, line.indexOf(t1));
const lessonsDone = before.map((p, i) => ({ testId: p.id, kind: K.lesson, dayKey: '2026-11-20', at: `2026-11-2${i}T15:00:00.000Z`, right: 4, total: 4, percent: 100 }));
const fail1 = { testId: t1.id, kind: K.test, dayKey: key(MON), at: MON.toISOString(), right: 2, total: 6, percent: 33 };

// ---- 1. a failed test is not done, and nothing past it opens ----
let attempts = [...lessonsDone, fail1];
if (R.readingDone(attempts).has(t1.id)) fails.push('a reading test at 33% counts as done');
let today = R.readingToday(attempts, TUE);
if (today.next?.id !== t1.id) fails.push(`after a failed test the next piece should be that test again (got ${today.next?.id})`);
if (today.canStart) fails.push('a re-take opens the very next day');
if (!today.retake || today.retake.daysLeft !== 1) fails.push(`the wait should be one more day on Tuesday (got ${JSON.stringify(today.retake && today.retake.daysLeft)})`);

// ---- 2/3. after the wait, the re-reads are still owed ----
const toReRead = R.reReadListFor(t1.id);
const week = READING_MODULES[0].lessons.filter((l) => l.week === READING_MODULES[0].tests[0].week).map((l) => l.id);
if (JSON.stringify(toReRead) !== JSON.stringify(week)) fails.push(`a Thursday test's re-read list should be its week's lessons (${week.join(', ')}), got ${toReRead.join(', ')}`);
today = R.readingToday(attempts, WED);
if (today.canStart) fails.push('the re-take opens without re-reading the week');
if (JSON.stringify(today.retake?.reReadFirst) !== JSON.stringify(week)) fails.push('the screen is not told which lessons to read again');
const oldReads = Object.fromEntries(week.map((id) => [id, '2026-11-25T10:00:00.000Z']));
if (R.readingToday(attempts, WED, undefined, oldReads).canStart) fails.push('re-reads from BEFORE the failed try count');
const newReads = Object.fromEntries(week.map((id) => [id, TUE.toISOString()]));
today = R.readingToday(attempts, WED, undefined, newReads);
if (!today.canStart) fails.push(`two days on and the week read again, the re-take still does not open (${today.retake?.reason})`);
if (today.attemptNumber !== 2) fails.push(`the re-take should be try 2 (got ${today.attemptNumber})`);

// ---- 1. passing clears it; three tries clear it too ----
const pass2 = { testId: t1.id, kind: K.test, dayKey: key(WED), at: WED.toISOString(), right: 5, total: 6, percent: 83 };
if (!R.readingDone([...attempts, pass2]).has(t1.id)) fails.push('83% on the re-take does not clear the test');
const low = (n, d) => ({ testId: t1.id, kind: K.test, dayKey: d, at: `${d}T15:00:00.000Z`, right: 1, total: 6, percent: 17 + n });
const three = [...lessonsDone, low(0, '2026-11-23'), low(1, '2026-11-25'), low(2, '2026-11-27')];
if (!R.readingDone(three).has(t1.id)) fails.push('three tries under 70% still lock the reading line — she would be stuck for good');
if (R.readingRetakeStatus({ list: three.filter((a) => a.kind === K.test), todayKey: key(WED), testId: t1.id }).allowed) {
  fails.push('a fourth try is offered');
}

// ---- quarter test re-read list ----
const q = READING_MODULES.find((m) => m.quarterTest)?.quarterTest;
if (q) {
  const qList = R.reReadListFor(q.id);
  const modsInQ = READING_MODULES.filter((m) => m.quarter === q.quarter).length;
  if (qList.length !== modsInQ) fails.push(`a quarter test should ask for one lesson per module of its quarter (${modsInQ}), got ${qList.length}`);
}

// ---- 4. On her own counts the latest try only ----
const s = R.readingScores([fail1, pass2]);
if (!s.own || s.own.right !== 5 || s.own.total !== 6) fails.push(`On her own should count only the latest try (5/6), got ${s.own && `${s.own.right}/${s.own.total}`}`);

// ---- wiring, read as text ----
const txt = (p) => readFileSync(join(root, p), 'utf8');
const store = txt('store/useAppStore.js');
if (!store.includes('attempt: earlier.length + 1,\n      module: form.module,')) fails.push('the store does not save which try a reading test was');
if (!/async markReadingReread\(lessonId\)/.test(store)) fails.push('the store cannot record "I have read it again"');
if (!store.includes("readMeta('readingRereads', {})")) fails.push('re-reads are not loaded when the app opens');
const view = txt('components/Assess/ReadingLessonView.jsx');
if (!view.includes('await markReadingReread(rereading);')) fails.push('the reading screen has no way to record a re-read');
if (!view.includes('attempt: plan.attemptNumber || 1')) fails.push('the reading screen does not pass the try number with the form');
if (!txt('components/Schedule/TodayView.jsx').includes('readingToday(allAttempts, new Date(), undefined, readingRereads)')) {
  fails.push('Today’s Reading block does not know what she has read again');
}

if (fails.length) {
  console.log('FAIL\n- ' + fails.join('\n- '));
  process.exit(1);
}
console.log(
  'PASS: a reading test under 70% is re-taken — two days later, after its week’s lessons are read again (re-reads before ' +
  'the failed try do not count); 70%+ or three tries clears it and the line moves on; the try number is saved; On her ' +
  'own counts the latest try; the screen and Today both use it.\nNOT TESTED HERE: how the screens look.'
);
