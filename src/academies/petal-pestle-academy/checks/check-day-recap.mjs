// ---------------------------------------------------------------------------
// check-day-recap.mjs — the end-of-day recap (Dec 4 2026).
//
// Asked for: when the school day ends, "a specific congratulations line naming
// what she did that day, seeds earned today, her running seed total, and —
// pulled from whichever reward she's currently closest to or has marked as
// wanted — how many more seeds she needs to reach it. Build this against the
// reward catalog generically (don't hardcode specific rewards) … this recap
// should keep working once that catalog changes."
//
//   1. The line NAMES what she did: lessons by title, tests by title, reading,
//      her log. A day with nothing still gets a kind line.
//   2. Seeds today: only seeds that arrived today (not saved, spent, other days).
//   3. The reward: the one marked wanted if it is in the catalog; else the
//      cheapest she cannot afford yet; else (she can afford all) the dearest.
//   4. GENERIC: a made-up catalog with different field names works when its
//      own accessors are passed, and no reward id appears in the recap code.
//   5. Today shows it once the day's last block is over.
//
// Run: node checks/check-day-recap.mjs        (self-test: --self-test)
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
    ['the wanted reward is ignored', 'lib/dayRecap.js', (s) => s.replace('  if (wanted) return shape(wanted, true);\n', '')],
    ['closest means cheapest overall', 'lib/dayRecap.js', (s) => s.replace('const notYet = list.filter((r) => costOf(r) > have(r))', 'const notYet = list')],
    ['saved seeds count as earned today', 'lib/dayRecap.js', (s) => s.replace("const NOT_EARNED = ['reserve', 'unreserve', 'spend', 'deduct'];", "const NOT_EARNED = ['spend', 'deduct'];")],
    ['every day’s seeds count as today', 'lib/dayRecap.js', (s) => s.replace('if (amt > 0 && localDay(e.at) === dayKey) n += amt;', 'if (amt > 0) n += amt;')],
    ['the line names no lessons', 'lib/dayRecap.js', (s) => s.replace('joinNames(done.lessons.slice(0, 3))', "'some lessons'")],
    ['tests left out of the line', 'lib/dayRecap.js', (s) => s.replace('  if (allTests.length) bits.push(', '  if (false) bits.push(')],
    ['a catalog with other field names breaks', 'lib/dayRecap.js', (s) => s.replace('const notYet = list.filter((r) => costOf(r) > have(r)).sort((a, b) => costOf(a) - have(a) - (costOf(b) - have(b)));', 'const notYet = list.filter((r) => r.seeds > have(r)).sort((a, b) => a.seeds - b.seeds);')],
    ['a reward hardcoded into the recap', 'components/Schedule/DayRecap.jsx', (s) => s.replace('    rewards: resolveRewards(rewardEdits),', "    rewards: resolveRewards(rewardEdits).filter((r) => r.id === 'sr-botanical'),")],
    ['the recap ignores what she marked', 'components/Schedule/DayRecap.jsx', (s) => s.replace('    wantedId,\n', '    wantedId: null,\n')],
    ['Today never shows the recap', 'components/Schedule/TodayView.jsx', (s) => s.replace('<DayRecap onNavigate={onNavigate} />', 'null')]
  ];
  let ok = true;
  for (const [name, file, f] of bugs) {
    const d = mkdtempSync(join(tmpdir(), 'cdr-'));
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
    const r = spawnSync('node', [join(d, 'checks/check-day-recap.mjs'), '--root=' + d], { encoding: 'utf8' });
    console.log((r.status !== 0 ? 'caught   ' : 'MISSED   ') + name);
    if (r.status === 0) ok = false;
  }
  process.exit(ok ? 0 : 1);
}

const D = await import(pathToFileURL(join(root, 'lib/dayRecap.js')).href + '?t=' + Date.now());
const { DEFAULT_SEED_REWARDS } = await import(pathToFileURL(join(root, 'data/rewards/seedRewards.js')).href);
const fails = [];

// Friday Dec 4 2026, 3:40pm local.
const FRI = new Date('2026-12-04T15:40:00');
const todayAt = (h) => new Date(`2026-12-04T${h}:00`).toISOString();
const yesterday = new Date('2026-12-03T14:00:00').toISOString();

// ---- 1. the line names what she did ----
const lessonReads = {
  'herb-1': { lessonId: 'herb-1', firstReadAt: todayAt('10:00') },
  'herb-2': { lessonId: 'herb-2', firstReadAt: yesterday },
  'body-1': { lessonId: 'body-1', firstReadAt: yesterday, lastReadAt: todayAt('11:00') }
};
const titles = { 'herb-1': 'Chamomile', 'herb-2': 'Yarrow', 'body-1': 'The Heart' };
const attempts = [
  { kind: 'weekly', testId: 'w4', title: 'Week 4 test', dayKey: '2026-12-04', at: todayAt('13:00'), celebration: 'comeback' },
  { kind: 'reading-lesson', testId: 'rd-1', title: 'The Fox and the Crow', dayKey: '2026-12-04', at: todayAt('09:30') },
  { kind: 'weekly', testId: 'w3', title: 'Week 3 test', dayKey: '2026-12-03', at: yesterday }
];
const journal = [{ at: todayAt('14:00') }];
const ledger = [
  { currency: 'seed', amount: 9, kind: 'grant', at: todayAt('13:00') },
  { currency: 'seed', amount: 22, kind: 'grant', at: yesterday },
  { currency: 'seed', amount: 10, kind: 'reserve', at: todayAt('13:05') },
  { currency: 'seed', amount: -25, kind: 'spend', at: todayAt('13:10') },
  { currency: 'petal', amount: 30, kind: 'grant', at: todayAt('13:00') }
];
const recap = D.dayRecap({
  date: FRI, ledger, attempts, lessonReads, journal,
  lessonTitle: (id) => titles[id] || id,
  seedTotal: 50,
  rewards: DEFAULT_SEED_REWARDS
});
for (const want of ['Chamomile', 'The Heart', 'Week 4 test', 'The Fox and the Crow', 'Plant Detective Log']) {
  if (!recap.congrats.includes(want)) fails.push(`the line does not name "${want}": ${recap.congrats}`);
}
if (recap.congrats.includes('Yarrow') || recap.congrats.includes('Week 3')) fails.push('the line names yesterday’s work');
if (!/sat your test: Week 4 test/.test(recap.congrats)) fails.push('the test she sat today is not named as a test she sat');
if (!/came back to Week 4 test/.test(recap.congrats)) fails.push('a comeback today is not mentioned');
const one = D.congratsLine(D.doneOn({ dayKey: '2026-12-04', lessonReads: { 'herb-1': lessonReads['herb-1'] }, lessonTitle: (id) => titles[id] }));
if (!one.includes('read your lesson on Chamomile')) fails.push(`one lesson today is not named: ${one}`);
const empty = D.dayRecap({ date: FRI, rewards: DEFAULT_SEED_REWARDS });
if (!empty.congrats || /undefined|NaN/.test(empty.congrats)) fails.push('a day with nothing done gets no line, or a broken one');

