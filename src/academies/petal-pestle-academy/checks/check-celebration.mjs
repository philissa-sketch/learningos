// ---------------------------------------------------------------------------
// check-celebration.mjs — confetti and a chime for a pass (Dec 4 2026).
//
// Asked for: "confetti and sound when an attempt lands in a passing band
// (got-it, or the reading equivalent). A retake that converts a fail into a
// pass must be visibly bigger and different."
//
//   1. got-it (90%+) → 'pass'. 70–89% → nothing (it clears the week, but it is
//      "nearly"). A reading test uses the same band on its percent.
//   2. A re-take that reaches got-it when no earlier try did → 'comeback'.
//   3. A comeback is bigger AND different: more pieces, longer, more notes,
//      its own words.
//   4. The store saves the decision on the attempt, for weekly AND reading
//      tests, and both results screens show it and unlock the sound from the
//      Finish click.
//
// Run: node checks/check-celebration.mjs        (self-test: --self-test)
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
    ['every score celebrates', 'lib/celebration.js', (s) => s.replace("  if (!reachedGotIt(attempt)) return null;\n", '')],
    ['a comeback looks like a pass', 'lib/celebration.js', (s) => s.replace("  if (before.length && !before.some(reachedGotIt)) return 'comeback';\n", '')],
    ['a second got-it counts as a comeback', 'lib/celebration.js', (s) => s.replace('if (before.length && !before.some(reachedGotIt))', 'if (before.length)')],
    ['the comeback is no bigger', 'lib/celebration.js', (s) => s.replace('    pieces: 160,', '    pieces: 60,')],
    ['reading percent ignored', 'lib/celebration.js', (s) => s.replace('  if (Number.isFinite(Number(attempt.percent)) && attempt.percent != null) return Number(attempt.percent) / 100;\n', '')],
    ['weekly tests never decide', 'store/useAppStore.js', (s) => s.replace('    attempt.celebration = celebrationFor(earlier, attempt);\n', '')],
    ['reading tests never decide', 'store/useAppStore.js', (s) => s.replace('    attempt.celebration = isLesson ? null : celebrationFor(earlier, attempt);\n', '')],
    ['the weekly test screen shows nothing', 'components/Assess/TestView.jsx', (s) => s.replace('{celebration && <Celebration kind={celebration} onDone={() => setCelebration(null)} />}', '')],
    ['the reading screen shows nothing', 'components/Assess/ReadingLessonView.jsx', (s) => s.replace('{celebration && <Celebration kind={celebration} onDone={() => setCelebration(null)} />}', '')],
    ['the chime is never unlocked', 'components/Assess/TestView.jsx', (s) => s.replace('    unlockBell();\n', '')],
    ['no sound at all', 'components/Mentor/Celebration.jsx', (s) => s.replace("    playCelebration(style.notes, { volume: kind === 'comeback' ? 0.45 : 0.3 });\n", '')]
  ];
  let ok = true;
  for (const [name, file, f] of bugs) {
    const d = mkdtempSync(join(tmpdir(), 'ccl-'));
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
    const r = spawnSync('node', [join(d, 'checks/check-celebration.mjs'), '--root=' + d], { encoding: 'utf8' });
    console.log((r.status !== 0 ? 'caught   ' : 'MISSED   ') + name);
    if (r.status === 0) ok = false;
  }
  process.exit(ok ? 0 : 1);
}

const C = await import(pathToFileURL(join(root, 'lib/celebration.js')).href + '?t=' + Date.now());
const fails = [];
const w = (fraction) => ({ fraction, percent: Math.round(fraction * 100) });
const r = (percent) => ({ percent, right: 0, total: 10 });

