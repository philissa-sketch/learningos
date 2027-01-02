// ---------------------------------------------------------------------------
// SCHEDULED WORK CARRIES A DATE, AND THE GARDEN IS ON THE PLANNER.
// Run: node scripts/verify-planner-feeds.mjs
//
// ---- WHERE THIS CAME FROM (Aug 14, 2026) ----
//
// Three requests in one message, which turned out to be one fault:
//
//   "Add the garden to his planner."
//   "for projects that has a due date, add the time needed that leads to the
//    due date to start any pre-requisites."
//   "there are writing journals with projects that I do not see the due dates
//    for. If they aren't assigned, please assign them."
//
// **Forty-six pieces of real work carried no date.** Thirty were scheduled by
// SCHOOL WEEK NUMBER only — every writing prompt, three aerospace builds,
// thirteen science experiments — which made them invisible to every calendar in
// the app. The planner's own source file had named this in a comment and it had
// never been acted on. Sixteen more were in the app and scheduled nowhere at
// all: four Tinkercad projects, six robotics projects, six garden projects.
//
// The garden was the worst case, because it looked finished. It has 42 dated
// Fridays, five builds each with an opening and a closing brief, and three
// planting windows the app itself calls "the one deadline in this whole app
// that does not move." Three separate components import gardenProjects and
// search it by id — and not one of those searches could ever match, because no
// gd7-* id has ever appeared in weeklyWritingSchedule.
//
// And every due date in the app was a deadline with no run-up. A book report
// due Oct 9 needs the book read by Sep 18; that fact existed only inside a
// milestone list you had to open the assignment to see.
//
// THE SHAPE OF ALL THREE: the data was already there and complete. Nothing read
// it as a date.
// ---------------------------------------------------------------------------
import './lib/academy-under-test.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
/**
 * A repo-relative path as a module URL.
 *
 * `await import(REPO + '/src/…')` worked everywhere it was ever run and could
 * never work on Windows: REPO is `C:\Users\…` there, so the string handed to
 * import() begins `C:` and Node rejects it as an unknown URL scheme —
 * ERR_UNSUPPORTED_ESM_URL_SCHEME, protocol 'c:'. pathToFileURL is the Node API
 * for exactly this; do not hand-build a file:// string, because a drive letter,
 * a space in a folder name and a backslash each break a different naive version.
 */
const moduleUrl = (rel) => pathToFileURL(path.join(REPO, rel)).href;

const pf = await import(moduleUrl('src/lib/plannerFeeds.js'));
const pc = await import(moduleUrl('src/lib/plannerCalendar.js'));
const ms = await import(moduleUrl('src/academies/lamar/data/academicSuccessCenter/assignmentMilestones.js'));
const { weeklyWritingSchedule } = await import(moduleUrl('src/academies/lamar/data/writing/weeklySchedule.js'));
const { gardenCalendar } = await import(moduleUrl('src/academies/lamar/data/gardening/gardenCalendar.js'));
// These moved to src/content/slots/timetable.js on Sept 22, 2026. Asked of the
// school's timetable slot as content.js exports it, the way the app asks.
const __slotTT = await import(moduleUrl('src/content/slots/timetable.js'));
const { timetable: __schoolTT } = await import(moduleUrl('src/academies/lamar/content.js'));
const __TT = { timetable: __schoolTT };
const isHoliday = (...a) => __slotTT.isHoliday(__TT, ...a);
const { roboticsProjects } = await import(moduleUrl('src/academies/lamar/data/robotics/roboticsProjects.js'));
const { technologyProjects } = await import(moduleUrl('src/academies/lamar/data/technology/technologyProjects.js'));
const { roboticsLessons7 } = await import(moduleUrl('src/academies/lamar/data/lessons/robotics7.js'));
const { technologyLessons7 } = await import(moduleUrl('src/academies/lamar/data/lessons/technology7.js'));
const { gardenBuildTrack } = await import(moduleUrl('src/academies/lamar/data/gardening/gardenBuildTrack.js'));
// The no-new-deadlines ranges. A DIFFERENT list from the holidays above, answering a
// different question: school is open, but nothing new falls due. Section 1 needs both.
const { EXCLUDED_RANGES: NO_DEADLINE_RANGES } = await import(moduleUrl('src/academies/lamar/data/academicSuccessCenter/assignmentRecommendations.js'));

let passed = 0;
const failures = [];
function ok(label, cond, detail = '') {
  if (cond) { passed += 1; console.log('PASS  ' + label); }
  else { failures.push(label); console.log('FAIL  ' + label + (detail ? `  ${detail}` : '')); }
}
const read = (rel) => fs.readFileSync(path.join(REPO, rel), 'utf8');

/**
 * The file with every comment removed.
 *
 * Six times now a check in this project has been satisfied by the comment
 * explaining the fix rather than by the fix. A presence check whose subject is
 * also named in prose — "Start by", "finish by" — has to be asserted against
 * the code, or it passes on the day the code is deleted and the comment stays.
 */
const codeOnly = (rel) =>
  read(rel)
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
    .replace(/^\s*\/\/.*$/gm, '');

console.log('\n--- 1. week-numbered work now has a real date ---');
{
  ok('week 1 falls on Friday Aug 7 2026', pf.fridayOfSchoolWeek(1) === '2026-08-07',
    pf.fridayOfSchoolWeek(1));
  ok('...and every derived date IS a Friday, when the Friday is a school day',
    [1, 3, 9, 20, 36, 42].every((w) => new Date(pf.fridayOfSchoolWeek(w) + 'T12:00:00').getDay() === 5),
    "parent's decision: a week-numbered item is due the Friday of that week");

  /**
   * ---- THE TWO FRIDAYS THAT WERE NOT SCHOOL DAYS (Aug 16, 2026) ----
   *
   * Found while dating the Tinkercad and robotics projects. Two of the
   * forty-two week-Fridays fall on days the app's own holiday list already
   * calls closed, and the planner was dating real work to both:
   *
   *     week 21 -> Fri Dec 25 2026    week 22 -> Fri Jan 1 2027
   *
   * A science experiment and a writing piece were due on Christmas Day. The
   * app knew it was closed. Nothing asked.
   *
   * ---- AND THE FOUR WEEKS THAT WERE CLOSED TO DEADLINES (Sept 15, 2026) ----
   *
   * The walk-back cleared the closed DAYS and still left four deadlines inside
   * the no-new-work RANGES, which are a different list answering a different
   * question. Weeks 17, 21, 22 and 43 have no day that clears both.
   *
   * These assertions no longer pin the exact dates the old rule produced -- it
   * produced Dec 24 and Dec 31, both inside the winter range. They assert the
   * PROPERTY instead: a deadline is never on a closed day and never inside a
   * range, and the four rehoused weeks land where the parent said they should.
   */
  const insideRange = (d) => NO_DEADLINE_RANGES.some(([a, b]) => d >= a && d <= b);

  ok('a deadline never lands on Christmas Day',
    pf.fridayOfSchoolWeek(21) !== '2026-12-25', pf.fridayOfSchoolWeek(21));
  ok('...nor on New Year\'s Day',
    pf.fridayOfSchoolWeek(22) !== '2027-01-01', pf.fridayOfSchoolWeek(22));
  ok('...nor inside a week closed to new deadlines',
    ![17, 21, 22, 43].some((w) => insideRange(pf.fridayOfSchoolWeek(w))),
    [17, 21, 22, 43].map((w) => w + ':' + pf.fridayOfSchoolWeek(w)).join(' '));
  ok('a week with a free day still uses it, and still walks BACK to reach it',
    pf.fridayOfSchoolWeek(20) === '2026-12-18',
    'a nearer deadline is never a surprise; only a fully closed week may move later');
  ok('a week closed all through moves to the day school comes back',
    pf.fridayOfSchoolWeek(17) === '2026-11-30' &&
      pf.fridayOfSchoolWeek(21) === '2027-01-05' &&
      pf.fridayOfSchoolWeek(22) === '2027-01-05',
    `17:${pf.fridayOfSchoolWeek(17)} 21:${pf.fridayOfSchoolWeek(21)} 22:${pf.fridayOfSchoolWeek(22)}`);
  ok('...and never onto a weekend on the way there',
    [17, 21, 22, 43].every((w) => {
      const day = new Date(pf.fridayOfSchoolWeek(w) + 'T12:00:00').getDay();
      return day >= 1 && day <= 5;
    }));
  ok('the closing-out week has no "comes back", so it goes to the last school day',
    pf.fridayOfSchoolWeek(43) === '2027-05-21',
    'the year ends May 26, inside the range — forward would push a notebook past the end of school');
  ok('NO week is left without a deadline at all',
    Object.keys(weeklyWritingSchedule).every((w) => pf.fridayOfSchoolWeek(Number(w))),
    'returning null drops the work out of the planner entirely, which is worse than a bad date');
  ok('NO scheduled item lands on a school holiday',
    pf.writingScheduleCalendarItems({ writingEntries: [] }).every((i) => !isHoliday(i.dueDate)),
    'the whole planner, not just the two weeks that prompted the fix');
  ok('week 0 and nonsense return null, they do not throw',
    pf.fridayOfSchoolWeek(0) === null && pf.fridayOfSchoolWeek(undefined) === null);

  const items = pf.writingScheduleCalendarItems({ writingEntries: [] });
  const scheduledIds = Object.values(weeklyWritingSchedule).flat();
  ok('every scheduled id resolves to a dated item', items.length === scheduledIds.length,
    `${items.length} dated vs ${scheduledIds.length} scheduled — a gap means an id resolves to nothing`);
  ok('every item carries a due date', items.every((i) => /^\d{4}-\d{2}-\d{2}$/.test(i.dueDate)));
  ok('hands-on builds are labelled differently from journal pieces',
    items.some((i) => i.typeLabel === 'Hands-on project') && items.some((i) => i.typeLabel === 'Writing Journal'));

  /**
   * DONE MEANS DONE THAT WEEK. The weekly pool repeats — "Mission Report" is
   * scheduled seven times — and an ever-check is precisely what made the home
   * screen report five weeks of writing as already finished.
   */
  const repeated = items.filter((i) => i.key.startsWith('writing::w7-mission-report'));
  ok('a repeating prompt gets one dated item per scheduled week', repeated.length > 1,
    `${repeated.length}`);
  const withEntry = pf.writingScheduleCalendarItems({
    writingEntries: [{ promptId: 'w7-mission-report', completedAt: '2026-08-14T15:00:00.000Z' }]
  });
  const doneCount = withEntry.filter((i) => i.key.startsWith('writing::w7-mission-report') && i.done).length;
  ok('...and writing it once marks exactly ONE of them done', doneCount === 1,
    `${doneCount} marked done — an ever-check would mark all of them`);
}

