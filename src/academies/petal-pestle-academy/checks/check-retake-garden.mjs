// ---------------------------------------------------------------------------
// check-retake-garden.mjs — the re-take garden bed (Dec 4 2026).
//
// Asked for: "a retake-backlog garden view: failed and retake-queue tests
// shown as an empty or wilted garden bed that blooms as each is retaken and
// passed. It replaces the plain list of pending retakes or sits alongside it."
//
//   1. A test not sat yet that is owed      → 'empty' (bare soil).
//   2. Sat under 70%, re-take still to come → 'wilted'.
//   3. Under 70%, then re-taken to 70%+     → 'bloom'.
//   4. Three tries, never 70%               → 'rested' (a sprout, not dead).
//   5. Passed first time                    → not in the bed at all.
//   6. Reading tests plant here too; reading LESSONS do not.
//   7. Catch-Up shows the bed beside the list, and when she is caught up.
//
// Run: node checks/check-retake-garden.mjs        (self-test: --self-test)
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
    ['a first-time pass is planted', 'lib/retakeGarden.js', (s) => s.replace('    if (passed(list[0])) continue; // passed first time: never in the bed\n', '')],
    ['nothing ever blooms', 'lib/retakeGarden.js', (s) => s.replace("list.slice(1).some(passed) ? 'bloom'", "false ? 'bloom'")],
    ['three tries stay wilted forever', 'lib/retakeGarden.js', (s) => s.replace("list.length >= GARDEN_MAX_TRIES ? 'rested'", "false ? 'rested'")],
    ['owed tests are not planted', 'lib/retakeGarden.js', (s) => s.replace("    plots.push({ testId, title: titleOf(testId, null), state: 'empty', tries: 0, best: null, at: null });\n", '')],
    ['reading tests left out', 'lib/retakeGarden.js', (s) => s.replace("'weekly', 'quarter', 'reading-test', 'reading-quarter'", "'weekly', 'quarter'")],
    ['a bloom is not a flower', 'lib/retakeGarden.js', (s) => s.replace("bloom: { icon: '🌷'", "bloom: { icon: '🟫'")],
    ['every waiting plot shown again', 'lib/retakeGarden.js', (s) => s.replace('const shownWaiting = waiting.slice(0, maxWaiting);', 'const shownWaiting = waiting;')],
    ['flowers hidden by the cap', 'lib/retakeGarden.js', (s) => s.replace('return { visible: [...shownWaiting, ...grown],', 'return { visible: [...shownWaiting, ...grown].slice(0, maxWaiting),')],
    ['the garden ignores the cap', 'components/Rewards/RetakeGarden.jsx', (s) => s.replace('{visible.map((p) => {', '{plots.map((p) => {')],
    ['Catch-Up has no garden', 'components/Schedule/CatchUpView.jsx', (s) => s.split('{garden}').join('')],
    ['the garden is not told what is owed', 'components/Schedule/CatchUpView.jsx', (s) => s.replace('owedTestIds={(work.tests || []).map((t) => t.testId)}', 'owedTestIds={[]}')]
  ];
  let ok = true;
  for (const [name, file, f] of bugs) {
    const d = mkdtempSync(join(tmpdir(), 'crg-'));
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
    const r = spawnSync('node', [join(d, 'checks/check-retake-garden.mjs'), '--root=' + d], { encoding: 'utf8' });
    console.log((r.status !== 0 ? 'caught   ' : 'MISSED   ') + name);
    if (r.status === 0) ok = false;
  }
  process.exit(ok ? 0 : 1);
}

const G = await import(pathToFileURL(join(root, 'lib/retakeGarden.js')).href + '?t=' + Date.now());
const fails = [];
const at = (d) => `2026-11-${d}T15:00:00.000Z`;
const t = (kind, percent, d) => ({ kind, percent, at: at(d) });

const attemptsByTest = {
  'wk-first-pass': [t('weekly', 80, 10)],
  'wk-wilted': [t('weekly', 50, 11)],
  'wk-bloom': [t('weekly', 40, 12), t('weekly', 75, 16)],
  'wk-rested': [t('weekly', 30, 13), t('weekly', 40, 17), t('weekly', 55, 20)],
  'rd-bloom': [t('reading-test', 33, 14), t('reading-test', 83, 18)],
  'rd-lesson': [t('reading-lesson', 25, 15)]
};
const { plots, counts } = G.retakeGarden({ attemptsByTest, owedTestIds: ['wk-owed', 'wk-wilted'] });
const state = Object.fromEntries(plots.map((p) => [p.testId, p.state]));