// ---- 1 ----
if (C.celebrationFor([], w(0.9)) !== 'pass') fails.push('90% first time is not celebrated');
if (C.celebrationFor([], w(1)) !== 'pass') fails.push('100% first time is not celebrated');
if (C.celebrationFor([], w(0.8)) !== null) fails.push('80% ("nearly") gets confetti — only got-it does');
if (C.celebrationFor([], w(0.4)) !== null) fails.push('40% gets confetti');
if (C.celebrationFor([], r(92)) !== 'pass') fails.push('a reading test at 92% (no fraction, only percent) is not celebrated');
if (C.celebrationFor([], r(75)) !== null) fails.push('a reading test at 75% gets confetti');

// ---- 2 ----
if (C.celebrationFor([w(0.5)], w(0.9)) !== 'comeback') fails.push('50% then 90% on the re-take is not a comeback');
if (C.celebrationFor([w(0.4), w(0.6)], w(1)) !== 'comeback') fails.push('a third-try got-it after two misses is not a comeback');
if (C.celebrationFor([r(33)], r(100)) !== 'comeback') fails.push('a reading re-take from 33% to 100% is not a comeback');
if (C.celebrationFor([w(0.95)], w(0.9)) !== 'pass') fails.push('got-it twice is called a comeback');
if (C.celebrationFor([w(0.5)], w(0.8)) !== null) fails.push('a re-take that only reaches "nearly" gets confetti');

// ---- 3 ----
const P = C.CELEBRATION_STYLE.pass;
const B = C.CELEBRATION_STYLE.comeback;
if (!(B.pieces >= P.pieces * 2)) fails.push(`a comeback should be visibly bigger (pieces ${B.pieces} vs ${P.pieces})`);
if (!(B.seconds > P.seconds)) fails.push('a comeback should last longer');
if (!(B.notes.length > P.notes.length)) fails.push('a comeback chime should be longer');
if (B.title === P.title) fails.push('a comeback says the same words as a pass');
const comp = readFileSync(join(root, 'components/Mentor/Celebration.jsx'), 'utf8');
if (!comp.includes("kind === 'comeback' ?") || !comp.includes('data-bloom')) fails.push('a comeback has no different centerpiece on screen');
if (!comp.includes("playCelebration(style.notes, { volume: kind === 'comeback' ? 0.45 : 0.3 });")) fails.push('the celebration makes no sound');
if (!comp.includes('prefers-reduced-motion')) fails.push('the confetti ignores a request for reduced motion');

// ---- 4 ----
const txt = (p) => readFileSync(join(root, p), 'utf8');
const store = txt('store/useAppStore.js');
if (!store.includes('    attempt.celebration = celebrationFor(earlier, attempt);\n')) fails.push('a weekly test attempt is never given its celebration');
if (!store.includes('    attempt.celebration = isLesson ? null : celebrationFor(earlier, attempt);\n')) fails.push('a reading test attempt is never given its celebration');
for (const [file, label] of [['components/Assess/TestView.jsx', 'weekly test'], ['components/Assess/ReadingLessonView.jsx', 'reading']]) {
  const v = txt(file);
  if (!v.includes('{celebration && <Celebration kind={celebration} onDone={() => setCelebration(null)} />}')) fails.push(`the ${label} results show no celebration`);
  if (!v.includes('setCelebration(saved?.celebration || null);')) fails.push(`the ${label} screen does not take the celebration from the saved attempt`);
  if (!v.includes('    unlockBell();\n')) fails.push(`the ${label} screen never unlocks sound, so the chime stays silent`);
}
if (!/export function playCelebration\(/.test(txt('lib/bell.js'))) fails.push('lib/bell.js has no celebration chime');

if (fails.length) {
  console.log('FAIL\n- ' + fails.join('\n- '));
  process.exit(1);
}
console.log(
  'PASS: got-it (90%+) on a weekly or reading test gets confetti and a chime; "nearly" does not; a re-take that reaches ' +
  'got-it after misses is a comeback — more confetti, longer, a longer chime, a sunflower and its own words; the store ' +
  'saves the decision on both kinds of attempt and both results screens show it.\nNOT TESTED HERE: how it looks or sounds.'
);
