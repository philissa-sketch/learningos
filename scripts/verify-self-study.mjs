#!/usr/bin/env node
// ---------------------------------------------------------------------------
// verify-self-study.mjs — the self-study kit and every school built on it.
//
// Three things:
//   1. The kit's rules do what they say (path, glossary search, review
//      scheduling across long gaps, question types, settings).
//   2. Every school built on the kit has sound files — each problem named in a
//      sentence. A school folder with a problem fails here, by name, rather
//      than as a puzzling red somewhere else.
//   3. The kit stays shared: it imports nothing from any Academy folder.
//
// Run:  node scripts/verify-self-study.mjs
// ---------------------------------------------------------------------------
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const KIT = path.join(REPO, 'src/kits/self-study');
const mod = (rel) => import(pathToFileURL(path.join(REPO, rel)).href);

let failures = 0;
function ok(label, cond, detail = '') {
  if (cond) console.log(`  ✓ ${label}`);
  else {
    failures += 1;
    console.log(`  ✗ ${label}${detail ? `\n      ${detail}` : ''}`);
  }
}

const { DEFAULT_SETTINGS, settingsFor } = await mod('src/kits/self-study/settings.js');
const spine = await mod('src/kits/self-study/lib/spine.js');
const glossary = await mod('src/kits/self-study/lib/glossary.js');
const review = await mod('src/kits/self-study/lib/review.js');
const questions = await mod('src/kits/self-study/lib/questions.js');
const { schoolProblems } = await mod('src/kits/self-study/lib/school.js');

console.log('\n--- 1. settings ---');
{
  const { settings, problems } = settingsFor({ masteryBar: 0.85 });
  ok('an override lands', settings.masteryBar === 0.85);
  ok('...and everything else keeps its default', settings.reviewPerSession === DEFAULT_SETTINGS.reviewPerSession && problems.length === 0);
  const bad = settingsFor({ masteryBar: 'high', reviewIntervals: [1, 0], nope: 1 });
  ok('a wrong value falls back to the default', bad.settings.masteryBar === DEFAULT_SETTINGS.masteryBar);
  ok('...and every wrong value is reported', bad.problems.length === 3, bad.problems.join('; '));
  ok('defaults keep no calendar and lock nothing', DEFAULT_SETTINGS.lockAhead === false);
}

console.log('\n--- 2. the path ---');
{
  const stages = [{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }];
  const lessons = [
    { id: 'b1', stage: 'b', order: 1 },
    { id: 'a2', stage: 'a', order: 2 },
    { id: 'a1', stage: 'a', order: 1 },
    { id: 'x', stage: 'nowhere' }
  ];
  const order = spine.lessonsInPathOrder(stages, lessons).map((l) => l.id).join(',');
  ok('lessons follow stage order, then their order within a stage', order === 'a1,a2,b1,x', order);
  ok('a lesson on an undeclared stage is kept, not dropped', spine.pathOf(stages, lessons).at(-1).stage.id === spine.UNPLACED);
  ok('next lesson is the first not passed', spine.nextLesson(stages, lessons, { a1: { passed: true } }).id === 'a2');
  ok('with lockAhead off, anything opens', spine.canOpen('b1', stages, lessons, {}, { lockAhead: false }));
  ok('with lockAhead on, a lesson past the next one stays closed', !spine.canOpen('b1', stages, lessons, {}, { lockAhead: true }));
  ok('...and the next one itself opens', spine.canOpen('a1', stages, lessons, {}, { lockAhead: true }));

  const parts = [{ id: 'one', label: 'One' }, { id: 'two', label: 'Two' }];
  const byPart = [
    { id: 'late', part: 'two', stage: 'a', order: 1 },
    { id: 'early', part: 'one', stage: 'b', order: 1 }
  ];
  const spec = spine.pathSpec({ stages, parts });
  ok('a school with parts builds its path from them', spec.key === 'part' && spec.groups === parts);
  ok('...a school without parts still uses its stages', spine.pathSpec({ stages }).key === 'stage');
  ok('...and part order wins over stage order',
    spine.lessonsInPathOrder(parts, byPart, 'part').map((l) => l.id).join(',') === 'early,late');
  ok('...so "next" follows the parts', spine.nextLesson(parts, byPart, {}, 'part').id === 'early');
}