if (state['wk-first-pass']) fails.push('a test passed first time is planted — it was never a re-take');
if (state['wk-wilted'] !== 'wilted') fails.push(`a failed test waiting for a re-take should be wilted (got ${state['wk-wilted']})`);
if (state['wk-bloom'] !== 'bloom') fails.push(`a test re-taken and passed should bloom (got ${state['wk-bloom']})`);
if (state['wk-rested'] !== 'rested') fails.push(`three tries without a pass should rest (got ${state['wk-rested']})`);
if (state['wk-owed'] !== 'empty') fails.push(`a test ready to sit and never sat should be bare soil (got ${state['wk-owed']})`);
if (state['rd-bloom'] !== 'bloom') fails.push('a reading re-take that passed does not bloom');
if (state['rd-lesson']) fails.push('a reading LESSON is planted in the re-take bed');
if (plots.filter((p) => p.testId === 'wk-wilted').length !== 1) fails.push('a test both owed and sat is planted twice');
if (counts.bloom !== 2 || counts.wilted !== 1 || counts.empty !== 1 || counts.rested !== 1) fails.push(`counts are off: ${JSON.stringify(counts)}`);
if (plots[0]?.state !== 'wilted') fails.push('what she can do something about (wilted) should come first');
if (G.PLOT_LOOK.bloom.icon === G.PLOT_LOOK.wilted.icon || G.PLOT_LOOK.bloom.icon === G.PLOT_LOOK.empty.icon) fails.push('a bloom looks the same as a wilted or empty plot');
if (/🥀|💀|☠/.test(G.PLOT_LOOK.rested.icon)) fails.push('three tries is drawn as a dead plant');

// ---- the cap: every flower, at most GARDEN_MAX_WAITING waiting plots ----
const big = { ...attemptsByTest };
const owedMany = Array.from({ length: 20 }, (_, i) => `owed-${i}`);
const bigBed = G.retakeGarden({ attemptsByTest: big, owedTestIds: owedMany });
const v = G.gardenView(bigBed.plots);
const waitingShown = v.visible.filter((p) => p.state === 'wilted' || p.state === 'empty').length;
if (waitingShown !== G.GARDEN_MAX_WAITING) fails.push(`the bed should show ${G.GARDEN_MAX_WAITING} waiting plots, showed ${waitingShown}`);
if (v.hiddenWaiting !== bigBed.counts.wilted + bigBed.counts.empty - G.GARDEN_MAX_WAITING) fails.push('the waiting plots not shown are not counted');
if (v.visible.filter((p) => p.state === 'bloom').length !== bigBed.counts.bloom) fails.push('a flower she grew is hidden by the cap');
const gcomp = readFileSync(join(root, 'components/Rewards/RetakeGarden.jsx'), 'utf8');
if (!gcomp.includes('{visible.map((p) => {') || !gcomp.includes('hiddenWaiting > 0')) fails.push('the garden screen shows every plot, or does not count the rest');

const view = readFileSync(join(root, 'components/Schedule/CatchUpView.jsx'), 'utf8');
if ((view.match(/\{garden\}/g) || []).length < 2) fails.push('Catch-Up should show the garden both with work open and when she is caught up');
if (!view.includes('owedTestIds={(work.tests || []).map((t) => t.testId)}')) fails.push('the garden is not told which tests are owed');
// Dec 28 2026: filtered to quarters that have opened (check-quarter-hold).
if (!view.includes('attemptsByTest={openQuartersOnly(useAppStore.getState().attemptsByTest())}')) fails.push('the garden is not given her attempts');

if (fails.length) {
  console.log('FAIL\n- ' + fails.join('\n- '));
  process.exit(1);
}
console.log(
  'PASS: the re-take bed plants bare soil for a test not sat yet, a wilted flower for a fail waiting on a re-take, a ' +
  'bloom for each one re-taken and passed, and a sprout after three tries; a first-time pass and reading lessons stay ' +
  'out; reading tests plant too; Catch-Up shows it beside the list and when she is caught up.\nNOT TESTED HERE: how it looks.'
);
