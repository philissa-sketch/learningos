// ---------------------------------------------------------------------------
// WHAT IS SHE BEHIND ON — the engine behind Friday.
//
// ---- WHY (v3.10) ----
//
// Gigi's week is Monday to Friday: three lessons, a test on Thursday, and
// "if she didnt finish everything she will have to make it up friday."
//
// The app had no way to answer that. It knew which lessons she had read and
// which tests she had sat, and it had no concept of being behind at all — so
// falling behind became a quiet debt with no landing place.
//
// ---- THE HARD PART: WHAT DOES "BEHIND" MEAN WITH NO CALENDAR? ----
//
// The app does not map curriculum week 1 onto a date, and it should not: she is
// homeschooled, weeks get moved, and a schedule that scolds her for a family trip
// is a schedule she stops opening.
//
// So "behind" is defined by HER OWN PROGRESS, not by the calendar:
//
//   Her FURTHEST WEEK is the latest week containing a lesson she has read.
//   Anything unfinished at or before that week is behind. Anything after it is
//   simply not started yet, and is not her fault.
//
// That means moving forward is what surfaces the debt — which is the right way
// round. Reading week 5's first lesson is what makes week 4's unread lesson
// appear on Friday. Nothing nags her about work she was never going to have done.
//
// ---- WHAT IT NEVER DOES ----
//
// It never blocks anything, never scores anything, and never counts how late she
// is. It is a list of what is still open, in the order she met it. Same principle
// as the practice gate: a nine-year-old behind a wall she cannot pass stops
// opening the app, and then nothing else in here matters.
// ---------------------------------------------------------------------------

import { allWeeks } from '../config/assessment.js';
import { quarterIsOpen } from '../config/quarterOpens.js';
import { PROJECTS, PROJECTS_COURSE } from '../config/projects.js';
// v3.25 — Friday could not offer a Science Lab lesson she had missed, because
// this asked Herbalism for the lesson and got null.
import { lessonById as herbalismLessonById, moduleForLesson } from '../data/lessons/appCourses.js';
import { orderedBlocksForDay } from '../config/schedule.js';
import { resolveBlockTarget } from './blockLinks.js';
import { courseLessonOrder, lessonCounts, weekTestCleared } from './rotatingBlock.js';

// ---------------------------------------------------------------------------
// WHICH LESSONS ARE "DUE" — Dec 4 2026.
//
// Until today a lesson was owed on Friday if it sat in any curriculum week she
// had started. A curriculum week holds more lessons than her timetable gives a
// course in one calendar week — and since Nov 30, Science Lab, Social Studies
// and The Human Body meet only Tuesday/Thursday — so the rest of every started
// week landed on Friday as "lessons to finish", although no block had ever set
// them. Reported as "just random lessons, not lessons that were due".
//
// Now a lesson is due only if the TIMETABLE set it:
//
//   sessions  = how many times this week (Monday to Thursday, days already
//               past) a block on her day opened that course — the same
//               resolveBlockTarget the Today screen uses, so Friday and the
//               block can never disagree about which course a block teaches
//   done      = lessons of that course she first read this week
//   owed      = sessions − done, and the owed lessons are the NEXT unread ones
//               in the course's own order — exactly the lessons those blocks
//               would have opened.
//
// Earlier weeks are not re-listed: lessons open in order, so anything missed
// last week is simply the next lesson this week, and is counted here when a
// block set it.
// ---------------------------------------------------------------------------

/** Local midnight of the Monday of `date`'s week. */
export function mondayOf(date = new Date()) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const js = d.getDay(); // 0 = Sunday
  d.setDate(d.getDate() - (js === 0 ? 6 : js - 1));
  return d;
}

/**
 * How many lessons the timetable set for each course this week, counting
 * Monday to Thursday days that are already over (all four on Friday and the
 * weekend). { courseId: n }.
 */
export function scheduledSessionsThisWeek(blocks, lessonsRead = [], today = new Date()) {
  const monday = mondayOf(today);
  const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const out = {};
  for (let i = 0; i < 4; i++) {
    const day = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
    if (day >= todayMidnight) break;
    for (const block of orderedBlocksForDay(blocks, day)) {
      if (!block.subject) continue;
      const target = resolveBlockTarget(block, {}, [], lessonsRead, day);
      const course = target?.kind === 'lesson' || target?.view === 'lessons' ? target.course : null;
      if (course) out[course] = (out[course] || 0) + 1;
    }
  }
  return out;
}

