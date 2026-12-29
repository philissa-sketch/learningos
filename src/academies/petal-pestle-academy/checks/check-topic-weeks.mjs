// ---------------------------------------------------------------------------
// check-topic-weeks.mjs — topic weeks in round 2 (Dec 28 2026, owner approved).
//
//   1. Herbalism, Science Lab, Social Studies and Human Body, from Jan 4 2027: key words + video come
//      before the week's first lesson; the word game and explain-back come
//      before the Friday test; then the test. Before Jan 4, and for courses
//      not yet moved, nothing changes.
//   2. Explain-back needs every lesson told back in at least 8 words.
//   3. The week's key words come from every lesson's glossary; the videos too.
//   4. Her lessons screen and Today's block both send her to the topic step,
//      and the week test button waits for it.
//   5. The daily 5-minute word game is on the Spelling & Vocabulary screen.
//
// Run: node checks/check-topic-weeks.mjs [--self-test]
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
    ['no key words step', 'lib/topicWeek.js', (s) => s.replace("if (phase === 'start') return w.keyWordsAt ? null : 'keywords';", "if (phase === 'start') return null;")],
    ['test without explain-back', 'lib/topicWeek.js', (s) => s.replace("    if (!explainDone(week, w)) return 'explain';\n", '')],
    ['explain-back takes one word', 'lib/topicWeek.js', (s) => s.replace('export const EXPLAIN_MIN_WORDS = 8;', 'export const EXPLAIN_MIN_WORDS = 1;')],
    ['topic weeks before Jan 4', 'lib/topicWeek.js', (s) => s.replace('return TOPIC_WEEK_COURSES.includes(courseId) && round2On(day);', 'return TOPIC_WEEK_COURSES.includes(courseId);')],
    ['lessons screen ignores the topic step', 'components/Lessons/LessonsView.jsx', (s) => s.replace("if (step.kind === 'topic') {", "if (step.kind === 'topic-x') {")],
    ['week test button skips the topic step', 'components/Lessons/LessonsView.jsx', (s) => s.replace(') : topicBeforeTest(week) ? (', ') : false ? (')],
    ['Today block ignores the topic step', 'lib/blockLinks.js', (s) => s.replace("if (step?.kind === 'topic') {", "if (step?.kind === 'topic-x') {")],
    ['Today does not pass topic work', 'components/Schedule/TodayView.jsx', (s) => s.replace('            attemptsByTest: useAppStore.getState().attemptsByTest(),\n            topicWork\n', '            attemptsByTest: useAppStore.getState().attemptsByTest()\n')],
    ['Human Body left out', 'lib/topicWeek.js', (s) => s.replace("'social', 'humanbody'];", "'social'];")],
    ['no daily word game', 'components/Assess/WordWeekView.jsx', (s) => s.replace('data-word-game-card', 'data-x')]
  ];
  let ok = true;
  for (const [name, file, f] of bugs) {
    const d = mkdtempSync(join(tmpdir(), 'tw-'));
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
    const r = spawnSync(process.execPath, [join(d, 'checks', 'check-topic-weeks.mjs'), `--root=${d}`], { encoding: 'utf8' });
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
const imp = (p) => import(pathToFileURL(join(root, p)).href);
const src = (p) => readFileSync(join(root, p), 'utf8');

const { nextStepFor } = await imp('lib/rotatingBlock.js');
const tw = await imp('lib/topicWeek.js');
const { allWeeks } = await imp('config/assessment.js');

const herbW1 = allWeeks().find((w) => w.id === 'herbalism-q1-w1');
const passed = (ids) => Object.fromEntries(ids.map((id) => [id, { lessonId: id, practice: { passed: true } }]));
const JAN = '2027-01-05';
const step = (course, extra = {}) => nextStepFor(course, { lessonReads: {}, attemptsByTest: {}, topicWork: {}, today: JAN, ...extra });

// 1
const s0 = step('herbalism');
ok(s0?.kind === 'topic' && s0.step === 'keywords' && s0.week.id === 'herbalism-q1-w1', 'Jan 5: Herbalism starts the week with key words and the video');
ok(step('sciencelab')?.kind === 'topic', 'Science Lab is a topic-week course');
ok(step('social')?.kind === 'topic' && step('humanbody')?.kind === 'topic', 'Social Studies and Human Body are topic-week courses');
for (const c of tw.TOPIC_WEEK_COURSES) {
  for (const w of allWeeks().filter((x) => x.course === c && x.quarter <= 2)) {
    const t0 = tw.topicWeekFor(w);
    ok(t0.keyWords.length >= 3, `${w.id}: at least 3 key words for the match game`);
    ok(t0.videos.length >= 1, `${w.id}: a video for key-words day`);
  }
}
ok(nextStepFor('herbalism', { lessonReads: {}, attemptsByTest: {}, topicWork: {}, today: '2026-12-30' })?.kind !== 'topic', 'before Jan 4 there are no topic steps');
ok(nextStepFor('herbalism', { lessonReads: {}, attemptsByTest: {}, today: JAN })?.kind === 'lesson', 'a caller that does not pass topic work is not changed');
const kw = { 'herbalism-q1-w1': { keyWordsAt: 'x' } };
const s1 = step('herbalism', { topicWork: kw });
ok(s1?.kind === 'lesson' && s1.lessonId === herbW1.lessons[0], 'after key words, the first lesson opens');
const allRead = passed(herbW1.lessons);
const s2 = step('herbalism', { lessonReads: allRead, topicWork: kw });
ok(s2?.kind === 'topic' && s2.step === 'game', 'all lessons done: the word game comes next');
const s3 = step('herbalism', { lessonReads: allRead, topicWork: { 'herbalism-q1-w1': { keyWordsAt: 'x', gameAt: 'y' } } });
ok(s3?.kind === 'topic' && s3.step === 'explain', 'then Explain it back');
const longText = 'the seed has a coat and a baby plant inside it';
const explain = Object.fromEntries(herbW1.lessons.map((id) => [id, longText]));
const s4 = step('herbalism', { lessonReads: allRead, topicWork: { 'herbalism-q1-w1': { keyWordsAt: 'x', gameAt: 'y', explain } } });
ok(s4?.kind === 'test' && s4.week.id === 'herbalism-q1-w1', 'then the Friday test on that topic');
// 2
const short = Object.fromEntries(herbW1.lessons.map((id) => [id, 'seeds are cool']));
ok(!tw.explainDone(herbW1, { explain: short }) && tw.explainDone(herbW1, { explain }), 'explain-back needs 8 words for each lesson');
// 3
const t = tw.topicWeekFor(herbW1);
ok(t.keyWords.length >= 8 && t.keyWords.some((k) => k.word === 'germination'), 'key words come from every lesson’s glossary');
ok(t.videos.length >= 1 && t.videos.every((v) => v.url), 'the week’s videos are listed');
const m = tw.matchRound(t.keyWords, 'a', 6);
ok(m.words.length === 6 && m.meanings.length === 6 && m.words.every((w) => m.meanings.includes(w.plain)), 'the match game pairs each word with its meaning');
// 4
const lv = src('components/Lessons/LessonsView.jsx');
ok(/const progress = \{ lessonReads, attemptsByTest, topicWork \};/.test(lv), 'the lessons screen passes her topic work');
ok(/if \(step\.kind === 'topic'\) \{/.test(lv) && /setTopicOpen\(\{ week: step\.week, step: step\.step \}\)/.test(lv), 'the lessons screen sends her to the topic step');
ok(/\) : topicBeforeTest\(week\) \? \(/.test(lv), 'the week test button waits for the topic steps');
ok(/if \(step\?\.kind === 'topic'\) \{/.test(src('lib/blockLinks.js')), 'Today’s block sends her to the topic step');
ok(/attemptsByTest: useAppStore\.getState\(\)\.attemptsByTest\(\),\s*topicWork\s*\}/.test(src('components/Schedule/TodayView.jsx')), 'Today passes her topic work');
ok(/async saveTopicWork\(weekId, patch\)/.test(src('store/useAppStore.js')) && /writeMeta\('topicWork', next\)/.test(src('store/useAppStore.js')), 'her topic work is saved');
// 5
ok(/data-word-game-card/.test(src('components/Assess/WordWeekView.jsx')), 'the daily 5-minute word game is on the Spelling & Vocabulary screen');

if (fails.length) {
  for (const f of fails) console.log('FAIL ', f);
  process.exit(1);
}
console.log('PASS: topic weeks (key words + video, lessons, game, explain back, then the test) for Herbalism, Science Lab, Social Studies and Human Body from Jan 4; daily word game.');