// ---- 2 ----
if (recap.seedsToday !== 9) fails.push(`seeds today should be 9 (not yesterday’s, not saved, spent or petals), got ${recap.seedsToday}`);
if (recap.seedTotal !== 50) fails.push('the running total is not passed through');

// ---- 3. which reward ----
const cat = [
  { id: 'a', name: 'Small', seeds: 25 },
  { id: 'b', name: 'Medium', seeds: 60 },
  { id: 'c', name: 'Big', seeds: 500 }
];
let t = D.rewardTarget({ rewards: cat, seeds: 40 });
if (t?.reward.id !== 'b' || t.need !== 20 || t.wanted) fails.push(`with 40 seeds the closest is Medium, 20 to go (got ${t?.name}, ${t?.need})`);
t = D.rewardTarget({ rewards: cat, seeds: 40, wantedId: 'c' });
if (t?.reward.id !== 'c' || t.need !== 460 || !t.wanted) fails.push('the reward she marked as wanted is not the one named');
t = D.rewardTarget({ rewards: cat, seeds: 40, wantedId: 'gone' });
if (t?.reward.id !== 'b') fails.push('a wanted reward no longer in the catalog breaks the recap');
t = D.rewardTarget({ rewards: cat, seeds: 900 });
if (t?.reward.id !== 'c' || t.need !== 0) fails.push('when she can afford everything, the dearest should show with 0 to go');
t = D.rewardTarget({ rewards: cat, seeds: 40, wantedId: 'c', haveFor: (r) => (r.id === 'c' ? 400 : 40) });
if (t?.need !== 100) fails.push('a goal’s own progress (saved seeds plus the match) is not used');
if (D.rewardTarget({ rewards: [], seeds: 10 }) !== null) fails.push('an empty catalog should give no reward, not crash');

// ---- 4. generic: a redesigned catalog ----
const redesigned = [
  { id: 'x1', title: 'Pottery class', price: 300 },
  { id: 'x2', title: 'Seed packet', price: 15 },
  { id: 'x3', title: 'Kite', price: 80 }
];
t = D.rewardTarget({ rewards: redesigned, seeds: 50 });
if (t?.reward.id !== 'x3' || t.name !== 'Kite' || t.need !== 30) fails.push(`a catalog with title/price fields does not work (got ${JSON.stringify(t && { n: t.name, need: t.need })})`);
t = D.rewardTarget({ rewards: [{ id: 'y', label: 'Zoo', cost: { gold: 5 } }], seeds: 1, costOf: (r) => r.cost.gold, nameOf: (r) => r.label });
if (t?.name !== 'Zoo' || t.need !== 4) fails.push('a catalog with its own shape cannot pass its own accessors');

const lib = readFileSync(join(root, 'lib/dayRecap.js'), 'utf8');
const comp = readFileSync(join(root, 'components/Schedule/DayRecap.jsx'), 'utf8');
for (const r of DEFAULT_SEED_REWARDS) {
  if (lib.includes(`'${r.id}'`) || comp.includes(`'${r.id}'`)) fails.push(`the recap hardcodes the reward ${r.id}`);
}
if (/'(privilege|treat|outing|real|big|dream)'/.test(lib + comp)) fails.push('the recap hardcodes a reward tier');
if (!comp.includes('    rewards: resolveRewards(rewardEdits),')) fails.push('the recap does not read the live catalog (with a grown-up’s edits)');
if (!comp.includes('    wantedId,\n')) fails.push('the recap does not know which reward she marked as wanted');

// ---- 5 ----
const today = readFileSync(join(root, 'components/Schedule/TodayView.jsx'), 'utf8');
if (!today.includes('ordered.length > 0 && now >= Math.max(...ordered.map((b) => b.endMin)) ? (')) fails.push('Today does not wait for the last block of the day');
if (!today.includes('<DayRecap onNavigate={onNavigate} />')) fails.push('Today never shows the recap');

if (fails.length) {
  console.log('FAIL\n- ' + fails.join('\n- '));
  process.exit(1);
}
console.log(
  'PASS: the recap names today’s lessons, tests, reading and log entries (not yesterday’s) and a comeback; seeds today ' +
  'are only seeds that arrived today; the reward is the one she marked, else the nearest she cannot afford yet, else ' +
  'the dearest; a redesigned catalog with other field names works; no reward or tier is named in the code; Today shows ' +
  'it after the day’s last block.\nNOT TESTED HERE: how it looks.'
);
