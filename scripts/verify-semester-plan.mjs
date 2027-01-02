#!/usr/bin/env node
/**
 * verify-semester-plan — the approved second-semester plan, part 1 (Jan 2, 2027).
 *
 * Checks that:
 *   1. from Jan 4 the saved day runs Aerospace every day and Technology
 *      Mon-Thu in the old catch-up slot, the after-school outdoor blocks stop,
 *      and Friday 1:30 is test and review; only when the layout is exact;
 *   2. the school plan carries only math, reading and science in their own
 *      blocks, takes grammar and social studies Khan rows off the day, and
 *      has no catch-up slot;
 *   3. a unit is finished only at the pass mark, with a retake date under it,
 *      and a retake score can come in through the Khan import.
 */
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
function ok(cond, label, why = '') {
  if (cond) { passed += 1; console.log('PASS  ' + label); }
  else { failures.push(label); console.log('FAIL  ' + label + (why ? '  ' + why : '')); }
}

const { installAcademyContent } = await import(moduleUrl('src/content/academyContent.js'));
const content = await import(moduleUrl(`src/academies/${academyUnderTest}/content.js`));
installAcademyContent(content, academyUnderTest);

// --- generic: mastery, skip and import helpers -----------------------------
{
  const m = await import(moduleUrl('src/lib/unitMastery.js'));
  const plan = { mastery: { passPercent: 80, retakeAfterDays: 2 } };
  const fri = new Date('2027-01-08T12:00:00');
  ok(m.addSchoolDays(fri, 2) === '2027-01-12', 'two school days after a Friday is Tuesday');
  ok(m.unitTestResult({ percent: 80, row: {}, plan, today: fri }).passed === true, '80% passes');
  const low = m.unitTestResult({ percent: 70, row: {}, plan, today: fri });
  ok(low.passed === false && low.retakeOn === '2027-01-12', '70% stays open with a retake date');
  ok(m.unitTestResult({ percent: 40, row: { isCourseChallenge: true }, plan, today: fri }).passed === true, 'a course challenge is never held');
  ok(m.unitTestResult({ percent: 40, row: {}, plan: null, today: fri }).passed === true, 'no plan, no hold (earlier scores unchanged)');
  const row = { completed: false, retakeOn: '2027-01-12', gradePercent: 70 };
  ok(m.awaitingRetake(row) && /retake on 2027-01-12/.test(m.retakeNote(row, fri)), 'the row says when to retake');
  ok(/today/.test(m.retakeNote(row, new Date('2027-01-12T09:00:00'))), '...and says today on the day');
  ok(m.retakeNote({ completed: true, retakeOn: null }) === '', 'a passed unit has no retake line');

  const cu = await import(moduleUrl('src/lib/catchUp.js'));
  const strand = (r) => r.strand;
  const skipPlan = { skipOnToday: [{ subject: 'reading', strand: 'language-arts' }, { subject: 'socialStudies' }] };
  ok(cu.skippedToday({ subject: 'reading', strand: 'language-arts' }, skipPlan, strand) &&
    cu.skippedToday({ subject: 'socialStudies' }, skipPlan, strand) &&
    !cu.skippedToday({ subject: 'reading', strand: 'reading' }, skipPlan, strand) &&
    !cu.skippedToday({ subject: 'math' }, null, strand), 'skipOnToday takes only the named courses off the day');
  ok(cu.catchUpItem([{ id: 'x', subject: 'science', batchLabel: 'Q2' }], { carryFrom: ['Q2'], slot: [], then: null }, strand) === null,
    'with no slot and nothing after it, there is no catch-up row');

  const { planKhanImport } = await import(moduleUrl('src/lib/khanImport.js'));
  const units = [
    { id: 'u1', skillTitle: 'Unit One', gradePercent: 70, grade: 'C-', completed: false, retakeOn: '2027-01-12' },
    { id: 'u2', skillTitle: 'Unit Two', gradePercent: 70, grade: 'C-', completed: true }
  ];
  const cols = { title: 'Assignment Name', score: 'Score' };
  const records = [
    { 'Assignment Name': 'Unit One unit test', Score: '90%' },
    { 'Assignment Name': 'Unit Two unit test', Score: '90%' }
  ];
  const p = planKhanImport({ records, cols, units });
  ok(p.fill.some((f) => f.unit.id === 'u1' && f.retake) && p.different.some((f) => f.unit.id === 'u2'),
    'a retake score fills a unit waiting for it; a finished unit is still left alone');

  const store = read('src/store/useAppStore.js');
  ok(/const award = result\.passed \? get\(\)\._unitXpChanges\(existing\) : null;/.test(store) &&
    /completed: result\.passed,/.test(store), 'the store finishes a unit (and pays its XP) only when it is passed');
  ok(/if \(!now \|\| \(graded && !awaitingRetake\(now\)\)\)/.test(store), 'the import writes a retake over an open unit only');
  ok(/retakeOn: completed \? null : \(row\.retakeOn \?\? null\)/.test(store), 'the retake date travels between computers with the grade');
  const dash = read('src/components/Dashboard/MissionControlDashboard.jsx');
  ok(/if \(skippedToday\(a, catchUpPlan, khanReadingStrand\)\) continue;/.test(dash) && /retakeNote\(next\)/.test(dash),
    'Today skips dropped courses and shows the retake line');
}

