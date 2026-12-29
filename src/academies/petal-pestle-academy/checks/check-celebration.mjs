// ---------------------------------------------------------------------------
// check-celebration.mjs — confetti and a chime for a pass (Dec 4 2026).
//
// Asked for: "confetti and sound when an attempt lands in a passing band
// (got-it, or the reading equivalent). A retake that converts a fail into a
// pass must be visibly bigger and different."
//
//   1. Dec 28 2026 (owner): 70–89% → 'pass', 90%+ → 'star', under 70 → nothing.
//      A reading test uses the same marks on its percent.
//   2. A re-take that passes (70%+) when no earlier try did → 'comeback'
//      (fireworks). A pass pays PASS_PETALS and Dr. Marigold names them.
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
    ['every score celebrates', 'lib/celebration.js', (s) => s.replace("  if (!passed(attempt)) return null;\n", '')],
    ['a comeback looks like a pass', 'lib/celebration.js', (s) => s.replace("  if (before.length && !before.some(passed)) return 'comeback';\n", '')],
    ['a second pass counts as a comeback', 'lib/celebration.js', (s) => s.replace('if (before.length && !before.some(passed))', 'if (before.length)')],
    ['only 90%+ celebrates again', 'lib/celebration.js', (s) => s.replace('export const PASS_PERCENT = 70;', 'export const PASS_PERCENT = 90;')],
    ['a pass pays nothing', 'store/useAppStore.js', (s) => s.split('    await get().grantPassPetals(attempt);\n').join('')],
    ['Dr. Marigold names no petals', 'lib/celebration.js', (s) => s.replace('return `You passed ${title}! +${petals} petals for your greenhouse.`;', 'return `Great job!`;')],
    ['no fireworks', 'components/Mentor/Celebration.jsx', (s) => s.replace('      if (style.fireworks) {', '      if (false) {')],
    ['the comeback is no bigger', 'lib/celebration.js', (s) => s.replace('    pieces: 160,', '    pieces: 60,')],
    ['reading percent ignored', 'lib/celebration.js', (s) => s.replace('  if (Number.isFinite(Number(attempt.percent)) && attempt.percent != null) return Number(attempt.percent) / 100;\n', '')],
    ['weekly tests never decide', 'store/useAppStore.js', (s) => s.replace('    attempt.celebration = celebrationFor(earlier, attempt);\n', '')],
    ['reading tests never decide', 'store/useAppStore.js', (s) => s.replace('    attempt.celebration = isLesson ? null : celebrationFor(earlier, attempt);\n', '')],
    ['the weekly test screen shows nothing', 'components/Assess/TestView.jsx', (s) => s.replace('{celebration && <Celebration kind={celebration} title={form.title} onDone={() => setCelebration(null)} />}', '')],
    ['the reading screen shows nothing', 'components/Assess/ReadingLessonView.jsx', (s) => s.replace('{celebration && <Celebration kind={celebration} title={form.title} onDone={() => setCelebration(null)} />}', '')],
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
if (C.celebrationFor([], w(0.9)) !== 'star') fails.push('90% first time is not the bigger celebration');
if (C.celebrationFor([], w(1)) !== 'star') fails.push('100% first time is not the bigger celebration');
if (C.celebrationFor([], w(0.8)) !== 'pass') fails.push('80% (a pass) gets no confetti');
if (C.celebrationFor([], w(0.7)) !== 'pass') fails.push('exactly 70% (a pass) gets no confetti');
if (C.celebrationFor([], w(0.69)) !== null) fails.push('69% (not a pass) gets confetti');
if (C.celebrationFor([], w(0.4)) !== null) fails.push('40% gets confetti');
if (C.celebrationFor([], r(92)) !== 'star') fails.push('a reading test at 92% (no fraction, only percent) is not celebrated');
if (C.celebrationFor([], r(75)) !== 'pass') fails.push('a reading test at 75% gets no confetti');

// ---- 2 ----
if (C.celebrationFor([w(0.5)], w(0.9)) !== 'comeback') fails.push('50% then 90% on the re-take is not a comeback');
if (C.celebrationFor([w(0.4), w(0.6)], w(1)) !== 'comeback') fails.push('a third-try got-it after two misses is not a comeback');
if (C.celebrationFor([r(33)], r(100)) !== 'comeback') fails.push('a reading re-take from 33% to 100% is not a comeback');
if (C.celebrationFor([w(0.95)], w(0.9)) !== 'star') fails.push('got-it twice is called a comeback');
if (C.celebrationFor([w(0.5)], w(0.8)) !== 'comeback') fails.push('a re-take from 50% to 80% (fail to pass) is not a comeback');
if (C.celebrationFor([w(0.75)], w(0.8)) !== 'pass') fails.push('a second pass is called a comeback');
if (C.celebrationFor([w(0.5)], w(0.6)) !== null) fails.push('a re-take still under 70% gets confetti');
// Petals for passing, named by Dr. Marigold.
if (!(C.PASS_PETALS.pass > 0 && C.PASS_PETALS.star > C.PASS_PETALS.pass && C.PASS_PETALS.comeback > C.PASS_PETALS.star)) fails.push('pass petals are not pass < star < comeback');
for (const k of ['pass', 'star', 'comeback']) {
  const line = C.marigoldPassLine(k, 'Seeds');
  if (!line || !line.includes(`+${C.PASS_PETALS[k]} petals`) || !line.includes('Seeds')) fails.push(`Dr. Marigold's ${k} line does not name the test and the petals`);
}
if (C.marigoldPassLine(null) !== null) fails.push('Dr. Marigold praises a test that was not passed');

// ---- 3 ----
const P = C.CELEBRATION_STYLE.pass;
const S = C.CELEBRATION_STYLE.star;
const B = C.CELEBRATION_STYLE.comeback;
if (!(S.pieces > P.pieces) || !(S.notes.length > P.notes.length)) fails.push('90%+ is not bigger than a pass');
if (!B.fireworks) fails.push('a comeback has no fireworks');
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
if ((store.match(/    await get\(\)\.grantPassPetals\(attempt\);\n/g) || []).length < 2) fails.push('a pass does not pay petals on both weekly and reading tests');
if (!comp.includes('data-marigold-pass') || !comp.includes('if (style.fireworks) {')) fails.push('the celebration has no Dr. Marigold line or no fireworks');
for (const [file, label] of [['components/Assess/TestView.jsx', 'weekly test'], ['components/Assess/ReadingLessonView.jsx', 'reading']]) {
  const v = txt(file);
  if (!v.includes('{celebration && <Celebration kind={celebration} title={form.title} onDone={() => setCelebration(null)} />}')) fails.push(`the ${label} results show no celebration`);
  if (!v.includes('setCelebration(saved?.celebration || null);')) fails.push(`the ${label} screen does not take the celebration from the saved attempt`);
  if (!v.includes('    unlockBell();\n')) fails.push(`the ${label} screen never unlocks sound, so the chime stays silent`);
}
if (!/export function playCelebration\(/.test(txt('lib/bell.js'))) fails.push('lib/bell.js has no celebration chime');

if (fails.length) {
  console.log('FAIL\n- ' + fails.join('\n- '));
  process.exit(1);
}
console.log(
  'PASS: a pass (70%+) on a weekly or reading test gets confetti and a chime, 90%+ a bigger one; under 70 gets none; a ' +
  're-take that passes after misses is a comeback — fireworks, longer, a longer chime, a sunflower and its own words; a ' +
  'pass pays petals and Dr. Marigold names them; the store ' +
  'saves the decision on both kinds of attempt and both results screens show it.\nNOT TESTED HERE: how it looks or sounds.'
);