console.log('\n--- 1b. the ten projects that had no date anywhere ---');
{
  /**
   * ---- WHERE THIS CAME FROM (Aug 16, 2026) ----
   *
   * Four Tinkercad projects and six robotics projects were fully written —
   * objectives, materials, step-by-step procedure, a reflection prompt — and
   * carried no quarter, no week, and no date. Nothing in the app could reach
   * them. They had been sitting there since the content shipped.
   *
   * The parent: "Add them to the quarters that they are supposed to be in based
   * on the subject and what is being taught."
   *
   * No judgement call was needed, and that is the finding. Every one of the ten
   * already names the lesson it belongs to in `relatedLessonId`, and every one
   * of those lessons already carries a quarter and a sequenceInQuarter. **The
   * schedule was fully determined by data already in the repo.** What was
   * missing was the one line putting the id in the week.
   *
   * This suite therefore does not hardcode ten weeks — it re-derives the
   * placement from the lessons and fails if a project drifts away from the
   * lesson that teaches it.
   */
  const lessonsById = new Map([...roboticsLessons7, ...technologyLessons7].map((l) => [l.id, l]));
  const QUARTER_WEEKS = { Q1: [1, 13], Q2: [14, 21], Q3: [22, 34], Q4: [35, 42] };
  const items = pf.writingScheduleCalendarItems({ writingEntries: [] });
  const projects = [...roboticsProjects, ...technologyProjects];

  ok('all ten are on the calendar', projects.every((p) => items.some((i) => i.key.includes(p.id))),
    projects.filter((p) => !items.some((i) => i.key.includes(p.id))).map((p) => p.id).join(', ') || 'none missing');

  for (const proj of projects) {
    const item = items.find((i) => i.key.includes(proj.id));
    const lesson = lessonsById.get(proj.relatedLessonId);
    if (!item || !lesson) { ok(`${proj.id} resolves to a lesson and an item`, false); continue; }
    const q = lesson.quarter.split(' ')[0];
    const [from, to] = QUARTER_WEEKS[q] || [];
    ok(`${proj.id} sits in ${q}, the quarter its lesson is taught`,
      item.schoolWeek >= from && item.schoolWeek <= to,
      `week ${item.schoolWeek}, but ${lesson.id} is ${q} (weeks ${from}-${to})`);
  }

  ok('...and each is labelled a hands-on project, not a journal entry',
    projects.every((p) => items.find((i) => i.key.includes(p.id))?.typeLabel === 'Hands-on project'));
  ok('...under its own subject, so it reaches the right transcript line',
    projects.every((p) => items.find((i) => i.key.includes(p.id))?.subject === p.subject));

  /** The robotics run is a ladder: sensors, then thresholds, then motors... */
  const roboticWeeks = roboticsProjects
    .map((p) => ({ seq: lessonsById.get(p.relatedLessonId)?.sequenceInQuarter, w: items.find((i) => i.key.includes(p.id))?.schoolWeek }))
    .sort((a, b) => a.seq - b.seq);
  ok('the six robotics builds run in the order the lessons run',
    roboticWeeks.every((r, i) => i === 0 || r.w > roboticWeeks[i - 1].w),
    roboticWeeks.map((r) => `L${r.seq}=w${r.w}`).join(' '));
}

console.log('\n--- 2. the garden reaches the planner ---');
{
  const g = pf.gardenCalendarItems({ gardenLog: [], year: 2026 });
  const briefs = g.filter((i) => i.typeLabel === 'Garden (after school)');
  const builds = g.filter((i) => i.typeLabel === 'Garden build');
  // Selected by what it IS, not by `immovable`. That flag used to belong to
  // the planting windows alone, so it doubled as their id; since Nov 2, 2026
  // the Friday briefs carry it too — neither can be made up — and this filter
  // would otherwise have caught all 51. The immovable assertion below still
  // bites on the windows.
  const planting = g.filter((i) => i.typeLabel === 'Planting deadline');

  ok('the Friday briefs are on the calendar', briefs.length > 40, `${briefs.length}`);
  ok('...and closed Fridays are excluded',
    briefs.length === gardenCalendar.filter((d) => !d.closed).length,
    'a holiday Friday is not a missed garden session');
  ok('...and every one falls on a Friday',
    briefs.every((i) => new Date(i.dueDate + 'T12:00:00').getDay() === 5));

  ok('all five builds are dated', builds.length === gardenBuildTrack.length, `${builds.length}`);
  ok('...each with a start date AND a due date',
    builds.every((b) => b.startBy && b.dueDate && b.startBy < b.dueDate),
    'both dates already existed in the briefs; nothing had ever read them as dates');

  ok('the planting windows are deadlines, not paragraphs', planting.length === 3, `${planting.length}`);
  ok('...and are marked immovable', planting.every((p) => p.immovable === true),
    'the app\'s own words: "the one deadline in this whole app that does not move"');
  ok('a planting logged just before the window counts',
    pf.gardenCalendarItems({ gardenLog: [{ kind: 'planting', date: '2026-08-14' }], year: 2026 })
      .find((i) => i.key === 'garden-planting::2026-08-15')?.done === true);
  ok('...and one logged long before does not',
    pf.gardenCalendarItems({ gardenLog: [{ kind: 'planting', date: '2026-07-01' }], year: 2026 })
      .find((i) => i.key === 'garden-planting::2026-08-15')?.done === false);

  const dash = read('src/components/Dashboard/MissionControlDashboard.jsx');
  ok('the garden has a row on his home screen', /label="Garden"/.test(dash),
    'no gd7-* id is in weeklyWritingSchedule, so the old path could never match');
  ok('...reading the garden calendar directly', /gardenForDate\(today, \{ gardenLog \}\)/.test(dash));
  /**
   * ---- RE-POINTED SEPT 17, 2026 ----
   *
   * This read `onOpenGarden` in both files. The shell no longer names one
   * child's activities: the row says which tab it opens and the shell takes an
   * id, so a school can bring a screen the platform has never heard of. The
   * property — this row opens the garden screen — is unchanged.
   */
  ok('...and it opens the Garden screen',
    /onAction=\{\(\) => onOpenView\('garden'\)\}/.test(dash)
      && /onOpenView=\{setView\}/.test(read('src/App.jsx')));

  const friday = pf.gardenForDate('2026-08-14', { gardenLog: [] });
  const monday = pf.gardenForDate('2026-08-17', { gardenLog: [] });
  ok('a Friday returns that week\'s brief', Boolean(friday?.title), JSON.stringify(friday));
  /**
   * RE-POINTED NOV 2, 2026 — Monday no longer returns nothing. The parent:
   * "He doesn't go to the garden like he should," so Mon-Thu now carries the
   * lightweight Garden Check (block-11b on the timetable) instead of the
   * real dated Friday brief. What must still be true is that it is NOT a
   * dated brief: no briefId, no whyToday, nothing that could be marked
   * missed like a real assignment.
   */
  ok('...and a Monday returns the light Garden Check, not a dated brief',
    monday?.title === 'Garden Check — water & look' && monday.briefId === null && monday.whyToday === null,
    JSON.stringify(monday));
  const sunday = pf.gardenForDate('2026-08-16', { gardenLog: [] });
  ok('...and a Sunday (weekend, no block at all) returns nothing', sunday === null,
    JSON.stringify(sunday));
}

