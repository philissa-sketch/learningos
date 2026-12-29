// ---------------------------------------------------------------------------
// check-big-rewards.mjs — bigger rewards, named by Dr. Marigold (Dec 28 2026,
// owner item 17).
//
//   1. Bonuses are bigger than the everyday ones: first-try vocab (70%+),
//      Mom's OK on a project or book report, and a finished topic week.
//   2. Each one pays petals AND leaves a note naming what she did and the
//      petals; the note shows at the top of Today until she taps Thanks.
//   3. A topic-week bonus is paid only on the first pass of that week's test.
//
// Run: node checks/check-big-rewards.mjs [--self-test]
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
    ['no vocab bonus', 'store/useAppStore.js', (s) => s.replace("await get().grantBigReward('firstTryVocab',", "await Promise.resolve(")],
    ['no Mom OK bonus', 'store/useAppStore.js', (s) => s.replace("await get().grantBigReward('momOkProject',", "await Promise.resolve(")],
    ['no book report bonus', 'store/useAppStore.js', (s) => s.replace("if (ok) await get().grantBigReward('momOkReport',", "if (ok) await Promise.resolve(")],
    ['topic week paid on every pass', 'store/useAppStore.js', (s) => s.replace('if (wk && !earlierPass && topicWeeksOn', 'if (wk && topicWeeksOn')],
    ['note not saved', 'store/useAppStore.js', (s) => s.replace("await writeMeta('rewardNotes', next);", '')],
    ['Dr. Marigold does not say it', 'components/Schedule/TodayView.jsx', (s) => s.replace('data-reward-notes', 'data-x')],
    ['line does not name the petals', 'lib/bigRewards.js', (s) => s.replace('const p = `${petals} bonus petals`;', "const p = 'some petals';")],
    ['bonus as small as a warm-up', 'lib/bigRewards.js', (s) => s.replace('firstTryVocab: 25,', 'firstTryVocab: 3,')]
  ];
  let ok = true;
  for (const [name, file, f] of bugs) {
    const d = mkdtempSync(join(tmpdir(), 'br-'));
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
    const r = spawnSync(process.execPath, [join(d, 'checks', 'check-big-rewards.mjs'), `--root=${d}`], { encoding: 'utf8' });
    const caught = r.status !== 0;
    console.log(`${caught ? 'caught' : 'MISSED'}  ${name}`);
    if (!caught) ok = false;
  }
  console.log(ok ? `\nAll ${bugs.length} bugs caught.` : '\nSome bugs were missed.');
  process.exit(ok ? 0 : 1);
}

const fails = [];
const ok = (c, m) => {
  if (!c) fails.push(m);
};
const src = (p) => readFileSync(join(root, p), 'utf8');
const br = await import(pathToFileURL(join(root, 'lib/bigRewards.js')).href);
const { PETALS } = await import(pathToFileURL(join(root, 'config/assessment.js')).href);

// 1
const everyday = Math.max(PETALS.warmUp || 0, PETALS.lessonRead || 0, PETALS.unitTest || 0);
for (const [k, v] of Object.entries(br.BIG_REWARDS)) ok(v > everyday, `${k} (${v}) pays more than an everyday activity (${everyday})`);
// 2
const lines = {
  firstTryVocab: br.rewardLine('firstTryVocab', { right: 8, total: 10, petals: 25 }),
  momOkProject: br.rewardLine('momOkProject', { title: 'Seed Jar', petals: 20 }),
  momOkReport: br.rewardLine('momOkReport', { petals: 30 }),
  topicWeek: br.rewardLine('topicWeek', { title: 'Seeds', petals: 30 })
};
ok(/8 of 10/.test(lines.firstTryVocab) && /25 bonus petals/.test(lines.firstTryVocab), 'vocab line names her score and the petals');
ok(/Seed Jar/.test(lines.momOkProject) && /20 bonus petals/.test(lines.momOkProject), 'Mom’s OK line names the project and the petals');
ok(/book report/.test(lines.momOkReport) && /30 bonus petals/.test(lines.momOkReport), 'book report line names it and the petals');
ok(/Seeds/.test(lines.topicWeek) && /30 bonus petals/.test(lines.topicWeek), 'topic week line names the topic and the petals');
const store = src('store/useAppStore.js');
ok(/async grantBigReward\(kind, info = \{\}\)/.test(store) && /await writeMeta\('rewardNotes', next\);/.test(store) && /readMeta\('rewardNotes', \[\]\)/.test(store), 'bonuses leave a saved note');
ok(/if \(Number\(grade\.percent\) >= VOCAB_BONUS_PERCENT\) \{\s*await get\(\)\.grantBigReward\('firstTryVocab',/.test(store), 'vocab 70%+ pays the first-try bonus');
ok(/await get\(\)\.payProject\(id\);\s*await get\(\)\.grantBigReward\('momOkProject',/.test(store), 'Mom’s OK on a project pays the bonus');
ok(/if \(ok\) await get\(\)\.grantBigReward\('momOkReport',/.test(store), 'Mom’s OK on a book report pays the bonus');
// 3
ok(/if \(wk && !earlierPass && topicWeeksOn\(wk\.course/.test(store), 'a topic week pays once, on its first pass, in a topic-week course');
const today = src('components/Schedule/TodayView.jsx');
ok(/data-reward-notes/.test(today) && /dismissRewardNotes\(\)/.test(today), 'Dr. Marigold says it at the top of Today until she taps Thanks');

if (fails.length) {
  for (const f of fails) console.log('FAIL ', f);
  process.exit(1);
}
console.log('PASS: bigger rewards for first-try vocab, Mom’s OK and finished topic weeks, each named by Dr. Marigold on Today.');
