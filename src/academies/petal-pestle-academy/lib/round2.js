// ---------------------------------------------------------------------------
// ROUND 2 — Quarter 1 and 2 again, taught a new way, from Jan 4 2027.
//
// Gigi, Dec 28 2026: "Should we remove all of qtr3 and qtr 4 back courses and
// start her all over again and have qtr 1 and 2 be qtr 3 and 4 lessons." Every
// course was under 70% in Quarters 1 and 2 (she passed 7 of 64 week tests), so
// from Jan 4 she does Quarter 1 and 2 again as her third and fourth quarters,
// with topic weeks and repetition. The Quarter 3 and 4 lessons move to next
// school year (config/quarterOpens.js, ROUND2_OPENS).
//
// ---- WHAT HAPPENS TO HER FIRST TRY (ROUND 1) ----
//
// Nothing is deleted. From Jan 4, her Quarter 1 and 2 lesson reads, test
// attempts, lesson answers and projects from BEFORE Jan 4 are round 1:
//   · they leave her live progress, so the lessons, tests and projects open
//     again from Week 1;
//   · round 1 test attempts stay in her database and her export, and the
//     Gradebook shows them beside round 2 ("Round 1 / Round 2 side by side");
//   · the first time, a full copy also goes to the recycle bin, and her round 1
//     lesson reads and lesson answers are kept in meta `round1`, because
//     re-reading a lesson writes a new row over the old one.
//
// Grading does not change: 70%, three tries two days apart, newest try counts.
// ---------------------------------------------------------------------------

import { allWeeks } from '../config/assessment.js';
import { PROJECTS } from '../config/projects.js';
import { ROUND2_STARTS, dayKeyFor } from '../config/quarterOpens.js';

export { ROUND2_STARTS };

/** The content quarters that are done again in round 2. */
export const ROUND2_QUARTERS = [1, 2];

/** Is round 2 on, on `day`? */
export function round2On(day = new Date()) {
  return dayKeyFor(day) >= ROUND2_STARTS;
}

const before = (stamp) => Boolean(stamp) && String(stamp).slice(0, 10) < ROUND2_STARTS;

function round2Sets() {
  const lessons = new Set();
  const tests = new Set();
  const courses = new Set();
  for (const w of allWeeks()) {
    courses.add(w.course);
    if (!ROUND2_QUARTERS.includes(w.quarter)) continue;
    tests.add(w.id);
    for (const l of w.lessons) lessons.add(l);
  }
  for (const c of courses) for (const q of ROUND2_QUARTERS) tests.add(`${c}-q${q}-final`);
  const projects = new Set(PROJECTS.filter((p) => ROUND2_QUARTERS.includes(p.quarter)).map((p) => p.id));
  return { lessons, tests, projects };
}

/** Is this attempt round 1 of a Quarter 1/2 test? */
export function isRound1Attempt(a) {
  return Boolean(a) && round2Sets().tests.has(a.testId) && before(a.dayKey || a.at);
}

/**
 * Split her rows into round 2 (live) and round 1 (kept aside).
 * Before ROUND2_STARTS nothing moves: everything is live.
 *
 * @returns { live: {lessonReadRows, attemptRows, projectRows, lessonWork},
 *            round1: same shape }
 */
export function splitRound1({ lessonReadRows = [], attemptRows = [], projectRows = [], lessonWork = {} } = {}, today = new Date()) {
  const none = { lessonReadRows: [], attemptRows: [], projectRows: [], lessonWork: {} };
  if (!round2On(today)) {
    return { live: { lessonReadRows, attemptRows, projectRows, lessonWork }, round1: none };
  }
  const sets = round2Sets();
  const split = (rows, isRound1) => {
    const live = [];
    const old = [];
    for (const r of rows || []) (r && isRound1(r) ? old : live).push(r);
    return [live, old];
  };
  const [reads, reads1] = split(lessonReadRows, (r) => sets.lessons.has(r.lessonId) && before(r.lastReadAt || r.firstReadAt));
  const [attempts, attempts1] = split(attemptRows, (a) => sets.tests.has(a.testId) && before(a.dayKey || a.at));
  const [projects, projects1] = split(projectRows, (p) => sets.projects.has(p.projectId) && before(p.doneAt || p.startedAt || p.updatedAt));
  // Lesson answers carry no date; for a round 1 lesson they go with its read.
  const round1Lessons = new Set(reads1.map((r) => r.lessonId));
  const work = {};
  const work1 = {};
  for (const [id, w] of Object.entries(lessonWork || {})) (round1Lessons.has(id) ? work1 : work)[id] = w;
  return {
    live: { lessonReadRows: reads, attemptRows: attempts, projectRows: projects, lessonWork: work },
    round1: { lessonReadRows: reads1, attemptRows: attempts1, projectRows: projects1, lessonWork: work1 }
  };
}

export const round1Count = (r) =>
  (r?.lessonReadRows?.length || 0) + (r?.attemptRows?.length || 0) + (r?.projectRows?.length || 0) + Object.keys(r?.lessonWork || {}).length;
