// ---------------------------------------------------------------------------
// GRAMMAR DRILL + MORNING QUESTION. Run: node scripts/verify-grammar-drill.mjs
//
// The parent chose "Build both" on Dec 21, 2026: a ten-minute daily grammar
// drill at the level the placement found, and a map or money question in the
// morning meeting twice a week. This checks the rules, the content, and that
// his sittings travel between the two computers like the rest of his work.
// ---------------------------------------------------------------------------
import './lib/academy-under-test.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const moduleUrl = (rel) => pathToFileURL(path.join(REPO, rel)).href;
const read = (rel) => fs.readFileSync(path.join(REPO, rel), 'utf8');
const academyUnderTest = process.env.ACADEMY || 'lamar';

let passed = 0;
const failures = [];
function ok(cond, label) {
  if (cond) { passed += 1; console.log('PASS  ' + label); }
  else { failures.push(label); console.log('FAIL  ' + label); }
}

const G = await import(moduleUrl('src/lib/grammarDrill.js'));
const Q = await import(moduleUrl('src/lib/morningQuestion.js'));

// ---- the checker ----------------------------------------------------------
const item = { id: 'x', w: 'he go home.', a: ['He goes home.'] };
ok(G.isCorrectAnswer(item, 'He goes home.'), 'the right sentence is right');
ok(G.isCorrectAnswer(item, '  He  goes home. '), 'extra spaces do not count against him');
ok(!G.isCorrectAnswer(item, 'he goes home.'), 'a missing capital is wrong');
ok(!G.isCorrectAnswer(item, 'He goes home'), 'a missing period is wrong');
ok(!G.isCorrectAnswer(item, ''), 'a blank is wrong');
ok(G.isCorrectAnswer({ a: ["It's late."] }, 'It\u2019s late.'), 'a curly apostrophe counts as an apostrophe');

// ---- the rules on a small drill -------------------------------------------
const drill = {
  perDay: 3, passScore: 2, passDays: 2,
  skills: [
    { id: 's1', items: ['a', 'b', 'c', 'd'].map((id) => ({ id, a: [id] })) },
    { id: 's2', items: ['e', 'f', 'g'].map((id) => ({ id, a: [id] })) }
  ]
};
const sit = (date, skillId, rs) => G.sittingRow({ date, skillId, results: rs.map(([itemId, correct]) => ({ itemId, correct, typed: '' })), now: new Date(date + 'T12:00:00Z') });
ok(G.currentSkill(drill, [])?.id === 's1', 'he starts on the first skill');
let set = G.todaysSet(drill, [], '2027-01-04');
ok(set.items.length === 3 && set.items.every((i) => i.skillId === 's1'), 'a day is perDay sentences from the current skill');
ok(JSON.stringify(G.todaysSet(drill, [], '2027-01-04')) === JSON.stringify(set), 'the same day always gets the same set');
const day1 = [sit('2027-01-04', 's1', [['a', false], ['b', true], ['c', true]])];
ok(G.todaysSet(drill, day1, '2027-01-05').items[0].id === 'a', 'a missed sentence comes back first the next day');
ok(G.todaysSet(drill, day1, '2027-01-05').items.some((i) => i.id === 'd'), 'then sentences he has not seen');
ok(G.currentSkill(drill, day1)?.id === 's1', 'one passing day is not enough');
const twoSameDay = [...day1, sit('2027-01-04', 's1', [['a', true], ['b', true], ['c', true]])];
ok(G.currentSkill(drill, twoSameDay)?.id === 's1', 'two passing sittings on ONE day still count as one day');
const day2 = [...day1, sit('2027-01-05', 's1', [['a', true], ['d', true], ['b', false]])];
ok(G.currentSkill(drill, day2)?.id === 's2', 'two passing days move him to the next skill');
const failing = [sit('2027-01-04', 's1', [['a', false], ['b', false], ['c', true]]), sit('2027-01-05', 's1', [['a', false], ['b', false], ['c', true]])];
ok(G.currentSkill(drill, failing)?.id === 's1', 'failing days never move him on');
const all = [...day2, sit('2027-01-06', 's2', [['e', true], ['f', true], ['g', true]]), sit('2027-01-07', 's2', [['e', true], ['f', true], ['g', true]])];
const mixed = G.todaysSet(drill, all, '2027-01-08');
ok(G.currentSkill(drill, all) === null && mixed.mode === 'mixed' && mixed.items.length === 3, 'after the last skill it keeps going as mixed review');
ok(G.sittingOn(day1, '2027-01-04')?.correct === 2 && !G.sittingOn(day1, '2027-01-05'), 'sittingOn finds the day\'s sitting');
const row = day1[0];
ok(row.kind === 'sitting' && row.total === 3 && row.correct === 2 && row.createdAt, 'the saved row carries its score and an identity');