console.log('\n--- 3. every planner view sees them ---');
{
  const items = pc.buildPlannerItems({
    assignments: [], academicAssignments: [], writingEntries: [], gardenLog: []
  });
  ok('buildPlannerItems includes the derived feeds',
    items.some((i) => i.source === 'writing-schedule') && items.some((i) => i.source === 'garden'),
    'this is what Daily, Weekly, Monthly and the Board all read');
  /**
   * Every source a planner item can carry. Updated Aug 29, 2026 for `fieldTrip`
   * and `mission`, the third and fourth dated sources.
   *
   * Worth noting how the omission surfaced: field trips were added on Aug 28
   * and this check did NOT fail, because the call above passes no field trips
   * so that source never appeared. Missions come from the QUARTER LIST rather
   * than from rows, so they show up whether or not anything is in the database
   * — and that is what finally exercised the list.
   *
   * The property is unchanged: an item must declare which source it came from,
   * so a derived item is never mistaken for a gradeable assignment record.
   */
  const KNOWN_SOURCES = ['writing-schedule', 'garden', 'academic', 'planner', 'milestone', 'fieldTrip', 'mission'];
  ok('...and they are still distinguishable from real assignments',
    items.every((i) => KNOWN_SOURCES.includes(i.source)),
    'a derived item has no assignment record, cannot be graded, and must never be mistaken for one: ' +
      [...new Set(items.map((i) => i.source))].filter((x) => !KNOWN_SOURCES.includes(x)).join(', '));
  ok('...and every item declares a source at all',
    items.every((i) => typeof i.source === 'string' && i.source.length > 0),
    'an item with no source cannot be told apart from anything');

  const parent = read('src/components/Dashboard/ParentDashboard.jsx');
  ok('Coming Up sees them too', /derivedPlannerItems\(\{ writingEntries, gardenLog \}\)/.test(parent));
}