if (academyUnderTest === 'lamar') {
  const plan = content.timetable?.CATCH_UP_PLAN;
  ok(plan && JSON.stringify(plan.inOwnBlock.map((e) => e.subject + (e.strand ? ':' + e.strand : ''))) === '["math","reading:reading","science"]',
    'only math, reading and science carry back units, each in its own block');
  ok(Array.isArray(plan.slot) && plan.slot.length === 0 && !plan.then, 'no catch-up slot');
  ok(plan.skipOnToday.some((e) => e.strand === 'language-arts') && plan.skipOnToday.some((e) => e.subject === 'socialStudies'),
    'Khan grammar and social studies are off his day');
  ok(plan.mastery?.passPercent === 80 && plan.mastery?.retakeAfterDays === 2, 'pass mark 80%, retake after 2 school days');

  const { migrateSavedSchedule } = await import(moduleUrl('src/store/useAppStore.js'));
  const { defaultSchedule } = await import(moduleUrl('src/academies/lamar/data/schedule/defaultSchedule.js'));
  const RealDate = Date;
  const withToday = (iso, fn) => {
    globalThis.Date = class extends RealDate { constructor(...a) { super(...(a.length ? a : [iso + 'T12:00:00'])); } static now() { return new RealDate(iso + 'T12:00:00').getTime(); } };
    try { return fn(); } finally { globalThis.Date = RealDate; }
  };
  const at = (s, id) => s.find((b) => b.id === id);
  const span = (b) => b && `${b.startTime}-${b.endTime}`;
  const dec = withToday('2027-01-03', () => migrateSavedSchedule(defaultSchedule.map((b) => ({ ...b }))));
  ok(!Array.isArray(at(dec, 'block-9').days) || JSON.stringify(at(dec, 'block-9').days) !== '[1,3,5]', 'Jan 3: nothing re-cut yet');
  const jan = withToday('2027-01-04', () => migrateSavedSchedule(dec));
  ok(span(at(jan, 'block-9')) === '10:45-11:15' && !Array.isArray(at(jan, 'block-9').days), 'Jan 4: Aerospace 10:45 every day');
  ok(span(at(jan, 'block-9b')) === '13:30-14:00' && JSON.stringify(at(jan, 'block-9b').days) === '[1,2,3,4]', 'Technology 1:30 Mon-Thu');
  ok(JSON.stringify(at(jan, 'block-cu').days) === '[]', 'the catch-up slot is hidden, not deleted');
  ok(/^Friday test & review/.test(at(jan, 'block-1r').label) && JSON.stringify(at(jan, 'block-1r').days) === '[5]', 'Friday 1:30 is test and review');
  ok(JSON.stringify(at(jan, 'block-11').days) === '[]' && JSON.stringify(at(jan, 'block-11b').days) === '[]' && !at(jan, 'block-11b').pause,
    'the after-school outdoor blocks stop and do not come back in March');
  const mar = withToday('2027-03-02', () => migrateSavedSchedule(jan));
  ok(mar === jan, 'March: nothing comes back and nothing changes');
  const hers = jan.map((b) => b);
  const q3 = withToday('2027-01-04', () => migrateSavedSchedule(dec.map((b) => (b.id === 'block-3' ? { ...b, endTime: '09:50' } : b))));
  ok(!at(q3, 'block-cu'), 'a day she changed herself is left alone');
  ok(withToday('2027-01-05', () => migrateSavedSchedule(hers)) === hers, 'running it again changes nothing');

  const toMin = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
  for (const d of [1, 2, 3, 4, 5]) {
    const day = jan.filter((b) => !b.pause && (!Array.isArray(b.days) || b.days.includes(d)) && b.startTime < '15:00')
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
    const clash = day.find((b, i) => i > 0 && toMin(b.startTime) < toMin(day[i - 1].endTime));
    ok(!clash, `weekday ${d}: no two blocks overlap`, clash ? clash.id : '');
    ok(day.some((b) => b.id === 'block-9'), `weekday ${d}: Aerospace runs`);
  }
}