console.log('\n--- 3. the glossary ---');
{
  const terms = [
    { id: 'one', term: 'Alpha Beta', aka: ['AB'], meaning: 'first' },
    { id: 'two', term: 'Gamma', meaning: 'mentions alpha beta in passing' },
    { id: 'three', term: 'Delta', aka: ['alpha beta form'], meaning: 'x' }
  ];
  const hits = glossary.searchGlossary(terms, 'alpha beta').map((t) => t.id).join(',');
  ok('name beats other name beats meaning', hits === 'one,three,two', hits);
  ok('an abbreviation finds its term', glossary.searchGlossary(terms, 'ab')[0].id === 'one');
  ok('every word of a query must appear', glossary.searchGlossary(terms, 'alpha zzz').length === 0);
  ok('an empty query lists everything, alphabetically', glossary.searchGlossary(terms, '').map((t) => t.id).join(',') === 'one,three,two');
  const bad = glossary.glossaryProblems([{ id: 'a', term: 'A', meaning: 'm', seeAlso: ['ghost'] }, { id: 'a', term: 'B' }]);
  ok('duplicate ids, missing meanings and dead links are all named', bad.length === 3, bad.join('; '));
}

console.log('\n--- 4. review across long gaps ---');
{
  const I = [1, 3, 7];
  let item = review.afterAnswer(undefined, 'q', true, '2027-01-01', I);
  ok('first right answer comes back after the first gap', item.dueOn === '2027-01-02' && item.step === 0);
  item = review.afterAnswer(item, 'q', true, '2027-01-02', I);
  ok('each right answer moves one step out', item.step === 1 && item.dueOn === '2027-01-05');
  item = review.afterAnswer(review.afterAnswer(item, 'q', true, '2027-01-05', I), 'q', true, '2027-01-12', I);
  ok('the last gap repeats rather than running off the end', item.step === 2 && item.dueOn === '2027-01-19');
  item = review.afterAnswer(item, 'q', false, '2027-01-19', I);
  ok('a wrong answer comes back tomorrow', item.step === 0 && item.dueOn === '2027-01-20' && item.missed === 1);

  const items = Array.from({ length: 40 }, (_, n) => ({ questionId: `q${n}`, step: n % 3, dueOn: review.addDays('2027-01-01', n) }));
  const { session, waiting, dueTotal } = review.reviewSession(items, '2027-04-01', 10);
  ok('after a three-month gap everything is still there and due', dueTotal === 40);
  ok('...a session is capped, the rest wait', session.length === 10 && waiting === 30);
  ok('...and the most overdue come first', session[0].questionId === 'q0' && session[9].questionId === 'q9');
  ok('day keys are local and cross month ends', review.addDays('2027-01-31', 1) === '2027-02-01' && review.daysBetween('2027-01-25', '2027-02-04') === 10);
}

console.log('\n--- 5. question types ---');
{
  const choice = { id: 'c', prompt: 'p', correct: 'yes', explanation: 'e', distractors: [{ text: 'no', feedback: 'f' }] };
  const prepared = questions.prepareQuestion(choice);
  ok('a choice question is prepared with the right answer tracked through the shuffle', prepared.choices[prepared.answer] === 'yes');
  ok('...the right answer grades right', questions.gradeAnswer(prepared, prepared.answer));
  ok('...and a wrong one carries its own feedback', prepared.choiceFeedback[1 - prepared.answer] === 'f');
  ok('an identify question with no image is refused', questions.questionProblems({ ...choice, type: 'identify' }).some((p) => /image/.test(p)));
  ok('a wrong answer with no explanation is refused', questions.questionProblems({ ...choice, distractors: [{ text: 'no' }] }).length === 1);
  const w = questions.prepareQuestion({ id: 'w', type: 'written', prompt: 'p', modelAnswer: 'm', keyPoints: ['a', 'b', 'c', 'd'] });
  ok('a written answer covering enough key points counts', questions.gradeAnswer(w, { covered: [0, 1, 2] }, { writtenPassShare: 0.75 }));
  ok('...one covering too few does not', !questions.gradeAnswer(w, { covered: [0, 1] }, { writtenPassShare: 0.75 }));
  ok('...and ticking a point that does not exist earns nothing', !questions.gradeAnswer(w, { covered: [0, 1, 9] }, { writtenPassShare: 0.75 }));
  ok('an unknown type is named', questions.questionProblems({ id: 'u', type: 'riddle' })[0].includes('unknown type'));
}