console.log('\n--- 4. a due date now carries its run-up ---');
{
  // milestonesFor() needs a title as well as a due date, so a realistic row.
  const book = { title: 'Hatchet — book jacket redesign', type: 'Book Report', dueDate: '2026-10-09', status: 'not-started' };
  ok('a book report due Oct 9 must start Sep 18', ms.startByFor(book) === '2026-09-18',
    ms.startByFor(book));

  /**
   * The two routes to a start date MUST agree. When milestones exist, the start
   * date is the first one; when they do not, it is dueDate minus the lead days.
   * Those are separate calculations and nothing forces them to match — so this
   * checks that they do, for every type that has both. If someone adds a fifth
   * milestone to Book Report and forgets the lead-days table, this fails.
   */
  ok('...which is exactly the first milestone date',
    ms.startByFor(book) === ms.milestonesFor(book)[0].dueDate,
    'a milestone list and a lead-days table are two sources for one fact');
  for (const [type, days] of Object.entries(ms.LEAD_DAYS_BY_TYPE)) {
    if (!ms.hasMilestones(type)) continue;
    const row = { title: 'x', type, dueDate: '2026-10-09' };
    const steps = ms.milestonesFor(row);
    ok(`${type}: lead days match its milestone span`,
      (steps.length - 1) * 7 === days,
      `${days} lead days vs ${(steps.length - 1) * 7} from ${steps.length} milestones`);
  }

  ok('a type with no milestones still gets a lead time',
    ms.startByFor({ type: 'Reading Assignment', dueDate: '2026-08-28' }) === '2026-08-07',
    'a novel is not read the night before');
  ok('an unknown type falls back to a week, not to zero',
    ms.leadDaysFor('Something New') === ms.DEFAULT_LEAD_DAYS && ms.DEFAULT_LEAD_DAYS === 7);
  ok('no due date, no start date, no crash', ms.startByFor({ type: 'Book Report' }) === null);

  ok('too early reads as not-yet', ms.leadStatus(book, '2026-08-14') === 'not-yet');
  ok('the start day itself reads as start-now', ms.leadStatus(book, '2026-09-18') === 'start-now');
  ok('past the start day and untouched reads as BEHIND', ms.leadStatus(book, '2026-09-25') === 'behind',
    'not late yet, and already cannot be done properly in the time left — the state the app could not see');
  ok('...but not once he has started',
    ms.leadStatus({ ...book, status: 'in-progress' }, '2026-09-25') === 'underway');
  ok('...nor once it is finished',
    ms.leadStatus({ ...book, status: 'completed' }, '2026-09-25') === 'done');

  /**
   * ---- AND THE SAME FAULT ONE LEVEL DOWN (Aug 16, 2026) ----
   *
   * The parent, looking at a card headed "This week's step on longer work"
   * listing three books: "Why is it showing all these books to read when A Long
   * Walk to Water is the only book he should be reading right now?"
   *
   * Every milestone carried a finish-by date. None carried a begin date. So the
   * board asked for the first unticked step, which every assignment in the year
   * has, and printed three of them — one due in five weeks, one in eleven.
   *
   * The run-up fix above stopped at the assignment. This is inside it.
   */
  /**
   * ---- AND THAT FIX SPENT THE LEAD TIME TWICE (Sep 8, 2026) ----
   *
   * This asserted `milestoneOpensOn(report, 0) === '2026-08-07'` — the first
   * step's own deadline minus the 21 days LEAD_DAYS_BY_TYPE allows a Book
   * Report. Those 21 days are the chain: `buildMilestones` dates four steps a
   * week apart backward from the due date, so the first step ALREADY sits 21
   * days before it. Subtracting them again gave a 21-day plan 42 days of
   * run-up.
   *
   * What it cost, in the parent's words on Sep 8: **"the Book Report book
   * Hatchet is showing up when he isn't to start reading that book on Sept 18.
   * It shouldn't show up on the Rest of the day."** Two functions in one file
   * disagreed about one assignment — `startByFor` said Sep 18 and `leadStatus`
   * said 'not-yet', while `activeMilestone` had had it live since Aug 28.
   *
   * The rule now has no exception and no second arithmetic: a step opens when
   * the step before it is due, and the first step opens when the ASSIGNMENT
   * starts — `startByFor`, the one function that owns that date.
   */
  const report = { type: 'Book Report', dueDate: '2026-09-18', title: 'A Long Walk to Water', status: 'not-started' };
  ok('the first step opens when the assignment starts, and not a day earlier',
    ms.milestoneOpensOn(report, 0) === ms.startByFor(report),
    'one date, one owner — the two cannot drift apart because there is only one of them');
  ok('...which for a Book Report is its first milestone, 21 days out',
    ms.milestoneOpensOn(report, 0) === '2026-08-28',
    'the chain IS the lead time; subtracting it again gave 42 days on a 21-day plan');
  ok('...so mid-August it is NOT live', ms.activeMilestone(report, '2026-08-16') === null,
    'the Hatchet report she reported: start-by Sep 18, on his board Sep 8');
  ok('...and on its start-by date it is', Boolean(ms.activeMilestone(report, '2026-08-28')));
  ok('...and in July it is not', ms.activeMilestone(report, '2026-07-20') === null);

  /**
   * The week of warning did not come from `activeMilestone` and must not have
   * gone with it. AcademicCenterCard's "Starts this week" list reads
   * `startByFor` against a seven-day window, so the Hatchet report announces
   * itself on Sep 11 and becomes a live step on Sep 18.
   */
  const hatchet = { type: 'Book Report', dueDate: '2026-10-09', title: 'Hatchet — book jacket redesign', status: 'not-started' };
  ok('a report that starts Sep 18 is silent on Sep 8',
    ms.activeMilestone(hatchet, '2026-09-08') === null && ms.startByFor(hatchet) === '2026-09-18');
  ok('...announces itself a week ahead', ms.startByFor(hatchet) <= '2026-09-18'
    && ms.leadStatus(hatchet, '2026-09-11') === 'not-yet');
  ok('...and is live on the day it starts', Boolean(ms.activeMilestone(hatchet, '2026-09-18')));

  /**
   * ---- AND THE SECOND HATCHET ROW, WHICH THE FIRST FIX DID NOT REACH ----
   *
   * The parent, an hour after the milestone fix: **"Why is the Hatchet book
   * there? I stated that I don't want it there until 9/18."**
   *
   * Two different rows carry that title. The book REPORT reaches his board
   * through `activeMilestone`, above. The BOOK reaches it through
   * `currentBook` on the dashboard, which asked only for the earliest-due
   * unfinished Reading Assignment in the quarter — started or not — so a book
   * dated on Sept 5 precisely so its 21-day lead would open it on Sept 18 sat
   * there as tonight's reading three weeks early.
   *
   * The gate is `leadStatus`, the same function the Academic Center card uses,
   * so the two screens cannot disagree about whether a book is open yet.
   */
  const novel = { type: 'Reading Assignment', title: 'Hatchet — Gary Paulsen', dueDate: '2026-10-09', status: 'not-started' };
  const isTonights = (a, todayStr) => ms.leadStatus(a, todayStr) !== 'not-yet';
  ok('a book whose 21-day lead has not opened is not tonight\'s book',
    ms.startByFor(novel) === '2026-09-18' && !isTonights(novel, '2026-09-08'),
    'she moved this date herself on Sept 5 so it would start on the 18th');
  ok('...still not the day before', !isTonights(novel, '2026-09-17'));
  ok('...and it is his book on the day it starts', isTonights(novel, '2026-09-18'));
  ok('...a book he has already opened is never hidden',
    isTonights({ ...novel, status: 'in-progress' }, '2026-09-08'),
    "'underway' must survive the gate or a started book vanishes off his board");
  ok('...nor is one he is behind on', isTonights({ ...novel, dueDate: '2026-09-18' }, '2026-09-08'),
    "'behind' is the state that most needs to be on screen");

  /**
   * CODE, NOT PROSE: the dashboard must actually apply that gate. Asserted on
   * the filter itself, because a comment describing the rule is what this file
   * already found once at the milestone level.
   */
  const boardCode = codeOnly('src/components/Dashboard/MissionControlDashboard.jsx');
  ok('...and his board applies it to the book row',
    /const currentBook =[\s\S]{0,600}?leadStatus\(a, today\) !== 'not-yet'/.test(boardCode),
    'the row that shows the book is the row that has to ask');
  ok('...reading leadStatus from the academy content pack, not a second copy',
    /const \{ leadStatus = \(\) => null \} = academyContent\(\)\.academicCenter;/.test(boardCode),
    'one source, so his board and the Academic Center cannot disagree');

  const later = { type: 'Book Report', dueDate: '2026-11-20', title: 'Red-Tail Angels', status: 'not-started' };
  ok('a book report due in November shows nothing in August',
    ms.activeMilestone(later, '2026-08-16') === null,
    'this is the row she reported: eleven weeks out, on his board, under a heading saying this week');

  ok('step 2 opens when step 1 is due', ms.milestoneOpensOn(report, 1) === '2026-08-28');
  ok('...or the moment step 1 is ticked, whichever is first',
    Boolean(ms.activeMilestone(
      { ...report, milestones: [
        { id: 'read', label: 'Read the book', dueDate: '2026-08-28', completedAt: '2026-08-20T12:00:00.000Z' },
        { id: 'notes', label: 'Notes', dueDate: '2026-09-04', completedAt: null }
      ] }, '2026-08-21')),
    'being ahead must never mean being told to wait');
  ok('everything ticked returns nothing, it does not loop',
    ms.activeMilestone({ ...report, milestones: [{ id: 'a', dueDate: '2026-08-01', completedAt: 'x' }] }, '2026-08-16') === null);

  const card = read('src/components/Dashboard/AcademicCenterCard.jsx');
  /**
   * CODE, NOT PROSE. The card's comment explains that it uses activeMilestone
   * and NOT currentMilestone — and an absence check run over the raw file is
   * failed by that explanation. This project has been caught by a guard reading
   * its own comment once before (the XP_PER_COIN check, Aug 12). Strip first.
   */
  const cardCode = card.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
  ok('his board asks for the ACTIVE step, not the next unticked one',
    /activeMilestone\(a, today\)/.test(cardCode) && !/currentMilestone/.test(cardCode),
    'currentMilestone has an answer for every assignment in the school year');
  ok('...and the heading no longer claims a week it does not mean',
    /Working on now/.test(card) && !/This week's step/.test(card));
  ok('...and says so when it shows fewer than are open',
    /liveSteps\.length > thisWeeksSteps\.length/.test(card),
    'a silent top-3 reads as "that is all of it"');

  const parent = read('src/components/Dashboard/ParentDashboard.jsx');
  ok('Coming Up says it out loud', /Should have started \{formatDate\(item\.startBy\)\}/.test(parent));

  /**
   * A ROW THAT NAMES A THING MUST OPEN THAT THING. (Aug 15, 2026.)
   *
   * The parent: "when book open is selected it takes him to all the book not
   * the specific one." The board named his book and Open landed him on a list
   * of every book in the year.
   *
   * This is the SECOND report of this exact fault — the Writing Journal row had
   * it in August, and its fix is recorded in these words: "Routing to the
   * journal list made him hunt for the assignment he had just been told to do."
   * Two instances is a pattern, so it gets a check rather than another comment.
   */
  const dash = read('src/components/Dashboard/MissionControlDashboard.jsx');
  /**
   * ---- IT OPENED A BOOK ID AS AN ASSIGNMENT (Aug 26, 2026) ----
   *
   * This asserted the literal `onOpenAcademicCenter(currentBook.id)` — and
   * that expression was itself the bug. `currentBook.id` is a BOOK id;
   * the parameter was read as an ASSIGNMENT id, from a different table with
   * its own auto-increment. In her live database "A Long Walk to Water" is
   * book 6, so Open sent him to the assignments tab pointed at assignment 6:
   * a different piece of work.
   *
   * The check now asserts the id is TYPED, which is the only version of this
   * property that can be right.
   */
  ok('the book row opens THAT book, as a book',
    /onOpenAcademicCenter\(\{ kind: 'book', id: currentBook\.id \}\)/.test(dash),
    'a bare id cannot say what it is an id of');
  ok('...and the journal row still opens THAT prompt',
    /onStartWeeklyProject\(nextJournalPrompt\)/.test(dash));
  ok('...and the daily drill opens THAT drill',
    /onStartWeeklyProject\(todaysDrill\)/.test(dash));

  const home = read('src/components/Academic/AcademicHome.jsx');
  const view = read('src/components/Academic/AcademicAssignmentsView.jsx');
  ok('the Academic Center accepts a focus', /focus = null/.test(home));
  /**
   * The old form of this check was `focusAssignmentId ? 'assignments' :
   * 'books'` — it asserted that ANY focus lands on Assignments, which is
   * precisely what made a book focus wrong. The tab must follow the KIND.
   */
  /**
   * ---- AND IT PINNED THE EXPRESSION, NOT THE PROPERTY (Sep 8, 2026) ----
   *
   * Rewritten when a THIRD kind arrived — 'grade', which opens Parent Setup so
   * she can read the work she is grading. The old regex matched the two-kind
   * ternary character for character and failed a change that made the routing
   * more correct, not less. Seventh stale-literal failure in this repo.
   *
   * The property is: every kind names its own tab, and no kind falls through
   * to a tab meant for another.
   */
  const tabInit = (home.match(/const \[tab, setTab\] = useState\([\s\S]{0,300}?\);/) || [''])[0];
  ok('...and lands on the tab that matches what it was given',
    /focus\?\.kind === 'assignment' \? 'assignments'/.test(tabInit)
      && /focus\?\.kind === 'grade' \? 'setup'/.test(tabInit)
      && /: 'books'/.test(tabInit),
    'any-focus-means-assignments is how a book id ended up highlighting an assignment');
  ok("...and a grade focus does NOT land on his assignments list",
    !/focus\?\.kind === 'grade' \? 'assignments'/.test(tabInit),
    'the rubric and his finished copy are on Parent Setup, not the list he works from');
  ok('...routing a book focus to the book list and an assignment focus to the assignment list',
    /focusBookId=\{focus\?\.kind === 'book' \? focus\.id : null\}/.test(home)
      && /focusAssignmentId=\{focus\?\.kind === 'assignment' \? focus\.id : null\}/.test(home));

  const lib = read('src/components/Academic/BookLibraryView.jsx');
  ok('...and the book list can actually focus a book',
    /focusBookId = null/.test(lib) && /scrollIntoView\(\{ behavior: 'smooth', block: 'center' \}\)/.test(lib),
    'it had no focus support at all, so even a correctly typed book id arrived and did nothing');

  /**
   * ---- THE THIRD REPORT OF THE SAME RULE (Aug 26, 2026) ----
   *
   * The parent: **"there isn't a link to lead him to the assignment from his
   * mission page. Open leads to the Book library not the assignment."**
   *
   * The Writing Journal row had this fault, then the reading row on Aug 15,
   * and each was fixed where it stood. `AcademicCenterCard` — the card that
   * lists his book, his current step and everything due this week — never got
   * the rule: not one row was clickable, and Open was wired straight to the
   * handler so it received a click EVENT and fell through to the library.
   *
   * **Fixing one call site is not fixing a rule.** So the rule is asserted on
   * the whole card, not on one row of it.
   */
  const acCard = read('src/components/Dashboard/AcademicCenterCard.jsx');
  ok('the Academic Center card opens the work he is in the middle of',
    /primaryStep\s*$|primaryStep\s*\n?\s*\?\s*\{ kind: 'assignment'/m.test(acCard.replace(/\s+/g, ' '))
      || /primaryStep \? \{ kind: 'assignment', id: primaryStep\.assignment\.id \}/.test(acCard.replace(/\s+/g, ' ')),
    'Open used to receive a click event and land on a list of twenty books');
  ok('...its book rows open that book',
    /onOpenAcademicCenter\?\.\(\{ kind: 'book', id: book\.id \}\)/.test(acCard));
  ok('...its step rows open that assignment',
    /onOpenAcademicCenter\?\.\(\{ kind: 'assignment', id: assignment\.id \}\)/.test(acCard));
  // Oct 6, 2026: the due rows ask itemTarget (via openFor) instead of linking
  // only when a title starts with an assignment's, so a field trip opens too.
  // An assignment row still resolves to its assignment — in openFor's fallback.
  ok('...and its due rows open theirs',
    /onOpen=\{openFor\(item\)\}/.test(acCard) && /itemTarget\(item\)/.test(acCard)
      && /kind: 'assignment', id: a\.id/.test(acCard));

  /**
   * ---- TWO DATES ON ONE ROW (Aug 26, 2026) ----
   *
   * The parent: **"it has an assignment to build or draw a well that is due
   * Aug 28th but I don't see anything about that. I found the build or draw a
   * well but it states that it is due Sept 18th."**
   *
   * Both dates were real: the book report is due Sep 18, and step 1 of 4 of it
   * is due Aug 28. The row printed the PROJECT title beside the STEP date with
   * nothing saying which was which, so she read it as written and went looking
   * for a well due on the 28th.
   *
   * A row carrying two deadlines has to name both of them.
   */
  ok('a step row labels the step\'s deadline as the step\'s',
    /This step by \{shortDay\(step\.dueDate\)\}/.test(acCard));
  ok('...and names the whole project\'s separately',
    /whole project due \{shortDay\(assignment\.dueDate\)\}/.test(acCard),
    'the project title sat next to the step date with nothing distinguishing them');
  ok('...and only when the two actually differ',
    /assignment\.dueDate !== step\.dueDate/.test(acCard),
    'printing the same date twice would be noise on the last step of every project');
  /**
   * ---- ONE DATE, AND THE ROW DID NOT SAY WHICH END IT WAS (Aug 26, 2026) ----
   *
   * The parent, on "Hatchet — Gary Paulsen · Due Fri, Sep 18 · Weekly chapter
   * pacing": **"Why isn't this mentioned. Does this actually mean to start
   * Sept 18th?"**
   *
   * Two faults, one cause — the app knew and the screen never said.
   *
   *   1. Sep 18 is the FINISH date. `startByFor` has said since Aug 14 that a
   *      Reading Assignment needs 21 days of lead, making Hatchet's start date
   *      Aug 28. That reached the Parent Dashboard and nowhere else, so the
   *      row he reads showed one bare date on three weeks of reading.
   *   2. His board never mentioned it at all. The card asks only "what is due
   *      in seven days"; a Reading Assignment gets no milestones by design, so
   *      it had no step row either. He would have first heard of it on Sep 11.
   */
  const asgView = codeOnly('src/components/Academic/AcademicAssignmentsView.jsx');
  ok('an assignment row names the start of the work, not only its deadline',
    /Start by \{formatDueDate\(startBy\)\}/.test(asgView),
    'one unlabelled date on three weeks of reading read as the day to begin');
  ok('...and relabels the deadline as the finish once both are shown',
    /startBy \? 'Finish by' : 'Due'/.test(asgView));
  ok('...and stays quiet once he has started it',
    /startState === 'not-yet' \|\| startState === 'start-now' \|\| startState === 'behind'/.test(asgView),
    "telling him to start what he started is how a board teaches him to stop reading it");
  ok('...and never prints the same date twice',
    /rawStartBy !== assignment\.dueDate/.test(asgView));

  const acCode = codeOnly('src/components/Dashboard/AcademicCenterCard.jsx');
  ok('the board catches work that has to START this week, not only work due',
    /startBy <= through/.test(acCode) && /startingSoon/.test(acCode),
    'a deadline first mentioned after the start date has passed is a surprise, not a deadline');
  ok('...and does not repeat what the due list already shows',
    /a\.dueDate <= through\) return false/.test(acCode));
  ok('...nor what "Working on now" already shows',
    /stepIds\.has\(a\.id\)\) return false/.test(acCode));
  ok('...and labels both ends of the row it prints',
    /Start by \{shortDay\(startBy\)\}/.test(acCode)
      && /finish by \{shortDay\(assignment\.dueDate\)\}/.test(acCode));
  ok('...and that row opens the assignment it names',
    /startingSoon\.map[\s\S]{0,400}?kind: 'assignment', id: assignment\.id/.test(acCode));

  /**
   * The behaviour, on her real Aug 23 export rather than on the shape of the
   * code: on Aug 26, Hatchet is the one thing that has to start this week.
   */
  {
    const hatchet = {
      id: 6, title: 'Hatchet — Gary Paulsen', subject: 'reading',
      type: 'Reading Assignment', dueDate: '2026-09-18', status: 'not-started'
    };
    const today = '2026-08-26';
    const through = '2026-09-02';
    ok('Hatchet has to be underway by Aug 28, three weeks before it is due',
      ms.startByFor(hatchet) === '2026-08-28',
      ms.startByFor(hatchet));
    ok('...so on Aug 26 it falls inside the start-this-week window',
      ms.startByFor(hatchet) <= through && hatchet.dueDate > through);
    ok('...and it is not yet late — the window opens before the nagging does',
      ms.leadStatus(hatchet, today) === 'not-yet');
    ok('...and once he starts it, the board stops asking',
      ms.leadStatus({ ...hatchet, status: 'in-progress' }, today) === 'underway');
  }

  ok('...scrolls the row into view', /scrollIntoView\(\{ behavior: 'smooth', block: 'center' \}\)/.test(view),
    "opening the right tab is not enough on a screen holding twenty rows");
  ok('...and says why it is highlighted', /Sent here from your board/.test(view));

  /**
   * TONIGHT'S READING, LOGGED FROM THE BOARD. (Aug 15, 2026.)
   *
   * Nova was reporting "No independent reading logged" while he was reading two
   * chapters a night. Both true: the Reading Log is a separate record, and
   * filling it meant leaving the board and typing four fields about a book the
   * app already knew he was reading. So the log stayed empty and his Georgia
   * record showed no independent reading at all.
   */
  const store2 = read('src/store/useAppStore.js');
  ok('the board can log tonight\'s reading', /async logBookReading\(assignment\)/.test(store2));
  ok('...and un-log it', /async unlogBookReading\(assignment\)/.test(store2));
  ok('...refusing to log the same book twice in one night',
    /r\.title === title && r\.date === date/.test(store2),
    'two taps in one evening must not become four chapters');
  ok('...removing only TODAY\'s row when undone',
    /r\.title === assignment\.title && r\.date === date/.test(store2));
  ok('the amount is the parent\'s stated pacing, not a guess',
    /Number\(assignment\.pacingAmount\) \|\| 2/.test(store2) && /assignment\.pacingUnit \|\| 'chapters'/.test(store2));
  ok('...and the row shows it before he taps',
    /tick to log \$\{currentBook\.pacingAmount \|\| 2\}/.test(dash),
    'a number that reaches a legal record must never be one nobody chose');
  /**
   * SCOPED TO THE FUNCTION, NOT TO A CHARACTER COUNT. (Fixed Aug 16, 2026.)
   *
   * This check used to be a regex requiring bumpTodayAttendance and the return
   * statement within 120 characters of each other. Adding four lines to
   * logBookReading broke it — and it would have broken exactly the same way for
   * a change that was entirely correct, which is the definition of a guard
   * that costs more than it protects.
   *
   * This project has now made this mistake twice: the field-trip guard used
   * `store.slice(i, i + 3200)` and silently dropped six checks when the
   * function it was reading grew. **A guard must bound itself by the thing it
   * is describing — the function body — never by how long that thing was on
   * the day it was written.**
   */
  const logFn = (() => {
    const i = store2.indexOf('async logBookReading');
    return i === -1 ? '' : store2.slice(i, store2.indexOf('\n  },', i));
  })();
  ok('reading counts as instruction for the day',
    /bumpTodayAttendance\('lessonsCompleted'\)/.test(logFn) && /return \{ ok: true, amount, unit \}/.test(logFn),
    'a day he read is a day taught — the garden log bumps the same counter');
  ok('...and distinguishes start-now from behind', /Start today — this one needs the run-up/.test(parent));
}