/** One row of Friday's lesson lists. */
function lessonRow(lid, course, weekOf) {
  const w = weekOf.get(lid);
  const lesson = herbalismLessonById(lid);
  return {
    lessonId: lid,
    course,
    title: lesson?.title || lid,
    quarter: w?.quarter ?? null,
    week: w?.n ?? null,
    weekTitle: w?.title ?? '',
    module: moduleForLesson(lid)?.n ?? null
  };
}

/**
 * LESSONS TO REDO (Dec 4 2026) — every lesson she read whose practice was not
 * passed, whenever she read it, oldest first, with the date she read it.
 *
 * Reported the same day: "There is 10 lessons in Lessons to Finish. Those
 * couldn't all be from just this week, correct??" They were not. Since the
 * lesson locks, a lesson with practice not passed is her next step in its
 * course, so it took every one of this week's slots — ten lessons read in
 * August to October, shown as though this week had set them. They are listed
 * here, on their own and all of them, and "this week's lessons" below lists
 * only lessons she has never read.
 */
export function lessonsToRedo(lessonReadRows = [], today = new Date()) {
  const weekOf = new Map();
  for (const w of allWeeks()) for (const l of w.lessons) weekOf.set(l, w);
  return (lessonReadRows || [])
    // Dec 28 2026: nothing from a quarter that has not opened (config/quarterOpens.js).
    .filter((r) => r && r.lessonId && weekOf.has(r.lessonId) && !lessonCounts(r) && quarterIsOpen(weekOf.get(r.lessonId).quarter, today))
    .map((r) => ({
      ...lessonRow(r.lessonId, weekOf.get(r.lessonId).course, weekOf),
      readAt: r.lastReadAt || r.firstReadAt || null
    }))
    .sort((a, b) => String(a.readAt || '').localeCompare(String(b.readAt || '')));
}

/**
 * Per course, the lesson a Friday row should open: the first owed in COURSE
 * order (a redo before anything new), which is the lesson the lock opens.
 */
export function firstOwedByCourse(redo = [], lessons = []) {
  const out = {};
  const owed = new Set([...redo, ...lessons].map((l) => l.lessonId));
  for (const course of new Set([...redo, ...lessons].map((l) => l.course))) {
    out[course] = courseLessonOrder(course).find((id) => owed.has(id)) || null;
  }
  return out;
}

/**
 * NEXT PER COURSE (Dec 4 2026). On her Dec 4 data Friday listed 88 things —
 * 31 lessons to try again, 48 tests, 9 projects — nearly all of it the rewind
 * catching up on old work. Gigi chose to show only the next one per course:
 * the first lesson to try again in each course (course order), the first test
 * in each course (teaching order), and the first project. The rest are
 * counted, not hidden: `more` says how many come after.
 *
 * Every item shown is one she can open now: a lesson she has read is always
 * open, and a week's test does not wait on later weeks.
 */
export function nextPerCourse(list, courseOf = (x) => x.course) {
  const seen = new Set();
  const shown = [];
  for (const x of list || []) {
    const c = courseOf(x);
    if (seen.has(c)) continue;
    seen.add(c);
    shown.push(x);
  }
  return { shown, more: (list || []).length - shown.length };
}

/**
 * The lessons set this week and not yet read, in course order.
 *
 * @param lessonReadRows   [{ lessonId, firstReadAt }]
 * @param sessionsByCourse what scheduledSessionsThisWeek returned
 * @param today            the day Friday is being worked out for
 */
export function lessonsDueThisWeek({ lessonReadRows = [], sessionsByCourse = {}, today = new Date() } = {}) {
  const monday = mondayOf(today);
  // Dec 4 2026: only a lesson whose practice was passed is done (lessonCounts);
  // one read but not passed is still owed.
  // Dec 4 2026: any lesson she has read is not "this week's" — one whose
  // practice was not passed is listed under lessonsToRedo instead.
  const read = new Set(lessonReadRows.map((r) => r.lessonId));
  const weekOf = new Map();
  for (const w of allWeeks()) for (const l of w.lessons) weekOf.set(l, w);

  const due = [];
  for (const [course, sessions] of Object.entries(sessionsByCourse)) {
    const doneThisWeek = lessonReadRows.filter(
      (r) =>
        weekOf.get(r.lessonId)?.course === course &&
        lessonCounts(r) &&
        // lastReadAt, so a lesson redone and passed this week counts as this
        // week's work (firstReadAt would date it to the first, failed, try).
        (r.lastReadAt || r.firstReadAt) &&
        new Date(r.lastReadAt || r.firstReadAt) >= monday
    ).length;
    // A course with lessons to redo spent its blocks on them (the lock opens
    // the redo first), and they are listed under lessonsToRedo — so they use
    // up this week's slots rather than being counted twice.
    const redoInCourse = lessonReadRows.filter(
      (r) => weekOf.get(r.lessonId)?.course === course && !lessonCounts(r)
    ).length;
    let owed = sessions - doneThisWeek - redoInCourse;
    if (owed <= 0) continue;
    for (const lid of courseLessonOrder(course)) {
      if (owed <= 0) break;
      if (read.has(lid)) continue;
      // Dec 28 2026: the next unread lesson in course order can sit in a quarter
      // that has not opened. That is how Quarter 3 reached her in December.
      if (!quarterIsOpen(weekOf.get(lid)?.quarter, today)) break;
      due.push(lessonRow(lid, course, weekOf));
      owed--;
    }
  }
  return due;
}

