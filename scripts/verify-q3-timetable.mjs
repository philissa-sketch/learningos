#!/usr/bin/env node
/**
 * verify-q3-timetable — the Quarter 3 day (Dec 28, 2026; from Jan 4, 2027).
 *
 * The parent: "This is too much work for him." "He is starting a new quarter.
 * I don't want him to be overwhelmed. I want him to learn." Checks that:
 *   1. the saved timetable is re-cut on Jan 4 and not before, once, and only
 *      when it is still the layout the Dec 20 step left;
 *   2. no two school-day blocks overlap on any weekday;
 *   3. a row whose block does not run today is dropped from Today;
 *   4. the word week asks only for the days its block runs;
 *   5. back Khan units stay in their own row first (math, grammar) or go one
 *      at a time to the catch-up slot.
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

// --- generic: the sorter, the word week and the catch-up helpers ----------
{
  const order = read('src/components/Dashboard/TimetableOrder.jsx');
  ok(/b\.days\.includes\(weekday\)/.test(order) && /\.filter\(\(node\) => !offToday\.has\(node\.props\?\.blockId\)\)/.test(order),
    'Today drops a row whose block has days that leave out today');
  ok(/Number\.isInteger\(weekday\)/.test(order), '...only when it is told the weekday');

  const { getTodaysWordTask } = await import(moduleUrl('src/lib/weeklyWords.js'));
  const fri = new Date('2027-01-08T12:00:00');
  const state = { completedDayTasks: ['mon'], quizTakenThisWeek: false };
  ok(getTodaysWordTask(state, fri, 'spelling').isCatchUp === true, 'without active days Friday still owes Tue-Thu first (unchanged)');
  const t = getTodaysWordTask(state, fri, 'spelling', ['mon', 'fri']);
  ok(t.dayKey === 'fri' && !t.isCatchUp, 'with Mon and Fri only, Friday serves the test');
  const mon = getTodaysWordTask({ completedDayTasks: [] }, new Date('2027-01-04T12:00:00'), 'spelling', ['mon', 'fri']);
  ok(mon.dayKey === 'mon', 'Monday still serves the list');
  const wed = getTodaysWordTask({ completedDayTasks: ['mon'] }, new Date('2027-01-06T12:00:00'), 'spelling', ['mon', 'tue', 'wed', 'thu', 'fri']);
  ok(wed.dayKey === 'tue' && wed.isCatchUp, 'with practice days back, a missed Tuesday is still owed');
  const dash = read('src/components/Dashboard/MissionControlDashboard.jsx');
  ok(/blockId=\{wordSlot\}/.test(dash) && /BLOCK_FOR_SUBJECT\.wordPractice/.test(dash), 'word rows move to the practice block on Tue-Thu');

  const { catchUpPlanFor } = await import(moduleUrl('src/content/slots/timetable.js'));
  const cu = await import(moduleUrl('src/lib/catchUp.js'));
  const strand = (r) => r.strand;
  const plan = {
    startsOn: '2027-01-04', carryFrom: ['Q2'],
    inOwnBlock: [{ subject: 'math' }, { subject: 'reading', strand: 'language-arts' }],
    slot: [{ subject: 'reading', strand: 'reading', label: 'R' }, { subject: 'science', label: 'S' }],
    then: { lessonSubject: 'technology', label: 'T' }
  };
  const rows = [
    { id: 'm2', subject: 'math', batchLabel: 'Q2', sequenceInQuarter: 2 },
    { id: 'm1', subject: 'math', batchLabel: 'Q2', sequenceInQuarter: 1 },
    { id: 'm3', subject: 'math', batchLabel: 'Q3', sequenceInQuarter: 1 },
    { id: 'g1', subject: 'reading', strand: 'language-arts', batchLabel: 'Q2', sequenceInQuarter: 1 },
    { id: 'r1', subject: 'reading', strand: 'reading', batchLabel: 'Q2', sequenceInQuarter: 1, completed: true },
    { id: 's1', subject: 'science', batchLabel: 'Q2', sequenceInQuarter: 4 }
  ];
  ok(JSON.stringify(cu.ownBlockCarryOver(rows, plan, strand).map((r) => r.id)) === '["m1","m2","g1"]',
    'math and grammar carry their unfinished Q2 units, in order, and nothing from Q3');
  const item = cu.catchUpItem(rows, plan, strand);
  ok(item?.row?.id === 's1' && item.left === 1, 'the catch-up slot skips a finished strand and serves one unit');
  ok(cu.catchUpItem(rows.map((r) => ({ ...r, completed: true })), plan, strand)?.lessonSubject === 'technology',
    'when the list is done it offers an extra lesson');
  ok(cu.catchUpItem(rows, null, strand) === null && cu.ownBlockCarryOver(rows, null, strand).length === 0, 'no plan, no carry-over');
  ok(catchUpPlanFor({ timetable: { CATCH_UP_PLAN: plan } }, new Date('2027-01-03T12:00:00')) === null &&
    catchUpPlanFor({ timetable: { CATCH_UP_PLAN: plan } }, new Date('2027-01-04T12:00:00')) === plan,
    'a plan starts on its own date');

  const sm = await import(moduleUrl('src/lib/scheduledMinutes.js'));
  ok(sm.NON_INSTRUCTIONAL_BLOCKS.has('block-brk'), 'the break is not counted as school minutes');
  ok(sm.BLOCK_FOR_SUBJECT.catchUp === 'block-cu', 'catch-up rows sort into block-cu');
}

if (academyUnderTest === 'lamar') {
  const { migrateSavedSchedule } = await import(moduleUrl('src/store/useAppStore.js'));
  const { defaultSchedule } = await import(moduleUrl('src/academies/lamar/data/schedule/defaultSchedule.js'));
  const RealDate = Date;
  const withToday = (iso, fn) => {
    globalThis.Date = class extends RealDate { constructor(...a) { super(...(a.length ? a : [iso + 'T12:00:00'])); } static now() { return new RealDate(iso + 'T12:00:00').getTime(); } };
    try { return fn(); } finally { globalThis.Date = RealDate; }
  };
  const at = (s, id) => s.find((b) => b.id === id);
  const span = (b) => b && `${b.startTime}-${b.endTime}`;
  const shipped = () => defaultSchedule.map((b) => ({ ...b }));

  const dec = withToday('2027-01-03', () => migrateSavedSchedule(shipped()));
  ok(!at(dec, 'block-cu') && span(at(dec, 'block-2')) === '09:00-09:30', 'Jan 3: the Dec 20 day is unchanged');
  const jan = withToday('2027-01-04', () => migrateSavedSchedule(dec));
  ok(span(at(jan, 'block-2')) === '08:45-09:30', 'Jan 4: math is 45 minutes, right after Morning Meeting');
  ok(span(at(jan, 'block-7')) === '09:30-10:00', '...grammar follows it, every day');
  ok(span(at(jan, 'block-brk')) === '10:00-10:15', '...then a break');
  // Jan 2, 2027: the approved semester plan runs Aerospace daily and moves
  // Technology into the old catch-up slot, in the same pass (see
  // verify-semester-plan.mjs).
  ok(!Array.isArray(at(jan, 'block-9').days) && span(at(jan, 'block-9b')) === '13:30-14:00' &&
    JSON.stringify(at(jan, 'block-9b').days) === '[1,2,3,4]',
    'Aerospace every day, Technology Mon-Thu at 1:30');
  ok(JSON.stringify(at(jan, 'block-5').days) === '[1,3,5]' && JSON.stringify(at(jan, 'block-5c').days) === '[2,4]',
    'Science Mon/Wed/Fri, Social Studies Tue/Thu');
  ok(JSON.stringify(at(jan, 'block-cu').days) === '[]', 'the catch-up slot is off (its time is Technology)');
  ok(JSON.stringify(at(jan, 'block-7a').days) === '[]', 'the daily writing drill is off');
  ok(span(at(jan, 'block-7d')) === '12:00-12:20' && span(at(jan, 'block-7w')) === '12:20-12:30' &&
    JSON.stringify(at(jan, 'block-7w').days) === '[2,3,4]', 'word practice Tue-Thu after a 20-minute Journal (parent, Dec 29)');
  ok(JSON.stringify(at(jan, 'block-7b').days) === '[1,5]', '...and the lists and tests stay Mon and Fri');
  ok(span(at(jan, 'block-10')) === span(at(dec, 'block-10')) && JSON.stringify(at(jan, 'block-9c')) === JSON.stringify(at(dec, 'block-9c')),
    'guitar and robotics are untouched');
  ok(withToday('2027-01-05', () => migrateSavedSchedule(jan)) === jan, 'running it again changes nothing');
  const hers = dec.map((b) => (b.id === 'block-3' ? { ...b, endTime: '09:50' } : b));
  ok(withToday('2027-01-04', () => migrateSavedSchedule(hers)) === hers, 'a day she changed herself is left alone');

  const toMin = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
  for (const d of [1, 2, 3, 4, 5]) {
    const day = jan.filter((b) => !b.pause && (!Array.isArray(b.days) || b.days.includes(d)) && b.startTime < '15:00')
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
    const clash = day.find((b, i) => i > 0 && toMin(b.startTime) < toMin(day[i - 1].endTime));
    ok(!clash, `weekday ${d}: no two blocks overlap`, clash ? clash.id : '');
    const instruction = day.filter((b) => b.id !== 'block-6' && b.id !== 'block-brk')
      .reduce((n, b) => n + toMin(b.endTime) - toMin(b.startTime), 0);
    ok(instruction <= 300, `weekday ${d}: ${instruction} minutes of school, no more than five hours`);
  }

  const plan = content.timetable?.CATCH_UP_PLAN;
  ok(plan?.startsOn === '2027-01-04' && plan.inOwnBlock.some((e) => e.subject === 'math'), 'the school plan starts Jan 4 and keeps math in its own row');
}

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) { console.log(`\n${failures.length} CHECK(S) FAILED`); process.exit(1); }
console.log('\nALL CHECKS PASSED');