console.log('\n--- 5. he can write the report in the app ---');
{
  const store = read('src/store/useAppStore.js');
  const writer = read('src/components/Academic/AssignmentWriter.jsx');
  const view = read('src/components/Academic/AcademicAssignmentsView.jsx');

  ok('the store can save his notes and his draft', /async saveAssignmentWriting\(assignmentId, field, text[,)]/.test(store));
  /**
   * ASSERT THE PROPERTY, NOT THE PUNCTUATION. This check used to require the
   * literal `{ notes: 'notesText', draft: 'draftText' }` and broke the day a
   * third field was added — which is a guard failing on a correct change, the
   * most expensive kind. What matters is that the map is CLOSED and that every
   * field the writer saves is in it.
   */
  const allowedLine = (store.match(/const ALLOWED = \{[^}]*\};/) || [''])[0];
  ok('...to a whitelisted field, not an arbitrary key',
    /const ALLOWED = \{/.test(allowedLine) && /if \(!key\) return \{ ok: false, error: 'Unknown field\.' \};/.test(store),
    'this writes to a record that also holds his grade');
  for (const field of ['notes', 'draft', 'final']) {
    ok(`...and "${field}" is one of them`,
      new RegExp(`${field}: '\\w+Text'`).test(allowedLine),
      allowedLine);
  }
  ok('there are TWO boxes, not one',
    /Notes &amp; structure/.test(writer) && /Rough draft/.test(writer),
    'collapsing them would delete the planning week the milestone exists to protect');
  ok('the format outline can be loaded into the draft',
    /Start from the outline/.test(writer) && /outlineTemplate/.test(writer),
    'the outline existed as bullets he had to hold in his head while typing elsewhere');
  ok('...and it can never overwrite work in progress',
    /draft\.trim\(\) === ''/.test(writer));
  ok('the checklist is tickable on Edit & finish', /Edit &amp; finish/.test(writer) && /setChecked/.test(writer));
  ok('...and is not printed twice on the same card',
    !/Before you turn it in/.test(view),
    'the same list in two places gets ticked in neither');
  ok('the writer is mounted on real assignments', /<AssignmentWriter/.test(view));

  /**
   * ---- HOW LONG IS IT SUPPOSED TO BE (Aug 26, 2026) ----
   *
   * The parent: **"when it states 1 paragraph a day. There should be an amt of
   * paragraphs that is needed. Like how many paragraphs a 7th grader should
   * have for a book report."**
   *
   * The app gave him the PACE and never the SIZE. "One paragraph a day" with
   * no total is a treadmill with no off switch.
   */
  const rf = await import(moduleUrl('src/academies/lamar/data/academicSuccessCenter/reportFormats.js'));
  // wordProgress moved to the platform on Sept 1, 2026 (§3c Step 1). The size
  // targets it is measured against are still this school's.
  const { wordProgress } = await import(moduleUrl('src/lib/writingCheck.js'));
  const everyFormat = [
    ...rf.BOOK_REPORT_FORMATS,
    ...rf.PRESENTATION_FORMATS,
    ...rf.RESEARCH_PAPER_FORMATS,
    ...rf.PORTFOLIO_ENTRY_FORMATS
  ];
  const noSize = everyFormat.filter((f) => !rf.sizeFor(f)).map((f) => f.id);
  ok(`every one of the ${everyFormat.length} formats says how long it is`, noSize.length === 0, noSize.join(', '));
  const noHeadline = everyFormat.filter((f) => !rf.sizeFor(f)?.headline || !rf.sizeFor(f)?.pace).map((f) => f.id);
  ok('...with both a target and a day-by-day pace', noHeadline.length === 0, noHeadline.join(', '));
  const orphanSizes = Object.keys(rf.FORMAT_SIZE).filter((id) => !everyFormat.some((f) => f.id === id));
  ok('...and no size belongs to a format that does not exist', orphanSizes.length === 0, orphanSizes.join(', '));

  /**
   * The number he sees on a book report is not rounded off a table — it is the
   * outline this app already gives him: an opening plus one paragraph per
   * section, across the five days of the drafting week.
   */
  const traditional = rf.findFormat('Book Report', 'traditional');
  ok('a 7th-grade book report asks for 5 paragraphs, one per drafting day',
    rf.sizeFor(traditional).paragraphs === traditional.sections.length + 1,
    String(rf.sizeFor(traditional).paragraphs));
  ok('...and a research paper is longer than a book report',
    rf.sizeFor(rf.findFormat('Research Paper', 'person-study')).words[0] >
      rf.sizeFor(traditional).words[0]);
  const prog = wordProgress(rf.sizeFor(traditional), 400);
  ok('the counter says what it is counting toward',
    prog.label === '400 of 350–500 words' && prog.state === 'in-range', JSON.stringify(prog));
  ok('...and knows when he is short', wordProgress(rf.sizeFor(traditional), 100).state === 'short');
  ok('...and says nothing at all on a format measured in minutes',
    wordProgress(rf.sizeFor(rf.findFormat('Book Report', 'podcast')), 100) === null,
    'a word count on a podcast is a number that means nothing');

  const viewCode = codeOnly('src/components/Academic/AcademicAssignmentsView.jsx');
  ok('the assignment card prints the length beside the outline',
    /How long/.test(viewCode) && /\{size\.headline\}/.test(viewCode) && /\{size\.pace\}/.test(viewCode),
    'the outline said what must be IN it and never how much of it');
  const writerCode = codeOnly('src/components/Academic/AssignmentWriter.jsx');
  ok('...and the draft box paces it by the day',
    /size\?\.pace \|\|/.test(writerCode) && /Target: \{size\.headline\}/.test(writerCode));
  ok('...and the live counter counts toward the target',
    /draftProgress \? draftProgress\.label/.test(writerCode));

  /**
   * ---- SOMEWHERE TO ACTUALLY FINISH IT (Aug 26, 2026) ----
   *
   * The parent: **"there isn't a location for the edit and finish. Is he to
   * write this in Google Docs?"** The step had a proofreading checklist and
   * nothing to proofread INTO.
   */
  ok('Edit & finish has a box, not just a checklist',
    /save\('final', final\)/.test(writerCode) && /Save final copy/.test(writerCode),
    'the only honest reading of that screen was "polish it somewhere else"');
  ok('...and it says the finished copy belongs here',
    /not in another program/.test(writerCode));
  ok('...as a separate field, so the revision is still evidence',
    /finalText/.test(writerCode) && /setFinal\(draft\)/.test(writerCode),
    'editing the draft in place would leave one text and no proof he revised it');
  ok('...and it can never overwrite work already in it',
    /final\.trim\(\) === '' && draft\.trim\(\) !== ''/.test(writerCode));
  ok('...and it appears even before a format has been picked',
    /format\?\.checklist\?\.length > 0 \|\| assignment\.draftText \|\| draft\.trim\(\)/.test(writerCode),
    'a finished report needs somewhere to live whether or not the format is chosen');

  /** She was scoring "Evidence — specific examples from the source" blind. */
  const picker = codeOnly('src/components/Academic/AssignmentFormatPicker.jsx');
  ok('the parent can read the work she is grading',
    /const shown = assignment\.finalText/.test(picker)
      && /: assignment\.draftText/.test(picker)
      && /\{shown\.text\}/.test(picker),
    'the rubric asked her to score evidence with the text nowhere on the screen');
  ok('...and is told which version she is looking at',
    /His finished copy/.test(picker) && /rough draft/.test(picker),
    'grading a rough draft believing it is the finished one is worse than not showing it');
}