// --- the semester grade (Jan 2, 2027) --------------------------------------
{
  const g = await import(moduleUrl('src/lib/semesterGrade.js'));
  const W = { tests: 50, quizzes: 20, written: 20, practice: 10 };
  const all = g.weightedByCategory([
    { category: 'tests', value: 0.8 }, { category: 'quizzes', value: 0.9 },
    { category: 'written', value: 0.7 }, { category: 'practice', value: 1 }
  ], W);
  ok(Math.abs(all.average - (0.8 * 50 + 0.9 * 20 + 0.7 * 20 + 1 * 10) / 100) < 1e-9, 'the four categories blend 50/20/20/10');
  const some = g.weightedByCategory([{ category: 'tests', value: 0.8 }, { category: 'practice', value: 0.5 }], W);
  ok(Math.abs(some.average - (0.8 * 50 + 0.5 * 10) / 60) < 1e-9, 'an empty category is left out, not counted as zero');
  ok(g.weightedByCategory([], W).average === null, 'no work yet, no grade');
  ok(g.inSemester('2027-01-04T10:00:00Z', '2027-01-04') && !g.inSemester('2026-12-21', '2027-01-04'), 'only work from the start date counts');
  const store = read('src/store/useAppStore.js');
  ok(/semester,\n\s*assessedCount: allScores\.length/.test(store), 'each subject row carries its semester grade');
  ok(/isQuarterlyExam \? 'tests' : 'practice'/.test(store) && /category: 'quizzes'/.test(store) && /category: 'written'/.test(store),
    'exams and Khan units are tests, word tests are quizzes, lessons are practice, writing and projects are written');
  ok(/row\.semester &&/.test(read('src/components/Dashboard/StudentGradesCard.jsx')) && /row\.semester &&/.test(read('src/components/Dashboard/ParentDashboard.jsx')),
    'both grade cards show it');
  if (academyUnderTest === 'lamar') {
    const gr = content.timetable?.CATCH_UP_PLAN?.grading;
    ok(gr?.from === '2027-01-04' && JSON.stringify(gr.weights) === JSON.stringify(W), 'the school grades semester 2 at 50/20/20/10 from Jan 4');
  }
}

// --- part 2: Friday review, lesson steps, word parts (Jan 2, 2027) ----------
{
  const w = await import(moduleUrl('src/lib/wordPart.js'));
  const cfg = { startsOn: '2027-01-04', parts: [{ part: 'aero', meaning: 'air', examples: 'aerospace' }, { part: 'astro', meaning: 'star' }] };
  ok(w.wordPartForDate(cfg, new Date('2027-01-03T12:00:00')) === null, 'no word part before the start');
  ok(w.wordPartForDate(cfg, new Date('2027-01-08T12:00:00')).part === 'aero' && w.wordPartForDate(cfg, new Date('2027-01-11T12:00:00')).part === 'astro',
    'a new word part each Monday');
  ok(w.wordPartForDate(cfg, new Date('2027-01-18T12:00:00')).part === 'aero', 'the list repeats when it runs out');
  ok(w.wordPartLine(cfg.parts[0]) === 'Word part: aero = air (aerospace)', 'the row line names the part, meaning and examples');
  const dash = read('src/components/Dashboard/MissionControlDashboard.jsx');
  ok(/fridayPlan && isFriday && blockRunsToday\(BLOCK_FOR_SUBJECT\.review\)/.test(dash) && /key="friday-math-review"/.test(dash) && /key="friday-engineer"/.test(dash),
    'Friday review rows appear only on Fridays, in the review block');
  ok(/steps=\{catchUpPlan \? KHAN_LESSON_STEPS\[strand \|\| subject\] : undefined\}/.test(dash), 'Khan rows carry the lesson steps from the plan start');
  ok(/skill === 'spelling' && weeksWordPart/.test(dash), 'the spelling row shows the week\'s word part');
  ok(/steps,\n\s*onAction/.test(read('src/components/Dashboard/TodayRow.jsx')) && /Lesson steps/.test(read('src/components/Dashboard/TodayRow.jsx')),
    'a row folds its steps away until opened');
  ok(/daily-practice-\$\{subject\}-/.test(read('src/store/useAppStore.js')), 'a Friday mixed review counts as that subject\'s Friday quiz');
  if (academyUnderTest === 'lamar') {
    const plan = content.timetable?.CATCH_UP_PLAN;
    const prompt = (content.writing?.writingPrompts || []).find((p) => p.id === plan?.friday?.promptId);
    ok(plan?.friday?.mathQuestions === 10 && prompt && /engineer/.test(prompt.title), 'the school names a 10-problem review and the engineer prompt');
    const steps = content.khanSequences?.KHAN_LESSON_STEPS || {};
    ok(['math', 'reading', 'science'].every((k) => Array.isArray(steps[k]) && steps[k].length === 4 && /self-check/.test(steps[k][3])),
      'math, reading and science each have four lesson steps ending in a self-check');
    ok(/predict/.test(steps.reading[0]) && /summary/.test(steps.reading[2]), 'reading steps are predict, question, summary');
    const wp = content.writing?.WORD_PARTS;
    ok(wp?.startsOn === '2027-01-04' && wp.parts.length >= 18 && wp.parts[0].part === 'aero', 'a semester of aerospace word parts, starting with aero');
  }
}

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) { console.log(`\n${failures.length} CHECK(S) FAILED`); process.exit(1); }
console.log('\nALL CHECKS PASSED');