/** Weeks in teaching order: quarter first, then week number. */
function orderedWeeks() {
  return [...allWeeks()].sort((a, b) => a.quarter - b.quarter || a.n - b.n);
}

/** The distinct courses that have any registered week at all. */
function courseIds() {
  return [...new Set(allWeeks().map((w) => w.course))];
}

/** Weeks of one course, in teaching order. */
function orderedWeeksOf(courseId) {
  return orderedWeeks().filter((w) => w.course === courseId);
}

/**
 * The latest week she has touched. Everything up to and including it counts as
 * work in progress; everything after it has not started.
 *
 * Returns null when she has read nothing at all — a child on day one is not
 * behind on anything, and Friday should say so rather than showing her a list.
 */
export function furthestWeek(lessonsRead, courseId = null) {
  const read = new Set(lessonsRead || []);
  let furthest = null;
  const weeks = courseId ? orderedWeeksOf(courseId) : orderedWeeks();
  for (const w of weeks) {
    if (w.lessons.some((l) => read.has(l))) furthest = w;
  }
  return furthest;
}

/**
 * THE MARKER IS PER COURSE, AND v3.25 IS WHERE THAT STOPPED BEING OPTIONAL.
 *
 * Until The Science Lab was registered in WEEKS there was one course, so one
 * marker was the same thing as one marker per course and the distinction cost
 * nothing. With two courses it is the difference between Friday being useful
 * and Friday being a liar.
 *
 * Herbalism runs sixteen weeks a year; The Science Lab runs eight, in Quarters
 * 1 and 3 only. A single marker sorted on quarter-then-number would read her
 * Herbalism week 5 and conclude she was five weeks into EVERYTHING — so every
 * Science Lab lesson up to that point would appear on Friday as unfinished
 * work, including weeks of a course she had not opened once.
 *
 * That is precisely what the header of this file forbids: nothing nags her
 * about work she was never going to have done. So each course gets its own
 * marker, and a course she has not started produces no debt at all.
 */
export function markersByCourse(lessonsRead) {
  const out = {};
  for (const c of courseIds()) {
    const m = furthestWeek(lessonsRead, c);
    if (m) out[c] = m;
  }
  return out;
}

function isAtOrBefore(week, marker) {
  if (!marker) return false;
  if (marker.course && week.course !== marker.course) return false;
  return week.quarter < marker.quarter || (week.quarter === marker.quarter && week.n <= marker.n);
}

/**
 * Everything still open, in the order she met it.
 *
 * @param lessonsRead    array of lesson ids she has read
 * @param attemptsByTest object keyed by test id -> array of attempts
 * @param projectStatus  object keyed by project id -> { projectId, doneAt, ... }
 * @param lessonReadRows [{ lessonId, firstReadAt }] — for which lessons were read THIS week
 * @param sessionsByCourse scheduledSessionsThisWeek(...) — what the timetable set
 * @param today          the day this is worked out for
 *
 * Lessons come from lessonsDueThisWeek (see the note at the top of this file).
 * Tests and projects keep their own rules below.
 */
