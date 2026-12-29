/**
 * EVERY PROJECT NAMES THE LESSON THAT TEACHES IT, AND WAITS FOR IT. (Dec 29, 2026.)
 *
 * Run: ACADEMY=lamar node scripts/verify-projects-lesson-based.mjs
 */
import fs from 'node:fs';
import { academyUnderTest } from './lib/academy-under-test.mjs';

let passed = 0;
const failures = [];
const ok = (cond, label, detail = '') => {
  if (cond) { passed += 1; console.log('PASS  ' + label); }
  else { failures.push(label); console.log('FAIL  ' + label + (detail ? `  ${detail}` : '')); }
};
const read = (f) => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');

if (academyUnderTest !== 'lamar') {
  console.log('SKIP  only a school that turns LESSONS_FIRST on is measured');
} else {
  const { installAcademyContent, academyContent } = await import('../src/content/academyContent.js');
  installAcademyContent(await import('../src/academies/lamar/content.js'), 'lamar');
  const C = academyContent();
  const { makeLessonGate, fridayAfter } = await import('../src/lib/lessonFirst.js');
  const { projectPools } = await import('../src/content/slots/projects.js');
  const { KHAN_SEED_BATCHES } = await import('../src/academies/lamar/data/khanSeed/khanSeedBatches.js').then((m) => ({ KHAN_SEED_BATCHES: m }));
  const sci = await import('../src/academies/lamar/data/khan/scienceSequence.js');

  const ORDER = ['Q1', 'Q2', 'Q3', 'Q4', 'Summer'];
  const rank = (q) => ORDER.indexOf(String(q || '').split(' ')[0]);
  const units = new Map();
  const collect = (node, label) => {
    if (Array.isArray(node)) return node.forEach((n) => collect(n, label));
    if (!node || typeof node !== 'object') return;
    if (node.skillTitle) units.set(node.skillTitle, Math.min(rank(node.batchLabel || label), units.get(node.skillTitle) ?? 9));
    for (const [k, v] of Object.entries(node)) if (v && typeof v === 'object') collect(v, rank(k) >= 0 ? k : node.batchLabel || node.label || label);
  };
  for (const v of Object.values(KHAN_SEED_BATCHES)) collect(v, null);
  collect(sci.SCIENCE_KHAN_SEQUENCE, null);
  const lessons = new Map(C.lessons.allLessons.map((l) => [l.id, l]));

  console.log('\n--- every project is linked ---');
  // Reading a book, and choosing his best journal entry, are not projects.
  const NOT_PROJECTS = new Set(['Reading Assignment', 'Writing Portfolio Entry']);
  const allSlots = Object.values(C.academicCenter.quarterlyAcademicPlaceholders)
    .flatMap((qs) => Object.entries(qs).flatMap(([quarter, rows]) => rows.map((r) => ({ ...r, quarter }))));
  const slots = allSlots.filter((r) => !NOT_PROJECTS.has(r.type));
  const hasBook = (title) => Boolean(title) && allSlots.some((r) => r.type === 'Reading Assignment' && r.title.startsWith(title));
  // Garden builds are taught by the garden's own dated briefs.
  const briefs = new Set((C.electives.gardenBriefs || []).map((b) => b.id));
  const hands = projectPools(C).flatMap((p) => p.items);
  const isLinked = (lesson, unit) => (lesson ? lessons.has(lesson) : units.has(unit));
  ok(slots.length >= 20 && hands.length >= 30, `there is something to measure (${slots.length} assignments, ${hands.length} hands-on)`);
  const loose = [
    ...slots.filter((r) => !isLinked(r.needsLesson, r.needsUnit) && !hasBook(r.needsBook)).map((r) => r.slotId),
    ...hands.filter((p) => !isLinked(p.relatedLessonId, p.relatedUnit) && !briefs.has(p.relatedBriefId)).map((p) => p.id)
  ];
  ok(loose.length === 0, 'each names a lesson, unit, assigned book or garden brief that exists', loose.join(', '));
  const early = slots.filter((r) => r.needsUnit && units.get(r.needsUnit) > rank(r.quarter)).map((r) => `${r.slotId} needs ${r.needsUnit}`);
  ok(early.length === 0, 'none is planned for a quarter before its unit', early.join('; '));
  ok(!slots.some((r) => /bottle rocket/i.test(r.title)), 'the second rocket launch is gone');

  console.log('\n--- the hold ---');
  const lesson = 'ss7-geography-of-southwest-asia-2';
  const slotId = 'asg::socialStudies::Q3::2';
  const row = { id: 1, slotId, title: 'Map portfolio', dueDate: '2027-02-19', status: 'not-started' };
  const item = { source: 'academic', recordId: 1, dueDate: '2027-02-19', done: false };
  const gate = (extra = {}, r = row) => makeLessonGate({ academicAssignments: [r], ...extra });
  const cleared = (lastCompletedDate) => ({ lessonProgress: { [lesson]: { mastered: true, attempts: 1, bestAccuracy: 1, lastCompletedDate } } });
  ok(gate().list([row]).length === 0 && gate().list([item]).length === 0, 'it is off the list, by record and by calendar row');
  ok(gate().waitingOn(item) === lessons.get(lesson).title, 'the parent is told which lesson');
  ok(gate(cleared('2027-01-20')).list([item])[0]?.dueDate === '2027-02-19', 'lesson done in time: listed on its own date');
  const late = gate(cleared('2027-03-03')).list([item])[0];
  ok(late?.dueDate === fridayAfter('2027-03-03') && late.dueDate === '2027-03-12', 'lesson done late: due the first Friday a week on', late?.dueDate);
  const failed = gate({ lessonProgress: { [lesson]: { mastered: false, attempts: 1, bestAccuracy: 0.5 } } });
  ok(failed.list([item]).length === 0, 'a lesson tried and not passed does not open it');
  ok(gate({ lessonProgress: { [lesson]: { mastered: false, attempts: 2, bestAccuracy: 0.8 } } }).list([item]).length === 1, 'a lesson he moved on from does');
  ok(gate({}, { ...row, draftText: 'words' }).list([item]).length === 1, 'started work is never hidden');
  ok(gate({}, { ...row, milestones: [{ id: 'plan', completedAt: '2026-11-04' }] }).list([item]).length === 0, 'a ticked step with nothing turned in still waits');
  ok(gate().list([{ ...item, done: true }, { ...row, status: 'completed' }]).length === 2, 'finished work is never hidden');
  const journal = { promptId: 'sci7-homemade-compass', dueDate: '2027-01-05', done: false };
  const unit = (completed, completedAt) => [{ skillTitle: 'Non-Contact Interactions', completed, completedAt }];
  ok(gate({ units: unit(false) }).list([journal]).length === 0, 'an experiment waits for its unit');
  ok(gate({ units: unit(true, '2027-02-10T15:00:00.000Z') }).list([journal])[0]?.dueDate === '2027-02-19', 'and opens with a fair date when the unit is done');
  ok(gate({ units: [] }).list([journal]).length === 1, 'a unit that is not in his year holds nothing');
  ok(!gate({ units: unit(false) }).ready(journal.promptId)
    && gate({ units: unit(false), writingEntries: [{ promptId: journal.promptId }] }).ready(journal.promptId), 'the Journal keeps one he has already written up');
  ok(gate().list([{ source: 'planner', dueDate: '2027-01-05' }, { promptId: 'w7-essay', dueDate: '2027-01-05' }]).length === 2, 'ordinary writing and planner rows are untouched');

  console.log('\n--- the screens ask ---');
  for (const f of ['Academic/AcademicAssignmentsView', 'Dashboard/AcademicCenterCard', 'Dashboard/MissionControlDashboard', 'Dashboard/MissionControlBoard',
    'Dashboard/ParentDashboard', 'Mentor/NovaDashboardGreeting', 'Morning/MorningMeeting', 'Scheduler/NovaScheduleGuide'])
    ok(/gate\.list\(/.test(read(`src/components/${f}.jsx`)), `${f} leaves waiting projects out`);
  for (const f of ['DailyView', 'WeeklyView', 'MonthlyView'])
    ok(/buildPlannerItemsByDate\(\{[^}]*\}, gate\)/.test(read(`src/components/Scheduler/${f}.jsx`)), `Scheduler/${f} does too`);
  ok(/gate\.ready\(row\.item\.id\)/.test(read('src/components/Writing/WritingJournal.jsx')), 'and so does the Writing Journal');
  ok(/waitingOn\(i\)/.test(read('src/components/Dashboard/ParentDashboard.jsx')), 'the parent sees what is waiting, and for which lesson');
}

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) { console.log(`\n${failures.length} CHECK(S) FAILED`); process.exitCode = 1; } else console.log('\nALL CHECKS PASSED');