console.log('\n--- 6. a school is checked, problem by problem ---');
{
  const bad = schoolProblems({
    name: 'T',
    subjects: [{ id: 's', label: 'S' }],
    stages: [{ id: 'g', label: 'G' }],
    glossary: [],
    lessons: [
      { id: 'l', title: 'L', subject: 'nope', stage: 'g', terms: ['ghost'], check: [] },
      { id: 'l', title: 'L2', subject: 's', stage: 'g', check: [{ id: 'q', prompt: 'p', correct: 'a', explanation: 'e', distractors: [{ text: 'b', feedback: 'f' }] }] }
    ]
  });
  const withParts = schoolProblems({
    name: 'T',
    subjects: [{ id: 's', label: 'S' }],
    stages: [{ id: 'g', label: 'G' }],
    parts: [{ id: 'p', label: 'P' }],
    glossary: [],
    lessons: [{ id: 'x', title: 'X', subject: 's', stage: 'g', part: 'nowhere', resources: [{ label: 'bad', url: 'javascript:alert(1)' }],
      check: [{ id: 'xq', prompt: 'p', correct: 'a', explanation: 'e', distractors: [{ text: 'b', feedback: 'f' }] }] }]
  });
  ok('a lesson naming an unknown part is caught', withParts.some((p) => p.includes('part "nowhere"')), withParts.join('; '));
  ok('a "Read more" link that is not a web address is caught', withParts.some((p) => p.includes('resource')), withParts.join('; '));
  for (const expected of ['subject "nope"', 'term "ghost"', 'no check questions', 'two lessons share the id']) {
    ok(`a school with a mistake is caught: ${expected}`, bad.some((p) => p.includes(expected)), bad.join('; '));
  }
}

console.log('\n--- 7. every school built on the kit ---');
{
  const academies = path.join(REPO, 'src/academies');
  const kitSchools = fs
    .readdirSync(academies, { withFileTypes: true })
    .filter((e) => e.isDirectory() && fs.existsSync(path.join(academies, e.name, 'school/school.js')));
  ok('at least one school is built on the kit', kitSchools.length > 0);
  for (const e of kitSchools) {
    const { school } = await mod(`src/academies/${e.name}/school/school.js`);
    const problems = schoolProblems(school);
    ok(`${e.name}: its files are sound`, problems.length === 0, problems.slice(0, 20).join('\n      '));
    const content = await mod(`src/academies/${e.name}/content.js`);
    ok(`${e.name}: its start screen is one of its own`, Boolean(content.views?.[content.nav?.navStartTab]));
  }
}

console.log('\n--- 8. the kit stays shared ---');
{
  const files = [];
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) walk(full);
      else if (/\.(jsx?|mjs)$/.test(e.name)) files.push(full);
    }
  };
  walk(KIT);
  const reaching = [];
  for (const f of files) {
    for (const m of fs.readFileSync(f, 'utf8').matchAll(/from\s+['"](\.[^'"]+)['"]/g)) {
      const target = path.resolve(path.dirname(f), m[1]);
      if (target.startsWith(path.join(REPO, 'src/academies'))) reaching.push(`${path.relative(KIT, f)} → ${m[1]}`);
    }
  }
  ok('the kit imports nothing from any Academy folder', reaching.length === 0, reaching.join('; '));
}

console.log(failures ? `\n✗ ${failures} failed\n` : '\n✓ all passed\n');
process.exit(failures ? 1 : 0);