export function catchUpList({
  lessonsRead = [],
  attemptsByTest = {},
  projectStatus = {},
  lessonReadRows = [],
  sessionsByCourse = {},
  today = new Date()
} = {}) {
  const read = new Set(lessonsRead);
  const markers = markersByCourse(lessonsRead);
  // The overall marker is still reported, for the one line Friday prints about
  // where she has got to. It is no longer what decides what is owed.
  const marker = furthestWeek(lessonsRead);

  const lessons = lessonsDueThisWeek({ lessonReadRows, sessionsByCourse, today });
  const redo = lessonsToRedo(lessonReadRows, today);
  const firstOwed = firstOwedByCourse(redo, lessons);
  const tests = [];
  const projects = [];

  if (!marker) {
    return { started: false, marker: null, lessons, redo, firstOwed, tests, projects, total: 0 };
  }

  const testCourse = new Map();
  for (const w of orderedWeeks()) {
    testCourse.set(w.id, w.course);
    if (!isAtOrBefore(w, markers[w.course])) continue;
    if (!quarterIsOpen(w.quarter, today)) continue; // Dec 28 2026: held until it opens

    // A weekly test is only owed once every lesson in that week has been read.
    // Offering a test on lessons she has not had is a trick question with extra
    // steps — the same rule the Lessons screen already enforces.
    // Dec 4 2026: a test is owed until it reaches 70% or uses all three tries
    // (weekTestCleared) — sitting it once no longer clears it.
    const weekComplete = w.lessons.length === w.planned && w.lessons.every((l) => read.has(l));
    if (weekComplete && !weekTestCleared(attemptsByTest[w.id])) {
      tests.push({ testId: w.id, course: w.course, quarter: w.quarter, week: w.n, weekTitle: w.title });
    }
  }

  // A project is due against the marker of the course that OWNS it, not against
  // the furthest week of anything she happens to have opened. See PROJECTS_COURSE.
  const projectMarker = markers[PROJECTS_COURSE] || null;
  for (const p of PROJECTS) {
    if (!projectMarker) break;
    const dueMarker = { quarter: p.quarter, n: p.dueWeek };
    const due =
      dueMarker.quarter < projectMarker.quarter ||
      (dueMarker.quarter === projectMarker.quarter && dueMarker.n <= projectMarker.n);
    if (!due) continue;
    // `doneAt` is the field the store persists — a timestamp, not a boolean, so
    // the record says WHEN she finished rather than just that she did. An earlier
    // draft of this line read `.done`, which no writer ever sets, so every project
    // would have stayed on Friday forever no matter how many she finished.
    // check-projects caught it on its first run.
    if (projectStatus[p.id]?.doneAt) continue;
    projects.push(p);
  }

  // The redo shown for a course is the first in COURSE order — the one the
  // lock opens first — while the full list stays oldest first.
  const firstRedo = firstOwedByCourse(redo, []);
  const redoShown = redo.filter((l) => firstRedo[l.course] === l.lessonId);
  return {
    started: true,
    marker: { quarter: marker.quarter, week: marker.n, title: marker.title },
    lessons,
    redo,
    redoNext: { shown: redoShown, more: redo.length - redoShown.length },
    testsNext: nextPerCourse(tests, (t) => testCourse.get(t.testId)),
    projectsNext: nextPerCourse(projects, () => PROJECTS_COURSE),
    firstOwed,
    tests,
    projects,
    total: lessons.length + redo.length + tests.length + projects.length
  };
}

/** True when there is nothing open. Friday should celebrate this, not hide it. */
export function isCaughtUp(args) {
  return catchUpList(args).total === 0;
}

export default catchUpList;

/**
 * THE CATCH-UP CARD ON TODAY (Dec 5 2026). Gigi: "The catchup card should be
 * open daily. It is the weekend and its not open."
 *
 * Catch-Up's own screen was never locked, but Today only offered the card on a
 * Friday with no blocks, and the weekend said "There are no blocks in the day
 * yet" — so on Saturday there was no way in from her day. Now the card is
 * there every day, Monday to Sunday. The one time it stays away is when the
 * day already has the Catch-Up block (Friday's default timetable): that block
 * opens the same screen, and two doors to one room is clutter.
 *
 * @param isoDay           1 = Monday … 7 = Sunday (isoWeekdayOf)
 * @param hasCatchUpBlock  today's blocks include subject 'catchup'
 * @returns { title, text, big } or null
 */
export function catchUpCard(isoDay, hasCatchUpBlock = false) {
  if (hasCatchUpBlock) return null;
  if (isoDay === 5) {
    return {
      title: "It's Friday — a big Finish Up day",
      text: "No new lessons today. Finish anything from this week you haven't gotten to yet.",
      big: true
    };
  }
  if (isoDay === 6 || isoDay === 7) {
    return {
      title: 'No school today — Finish Up is open',
      text: 'If you want to, you can finish a lesson or re-take a test from the week.',
      big: true
    };
  }
  return {
    title: 'Finish Up is open',
    text: 'Anything from earlier you still want to finish or re-take is waiting there.',
    big: false
  };
}