// ---- the school's content -------------------------------------------------
if (academyUnderTest === 'lamar') {
  const { GRAMMAR_DRILL } = await import(moduleUrl('src/academies/lamar/data/writing/grammarDrill.js'));
  const ids = GRAMMAR_DRILL.skills.flatMap((s) => s.items.map((i) => i.id));
  ok(new Set(ids).size === ids.length, `every sentence id is unique (${ids.length})`);
  ok(GRAMMAR_DRILL.skills.every((s) => s.items.length >= GRAMMAR_DRILL.perDay), 'every skill has at least a day\'s worth of sentences');
  const notAlreadyRight = GRAMMAR_DRILL.skills.flatMap((s) => s.items).filter((i) => G.isCorrectAnswer(i, i.w));
  ok(notAlreadyRight.length === 0, 'no sentence is already correct as shown' + (notAlreadyRight.length ? ': ' + notAlreadyRight.map((i) => i.id).join(', ') : ''));
  ok(GRAMMAR_DRILL.skills.every((s) => s.rule && s.example?.wrong && s.example?.right && s.level), 'every skill has a rule and a worked example');
  ok(GRAMMAR_DRILL.skills.some((s) => /perfect/i.test(s.title)) && GRAMMAR_DRILL.skills.some((s) => /prefix/i.test(s.title)), 'the two skills the summer report recommended are in it');

  const { MORNING_QUESTIONS } = await import(moduleUrl('src/academies/lamar/data/mentor/morningQuestions.js'));
  const qs = MORNING_QUESTIONS.items;
  ok(new Set(qs.map((q) => q.id)).size === qs.length, `every question id is unique (${qs.length})`);
  ok(qs.every((q) => q.choices.length === 4 && q.answer >= 0 && q.answer < 4 && q.why), 'every question has 4 choices, a real answer and a reason');
  ok(qs.every((q) => new Set(q.choices).size === 4), 'no question repeats a choice');
  ok(qs.filter((q) => q.topic === 'Economics').length >= 20 && qs.filter((q) => q.topic === 'Geography').length >= 20, 'half map, half money');
  ok(Q.questionForDate(MORNING_QUESTIONS, '2026-12-29')?.id === qs[0].id, 'the first Tuesday gets the first question');
  ok(Q.questionForDate(MORNING_QUESTIONS, '2026-12-31')?.id === qs[1].id, 'Thursday gets the next one');
  ok(Q.questionForDate(MORNING_QUESTIONS, '2027-01-05')?.id === qs[2].id, 'and the next Tuesday the one after');
  ok(Q.questionForDate(MORNING_QUESTIONS, '2027-01-04') === null && Q.questionForDate(MORNING_QUESTIONS, '2027-01-06') === null, 'no question on other days');
  ok(Q.questionForDate(MORNING_QUESTIONS, '2026-12-22') === null, 'nothing before the start date');
  ok(Boolean(Q.questionForDate(MORNING_QUESTIONS, '2027-12-28')), 'the list starts over instead of running out');
  ok(Q.questionAnswer(qs[0], qs[0].answer).correct === true && Q.questionAnswer(qs[0], (qs[0].answer + 1) % 4).correct === false, 'his pick is marked right or wrong');
}

// ---- wiring ---------------------------------------------------------------
const db = read('src/db/db.js');
ok(/db\.version\(39\)\.stores\(\{[\s\S]*?grammarLog: '\+\+id, date, kind'[\s\S]*?\}\);/.test(db), 'the sittings have their own table');
ok(/\n  grammarLog: true,/.test(db), '...and it travels between the two computers');
const store = read('src/store/useAppStore.js');
ok(/grammarLog: dbGrammarLog/.test(store), 'his file carries the sittings');
ok(/collectNew\(\s*state\.grammarLog/.test(store) && /db\.grammarLog\.bulkAdd\(newGrammarRows/.test(store), 'her import adds them without duplicates');
ok(/quickQuestion: local\?\.quickQuestion \|\| incoming\.quickQuestion/.test(store), 'the morning answer survives the merge');
const dash = read('src/components/Dashboard/MissionControlDashboard.jsx');
ok(/onAction=\{\(\) => onOpenView\('grammar'\)\}/.test(dash), 'the Today row opens the drill');
ok(/KHAN_ROW_TIPS\[subject\]/.test(dash), 'a subject row can carry the school\'s one-line tip');
const mm = read('src/components/Morning/MorningMeeting.jsx');
ok(/quickQuestion: questionAnswer\(todaysQuickQuestion, quickPick\)/.test(mm), 'the meeting saves his answer');
const screen = read('src/academies/lamar/screens/Grammar/GrammarHome.jsx');
ok(/onPaste=\{refusePaste\}/.test(screen), 'pasting is turned off in the drill');

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) { console.log('\n' + failures.length + ' CHECK(S) FAILED'); process.exit(1); }
console.log('\nALL CHECKS PASSED');
