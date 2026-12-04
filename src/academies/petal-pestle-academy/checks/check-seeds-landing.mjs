// ---------------------------------------------------------------------------
// check-seeds-landing.mjs — seeds she earns fly into her count (Dec 4 2026).
//
// Asked for: "a visible seeds-landing animation when seeds are earned,
// especially from a retake pass."
//
//   1. Only seeds ARRIVING land: earned or granted. Not saving toward a goal,
//      not spending, not a grown-up taking some back, not petals.
//   2. Seeds already there when the app opens are not celebrated again.
//   3. A comeback (a re-take that came back to pass) a moment before makes the
//      landing BIG; an old comeback, or an ordinary pass, does not.
//   4. Seeds are still paid for SITTING — the amount is never bigger for
//      passing. The landing is bigger; the number is not.
//   5. It is mounted once in her school, and the menu's 🌟 count is the target.
//
// Run: node checks/check-seeds-landing.mjs        (self-test: --self-test)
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
    ['saving toward a goal lands as earned', 'lib/celebration.js', (s) => s.replace("const NOT_ARRIVING = ['reserve', 'unreserve', 'spend', 'deduct'];", "const NOT_ARRIVING = ['spend', 'deduct'];")],
    ['petals land as seeds', 'lib/celebration.js', (s) => s.replace("(e) => e && e.currency === 'seed' && Number(e.amount) > 0", '(e) => e && Number(e.amount) > 0')],
    ['old seeds land again', 'lib/celebration.js', (s) => s.replace(' && !seen.has(e.entryId)\n', '\n')],
    ['every landing is big', 'lib/celebration.js', (s) => s.replace("const big = !!recent && lastCelebration.kind === 'comeback';", 'const big = true;')],
    ['a stale comeback still makes it big', 'lib/celebration.js', (s) => s.replace("const big = !!recent && lastCelebration.kind === 'comeback';", "const big = lastCelebration?.kind === 'comeback';")],
    ['passing pays more seeds', 'store/useAppStore.js', (s) => s.replace("amount: form.kind === 'quarter' ? SEEDS.quarterTest : SEEDS.weeklyTest,", "amount: (form.kind === 'quarter' ? SEEDS.quarterTest : SEEDS.weeklyTest) * (attempt.celebration ? 2 : 1),")],
    ['the landing is never mounted', 'screens/HerSchool/HerSchool.jsx', (s) => s.replace('      <SeedsLanding />\n', '')],
    ['the seeds have nowhere to land', 'components/Navigation/NavBar.jsx', (s) => s.replace(' data-seed-counter', '')],
    ['seeds there at start are celebrated', 'components/Rewards/SeedsLanding.jsx', (s) => s.replace('      seen.current = new Set((ledger || []).map((e) => e.entryId));\n      return;', '      seen.current = new Set();')]
  ];
  let ok = true;
  for (const [name, file, f] of bugs) {
    const d = mkdtempSync(join(tmpdir(), 'csl-'));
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
    const r = spawnSync('node', [join(d, 'checks/check-seeds-landing.mjs'), '--root=' + d], { encoding: 'utf8' });
    console.log((r.status !== 0 ? 'caught   ' : 'MISSED   ') + name);
    if (r.status === 0) ok = false;
  }
  process.exit(ok ? 0 : 1);
}

const C = await import(pathToFileURL(join(root, 'lib/celebration.js')).href + '?t=' + Date.now());
const fails = [];
const e = (entryId, currency, amount, kind = 'grant') => ({ entryId, currency, amount, kind, at: '2026-12-04T15:00:00.000Z' });

// ---- 1/2 ----
const ledger = [
  e('old', 'seed', 9),
  e('new-test', 'seed', 9),
  e('new-petal', 'petal', 20),
  e('saved', 'seed', 10, 'reserve'),
  e('spent', 'seed', -25, 'spend'),
  e('taken', 'seed', -5, 'deduct'),
  e('match', 'seed', 3, 'match')
];
const got = C.seedArrivals(new Set(['old']), ledger).map((x) => x.entryId).sort();
if (JSON.stringify(got) !== JSON.stringify(['match', 'new-test'])) fails.push(`arrivals should be the new test seeds and the grown-up match, got ${got.join(', ') || 'nothing'}`);

// ---- 3 ----
const now = Date.parse('2026-12-04T15:00:05.000Z');
const arrivals = C.seedArrivals(new Set(['old']), ledger);
const fresh = { kind: 'comeback', testId: 'x', at: '2026-12-04T15:00:00.000Z' };
const stale = { kind: 'comeback', testId: 'x', at: '2026-12-04T14:00:00.000Z' };
const pass = { kind: 'pass', testId: 'x', at: '2026-12-04T15:00:00.000Z' };
const big = C.landingFor(arrivals, fresh, now);
if (!big?.big) fails.push('seeds right after a comeback do not land big');
if (C.landingFor(arrivals, stale, now)?.big) fails.push('a comeback an hour ago still makes a landing big');
if (C.landingFor(arrivals, pass, now)?.big) fails.push('an ordinary pass makes the landing big');
if (C.landingFor(arrivals, null, now)?.big !== false) fails.push('seeds with no celebration do not land at all');
if (big && big.amount !== 12) fails.push(`the landing should show the seeds that arrived (12), got ${big.amount}`);
if (big && !(big.seeds > C.landingFor(arrivals, null, now).seeds)) fails.push('a big landing does not throw more seeds');
if (C.landingFor([], fresh, now) !== null) fails.push('a landing shows with no seeds arriving');

// ---- 4/5: wiring, read as text ----
const txt = (p) => readFileSync(join(root, p), 'utf8');
if (!txt('store/useAppStore.js').includes("amount: form.kind === 'quarter' ? SEEDS.quarterTest : SEEDS.weeklyTest,")) {
  fails.push('the seeds for a test are no longer the flat sitting rate — passing must never pay more');
}
if (!txt('screens/HerSchool/HerSchool.jsx').includes('      <SeedsLanding />\n')) fails.push('the seeds landing is not mounted in her school');
if (!txt('components/Navigation/NavBar.jsx').includes('data-seed-counter')) fails.push('the menu’s 🌟 count is not marked as where seeds land');
const comp = txt('components/Rewards/SeedsLanding.jsx');
if (!comp.includes("document.querySelector('[data-seed-counter]')")) fails.push('the seeds do not fly to the 🌟 count');
if (!comp.includes('seen.current = new Set((ledger || []).map((e) => e.entryId));')) fails.push('seeds already there when the app opens would land again');
if (!comp.includes('useAppStore.getState().lastCelebration')) fails.push('the landing never asks whether it was a comeback');

if (fails.length) {
  console.log('FAIL\n- ' + fails.join('\n- '));
  process.exit(1);
}
console.log(
  'PASS: only seeds arriving land (not saving, spending, a grown-up deduction or petals); seeds already there do not; ' +
  'right after a comeback the landing is big, but not for an ordinary pass or an old comeback; the number is never ' +
  'bigger for passing; it is mounted once and flies to the menu’s 🌟 count.\nNOT TESTED HERE: how it looks.'
);