console.log("\n--- this week's build is in the day, not beside it ---");
{
  /**
   * The parent: **"This weeks projects should be added to his rest of the day
   * because he is ignoring it."**
   *
   * It was a tile under a heading reading "nothing here is due today" — next
   * to Spelling list and Messages. Third report of this exact fault; the
   * Writing Journal and his current book were moved out of that row for the
   * same reason on Aug 7.
   */
  const board = codeOnly('src/components/Dashboard/MissionControlDashboard.jsx');
  ok("this week's project carries its own subject",
    // Re-pointed Sept 17, 2026: the subject now comes from the school's pool
    // rather than a hand-written list; the behaviour below still proves the
    // Aug 26 build resolves to Aerospace and gets a block.
    /const HANDS_ON_SOURCES = projectPools\(academyContent\(\)\)/.test(board)
      && /return \{ project, subject: pool\.subject,/.test(board)
      && /const weeksHandsOn =/.test(board),
    'a build with no subject could only ever have been a tile');
  ok('...so it can be given a timetable block',
    /blockId=\{(?:BLOCK_FOR_SUBJECT\[|blockForSubjectToday\()weeksHandsOn\.subject[\])]\}/.test(board),
    'TimetableOrder sorts on the block — no block, no place in the day');
  ok('...and it names the Friday it is due',
    /handsOnDueFriday/.test(board) && /fridayOfSchoolWeek\(getSchoolWeekNumber\(/.test(board));
  ok('...from plannerFeeds, not a second copy of the school calendar',
    /from '\.\.\/\.\.\/lib\/plannerFeeds\.js'/.test(board) && /fridayOfSchoolWeek/.test(board),
    'two copies of the week-to-Friday rule is a drift bug waiting to happen');
  ok('...and it is no longer ALSO a quiet tile',
    !/title="This Week's Project"/.test(board),
    'the same build in two places, one of them under "nothing here is due today"');

  // The behaviour: on Aug 26 2026 the scheduled build is the parachute drop,
  // it resolves to Aerospace, and Aerospace has a block.
  // Moved to the platform slot on Sept 21, 2026; asked of the school's exported slot.
  const __slotWriting = await import(moduleUrl('src/content/slots/writing.js'));
  const { writing: __schoolWriting } = await import(moduleUrl('src/academies/lamar/content.js'));
  const getThisWeeksScheduledIds = (d) => __slotWriting.getThisWeeksScheduledIds({ writing: __schoolWriting }, d);
  const { aerospaceProjects } = await import(moduleUrl('src/academies/lamar/data/aerospace/aerospaceProjects.js'));
  const { BLOCK_FOR_SUBJECT } = await import(moduleUrl('src/lib/scheduledMinutes.js'));
  const ids = getThisWeeksScheduledIds(new Date('2026-08-26T12:00:00'));
  const build = ids.map((id) => aerospaceProjects.find((p) => p.id === id)).filter(Boolean)[0];
  ok("the week of Aug 26 really does carry a build", Boolean(build), ids.join(', '));
  ok('...and its subject has a block on the timetable',
    Boolean(BLOCK_FOR_SUBJECT.aerospace), BLOCK_FOR_SUBJECT.aerospace);
  ok('...due the Friday of school week 4',
    pf.fridayOfSchoolWeek(pf.getSchoolWeekNumber(new Date('2026-08-26T12:00:00'))) === '2026-08-28');
}

console.log('\n--- 6. the journal says when things are due ---');
{
  /**
   * ---- WHERE THIS CAME FROM (Aug 17, 2026) ----
   *
   * The parent, looking at the Writing Journal: "Why doesn't it show where all
   * the journals are linked to and when they are due?"
   *
   * The dates had existed since Aug 14 — 93 dated writing items and 5 dated
   * garden builds. That screen grouped by CATEGORY and printed difficulty and
   * estimated minutes: the shape of the DATA, not the shape of the week.
   *
   * **The fourth time in this project the data was right and the screen was not
   * asking.** After the planner, the compliance packet and the HQ floor.
   */
  const journal = read('src/components/Writing/WritingJournal.jsx');
  const code = journal.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
  const order = read('src/lib/academicOrder.js');
  const orderCode = order.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');

  ok('there is exactly ONE card renderer',
    (code.match(/<ScheduleLine /g) || []).length === 1
      && (code.match(/cards\.map\(/g) || []).length === 1,
    'seven near-identical blocks were seven chances for one of them to lose its date');
  ok('...reading BOTH feeds through one helper', /scheduleForItem\(/.test(code),
    'week-numbered work and garden builds are dated by different feeds; a screen that knew one would call six items unscheduled');
  ok('...and it looks the date up ONCE per card',
    /schedule: scheduleForItem\(/.test(code) && /<ScheduleLine schedule=/.test(code),
    'the date a card sorts on and the date it prints come off the same lookup, so they cannot disagree');

  /**
   * ---- THE SECOND ASK, SAME DAY ----
   *
   * "filter the cards so that its from the latest due to the last due."
   *
   * The dates landed and the grouping stayed, so the screen still read as six
   * source files. One run of cards, next-due first, undated at the foot.
   */
  ok('the catalogue is one date-ordered list, not seven category sections',
    /orderScheduledCards\(/.test(code)
      && !/renderExperimentSection/.test(code)
      && !/Hands-On Science Experiments/.test(code),
    'the section headings are gone; the kind survives as a chip on the card');
  ok('...the kind is still on every card', /\{kind\}/.test(code),
    'Robotics and Garden work look alike on a date alone');
  ok('...and the ordering decision lives in academicOrder, with the other three',
    /orderScheduledCards/.test(order) && /scheduleSortDate/.test(order),
    'books, assignments, portfolio and now this - one file owns what order a list comes in');
  ok('...undated items sort LAST, never first',
    /if \(!ad\) return 1;/.test(orderCode) && /if \(!bd\) return -1;/.test(orderCode),
    "an empty date string sorts above every real one, which is the bug being fixed");
  ok('...a card sorts on the date it PRINTS',
    /if \(schedule\.next\) return schedule\.next\.dueDate/.test(orderCode),
    'a repeating prompt prints its NEXT date, so that is the date it sorts on');
  ok('...month headings keep a 46-card run readable', /monthLabel\(/.test(code));
  ok('there is a "what is next" section above the catalogue', /Coming up/.test(journal));
  ok('...ordered by due date, not by category',
    /upcomingRows = cards\.filter/.test(code),
    'it slices the already-ordered list rather than sorting a second time');
  ok('...with anything missed shown first',
    /!c\.schedule\.next && c\.schedule\.missed > 0/.test(code));
  ok('...and it says the list below is the whole year',
    /Everything below is the full year/.test(journal),
    'so the catalogue does not read as a to-do list');

  ok('a repeating prompt shows how many times it runs', /times > 1/.test(code),
    'Mission Report comes round seven times; one date would be a lie for six of them');
  ok('an unscheduled item says so plainly rather than showing a blank',
    /Not on the schedule/.test(journal));
  ok('dates never go through new Date on a bare date string',
    /parseDateStr\(dateStr\)/.test(code) && !/new Date\(dateStr\)/.test(code),
    'the UTC-midnight bug this project has hit four times');
}

console.log('\n--- 7. every journal item is dated somewhere ---');
{
  const { writingPrompts } = await import(moduleUrl('src/academies/lamar/data/writing/writingPrompts.js'));
  const { scienceExperiments } = await import(moduleUrl('src/academies/lamar/data/science/scienceExperiments.js'));
  const { gardenProjects } = await import(moduleUrl('src/academies/lamar/data/gardening/gardenProjects.js'));
  const everything = [...writingPrompts, ...scienceExperiments, ...gardenProjects];
  const undated = everything.filter((i) => !pf.scheduleForItem(i.id, { today: '2026-08-17' })).map((i) => i.id);

  /**
   * ---- ONE KNOWN GAP, NAMED RATHER THAN HIDDEN (Aug 17, 2026) ----
   *
   * gd7-project-moisture-capstone — 'The Sensor That Knows' — is the sixth
   * garden project and gardenBuildTrack holds five. It has no opening or
   * closing brief, so there is no date to derive and none was invented: when a
   * capstone runs is a curriculum decision, not a gap to paper over.
   *
   * The card says 'Not on the schedule — do it any time', which is true. This
   * check exists so that if a SECOND item ever goes undated it fails loudly,
   * instead of the exception quietly becoming the rule.
   */
  // Jan 2, 2027: the Friday engineer prompt is never on the weekly schedule
  // on purpose; the Friday review row opens it (CATCH_UP_PLAN.friday).
  const KNOWN_UNDATED = ['gd7-project-moisture-capstone', 'w7-engineer-friday'];
  ok('the only undated items are the garden capstone and the Friday prompt, both decisions not bugs',
    undated.every((id) => KNOWN_UNDATED.includes(id)),
    undated.filter((id) => !KNOWN_UNDATED.includes(id)).join(', '));
  ok('...and there are still only those', undated.length <= KNOWN_UNDATED.length, undated.join(', '));

  const garden = pf.scheduleForItem('gd7-project-sun-survey', { today: '2026-08-17' });
  ok('a garden build carries a school week like everything else',
    garden && Number.isFinite(garden.show.schoolWeek),
    'a dash beside one item reads as missing data, not as a different kind of scheduling');
  ok('...and its start-by date reaches the card', garden && garden.startBy === '2026-08-14');
}


console.log('\n--- the done-check gets the evidence it decides on ---');
{
  /**
   * The parent: **"Why is the rocket bottle still due? I already read and
   * graded it."**
   *
   * She had, weeks earlier. Two feeds computed the same fact and disagreed:
   * writingScheduleCalendarItems({ writingEntries }) said done; the planner
   * said overdue. Same function underneath — `derivedPlannerItems` passes its
   * sources straight through, and every caller of buildPlannerItems omitted
   * `writingEntries` and `gardenLog`. Both defaulted to [], so EVERY writing
   * journal item and EVERY garden task in the app was permanently unfinished,
   * on the board and on all three Scheduler views.
   *
   * A default of [] for "the evidence this was finished" reads as "nothing was
   * finished", and never errors.
   */
  const callers = [
    'src/components/Dashboard/MissionControlBoard.jsx',
    'src/components/Scheduler/DailyView.jsx',
    'src/components/Scheduler/MonthlyView.jsx',
    'src/components/Scheduler/WeeklyView.jsx'
  ];
  for (const file of callers) {
    const src = read(file);
    /**
     * Comments stripped first. The comment explaining this very fix quotes the
     * broken call — `buildPlannerItems({ assignments, academicAssignments })` —
     * so scanning the raw file finds a call site that does not exist. Fifth
     * time in this project a guard has been defeated by its own explanation.
     */
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\{\/\*[\s\S]*?\*\/\}/g, '').replace(/^\s*\/\/.*$/gm, '');
    const calls = code.match(/buildPlannerItems(?:ByDate)?\(\{[\s\S]{0,220}?\}(?:, gate)?\)/g) || [];
    ok(`${file.split('/').pop()} passes the evidence to the planner`,
      calls.length > 0 && calls.every((c) => /writingEntries/.test(c) && /gardenLog/.test(c)),
      `${calls.length} call site(s)`);
    ok(`...and subscribes to both, so they are not undefined at runtime`,
      /s\) => s\.writingEntries/.test(code) && /s\) => s\.gardenLog/.test(code),
      'an undefined identifier is a runtime error verify-parses cannot see');
  }

  // The behaviour itself, on real data rather than on the shape of the call.
  const { writingScheduleCalendarItems } = pf;
  /**
   * MIDDAY ON PURPOSE. The real entry is 2026-08-17T01:42Z, which is Aug 16 in
   * her timezone and Aug 17 in the container's — so a fixture built from it
   * passes in her browser and fails in CI, testing the clock instead of the
   * code. This project has been bitten by local-vs-UTC dates five times; a
   * guard written to prove it must not depend on it.
   */
  const graded = [{ promptId: 'ae7-bottle-rocket', completedAt: '2026-08-12T15:00:00.000Z' }];
  const withEvidence = writingScheduleCalendarItems({ writingEntries: graded })
    .filter((i) => i.key.includes('bottle-rocket'));
  const without = writingScheduleCalendarItems({})
    .filter((i) => i.key.includes('bottle-rocket'));
  ok('a finished entry marks its scheduled item done',
    withEvidence.length > 0 && withEvidence.every((i) => i.done));
  ok('...and with no evidence passed, the same item reads unfinished',
    without.length > 0 && without.every((i) => !i.done),
    'this is the failure, reproduced — which is why the call sites are checked above');
}

// ---------------------------------------------------------------------------
// EVERY POOL, NOT TWO OF THEM. (Sept 5, 2026.)
//
// The section above re-derives placement from the lesson and fails if a project
// drifts — exactly the right check — but its project list is
// `[...roboticsProjects, ...technologyProjects]`. Aerospace, Science and
// Gardening were never in scope, so 16 of the 26 planner-scheduled projects
// went unmeasured, and this is what was sitting in them:
//
//   * five Science experiments scheduled a full quarter BEFORE the lesson they
//     were matched to, because `weeklySchedule.js` labelled its sections with
//     quarter boundaries (Q1 = weeks 1-9) that disagree with schoolQuarter.js
//     (Q1 = weeks 1-13). Every project filed under a header slid one quarter.
//   * all three hands-on Aerospace projects in weeks 2, 4 and 6 while their
//     lessons are declared Q2, Summer and Summer. That is why the parent's son
//     built and wrote up the bottle rocket in week 2 and scored a C on it: he
//     was asked to explain Newton's Third Law a quarter before Rocket Design.
//
// TWO RULES, AND THEY ARE DIFFERENT ON PURPOSE.
//
// Placement must not be EARLIER than the lesson's quarter — not "equal to it".
// `weeklySchedule.js` deliberately schedules some experiments after their
// lesson as review, and says so in its header. Reinforcement is fine; being
// asked to do something before it has been taught is not.
//
// And a break is not a holiday. `isHoliday` reads SCHOOL_HOLIDAYS, which is
// eleven single federal days — Labor Day, Christmas Day. The real breaks
// (Thanksgiving week, winter break, the closing week) live in EXCLUDED_RANGES
// in assignmentRecommendations.js. The check above passes on holidays while
// work sits inside actual breaks, so this measures the ranges too.
// ---------------------------------------------------------------------------
console.log('\n--- every pool: a project never precedes its lesson ---');
{
  const { aerospaceProjects } = await import(moduleUrl('src/academies/lamar/data/aerospace/aerospaceProjects.js'));
  const { scienceExperiments } = await import(moduleUrl('src/academies/lamar/data/science/scienceExperiments.js'));
  const { aerospaceLessons7 } = await import(moduleUrl('src/academies/lamar/data/lessons/aerospace7.js'));
  const { scienceLessons7 } = await import(moduleUrl('src/academies/lamar/data/lessons/science7.js'));
  const { EXCLUDED_RANGES } = await import(moduleUrl('src/academies/lamar/data/academicSuccessCenter/assignmentRecommendations.js'));
  const { quarterlyAcademicPlaceholders } = await import(moduleUrl('src/academies/lamar/data/academicSuccessCenter/placeholders.js'));
  const { getCurrentQuarter } = await import(moduleUrl('src/lib/schoolQuarter.js'));

  const ORDER = ['Q1', 'Q2', 'Q3', 'Q4', 'Summer'];
  const key = (label) => String(label || '').trim().split(' ')[0];
  const parseLocal = (d) => { const [y, m, day] = d.split('-').map(Number); return new Date(y, m - 1, day); };

  const allLessons = new Map(
    [...aerospaceLessons7, ...scienceLessons7, ...roboticsLessons7, ...technologyLessons7].map((l) => [l.id, l])
  );
  const allProjects = [...aerospaceProjects, ...scienceExperiments, ...roboticsProjects, ...technologyProjects];
  const feed = pf.writingScheduleCalendarItems({ writingEntries: [] });

  ok('all four lesson-backed pools are measured, not two',
    allProjects.length >= 26, `only ${allProjects.length} projects found`);

  // A project taught by an online-course unit names it in relatedUnit;
  // verify-projects-lesson-based checks that the unit exists.
  const unlinked = allProjects.filter((p) => !p.relatedLessonId && !p.relatedUnit);
  ok('...and every one of them names the lesson it needs',
    unlinked.length === 0,
    unlinked.map((p) => p.id).join(', ') + ' — an unlinked project cannot be placed or checked');

  const dangling = allProjects.filter((p) => p.relatedLessonId && !allLessons.has(p.relatedLessonId));
  ok('...pointing at a lesson that exists',
    dangling.length === 0,
    dangling.map((p) => `${p.id} -> ${p.relatedLessonId}`).join(', '));

  /**
   * ---- BUILDING EARLY IS NOT THE FAULT. WRITING IT UP EARLY IS. (Sept 15, 2026.)
   *
   * This asserted that no hands-on project may be SCHEDULED before its lesson,
   * and on that reading two builds he finished in August were still failing it
   * a month later, with nothing left to fix.
   *
   * The header above already names the real fault, in the sentence that
   * prompted the whole section: *"he was asked to explain Newton's Third Law a
   * quarter before Rocket Design."* Not that he launched a bottle rocket in
   * week 2 -- a child may absolutely build a thing and meet the theory after,
   * which is most of what a hands-on project is for. The damage was the
   * WRITE-UP demanding physics he had not been taught. He scored a C.
   *
   * Two schedulers, two jobs, and the check was asking one of them to do both:
   *
   *   weeklySchedule.js       WHEN HE BUILDS IT
   *   placeholders.js         WHEN THE WRITE-UP IS COLLECTED
   *
   * So a project is measured against the write-up the Success Centre already
   * carries for it, and is early only when nothing there has taken it up.
   *
   * A COLLECTION COUNTS TWO WAYS, and the second is not a loophole:
   *
   *   GATED    `needsLesson` names the project's lesson -- the write-up waits
   *            for the teaching. `asg::technology::Q2::1`, the change-one-number
   *            write-up, due after CAD II.
   *   UNGATED  the slot names the project and declares NO `needsLesson` -- a
   *            deliberate decision to collect what he OBSERVED and leave the
   *            theory to the later lesson. `asg::aerospace::Q1::4` states the
   *            reasoning: gating a build he finished in August on a Summer
   *            lesson *"would leave it uncollected for eleven months."*
   *
   * What still fails, and must: a project scheduled early that NOTHING
   * collects -- the exact fault found on Sept 5, when the parachute drop he
   * had done reached no portfolio entry, no grade and no transcript line --
   * and a gated write-up that is itself due before its lesson.
   */
  const ASG = [];
  for (const [subject, byQuarter] of Object.entries(quarterlyAcademicPlaceholders)) {
    for (const [quarter, slots] of Object.entries(byQuarter)) {
      for (const slot of slots) ASG.push({ subject, quarter, ...slot });
    }
  }
  /** 'Parachute Drop Test' -> 'parachute drop', so it matches the slot that names it. */
  const phraseFor = (title) =>
    String(title || '').toLowerCase().replace(/[^a-z ]+/g, ' ')
      .replace(/\b(test|model|project|build)\b/g, ' ')
      .split(/\s+/).filter(Boolean).join(' ');
  const namesProject = (row, p) => {
    const phrase = phraseFor(p.title);
    if (!phrase || phrase.split(' ').length < 2) return false;
    return String(row.title || '').toLowerCase().includes(phrase);
  };

  const early = [];
  const uncollected = [];
  const gatedEarly = [];
  for (const p of allProjects) {
    const item = feed.find((i) => String(i.key || '').includes(p.id));
    const lesson = allLessons.get(p.relatedLessonId);
    if (!item || !lesson || !lesson.quarter) continue;
    const lands = key(getCurrentQuarter(parseLocal(item.dueDate))?.id);
    if (ORDER.indexOf(lands) >= ORDER.indexOf(key(lesson.quarter))) continue;

    const collections = ASG.filter((r) => namesProject(r, p) || r.needsLesson === p.relatedLessonId);
    const gated = collections.filter((r) => r.needsLesson === p.relatedLessonId);
    // AN UNGATED COLLECTION MUST SIT WITH THE WORK IT RECORDS, not later.
    //
    // Without that, the exemption has a hole: strip `needsLesson` from a gated
    // write-up and it silently becomes an "ungated" one, still naming the
    // project, and the check goes on passing while the gate it was built to
    // enforce is gone. Verified by mutation -- that edit alone slipped through
    // every assertion here until this clause was added.
    //
    // The reasoning that licenses un-gating is that the slot collects a build
    // he has ALREADY finished rather than stranding it for months. A slot
    // sitting in a later quarter is not doing that: it is either mis-dated or
    // it should name its lesson.
    const ungated = collections.filter((r) =>
      namesProject(r, p) && !r.needsLesson &&
      ORDER.indexOf(key(getCurrentQuarter(parseLocal(r.dueDate))?.id)) <= ORDER.indexOf(lands));

    for (const r of gated) {
      const writeUp = key(getCurrentQuarter(parseLocal(r.dueDate))?.id);
      if (ORDER.indexOf(writeUp) < ORDER.indexOf(key(lesson.quarter))) {
        gatedEarly.push(`${r.slotId} is due ${r.dueDate} (${writeUp}) but needs ${r.needsLesson}, taught in ${key(lesson.quarter)}`);
      }
    }

    const covered = gated.some((r) =>
      ORDER.indexOf(key(getCurrentQuarter(parseLocal(r.dueDate))?.id)) >= ORDER.indexOf(key(lesson.quarter)))
      || ungated.length > 0;

    if (!collections.length) {
      uncollected.push(`${p.id} is week ${item.schoolWeek} (${item.dueDate}, ${lands}), ${p.relatedLessonId} is taught in ${key(lesson.quarter)}, and NOTHING collects it`);
    } else if (!covered) {
      early.push(`${p.id} is week ${item.schoolWeek} (${item.dueDate}, ${lands}) but ${p.relatedLessonId} is taught in ${key(lesson.quarter)}`);
    }
  }
  ok('a project built before its lesson has a write-up that waits for the lesson',
    early.length === 0,
    early.join('; '));
  ok('...and a project built early is never left with NOTHING collecting it',
    uncollected.length === 0,
    uncollected.join('; '));
  ok('...and no write-up that names a lesson is due before that lesson is taught',
    gatedEarly.length === 0,
    gatedEarly.join('; '));
  ok('the exemption is real, not vacuous — some project is covered this way',
    ASG.some((r) => allProjects.some((p) => namesProject(r, p) || r.needsLesson === p.relatedLessonId)),
    'if nothing matches, the three checks above pass by finding nothing to measure');

  const inBreak = [];
  for (const item of feed) {
    const range = EXCLUDED_RANGES.find(([from, to]) => item.dueDate >= from && item.dueDate <= to);
    if (range) inBreak.push(`week ${item.schoolWeek} (${item.dueDate}) is inside ${range[0]}..${range[1]}`);
  }
  ok('nothing in the Writing Journal falls inside a school break',
    inBreak.length === 0,
    [...new Set(inBreak)].join('; ') + ' — isHoliday only knows single federal days, so it cannot see these');
}

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) {
  console.log(`\n${failures.length} CHECK(S) FAILED`);
  process.exitCode = 1;
} else {
  console.log('\nALL CHECKS PASSED');
}
