// ---------------------------------------------------------------------------
// QUARTER 3 STARTS OVER ON JAN 4 (Dec 28 2026).
//
// Gigi: "Quarter 3 has a lot of work that was already completed. I will like
// all of them to be undone and ungraded and she starts over Jan 4th. Grades
// that she already received for qtr 1 and 2 stays."
//
// Azianna reached Herbalism Quarter 3 early through Finish Up (see
// config/quarterOpens.js). By Dec 28 she had read 18 Herbalism Q3 lessons, sat
// 4 Q3 week tests (25, 13, 63, 50) and had two Q3 projects marked done on
// Dec 11.
//
// HOW "UNDONE" IS DONE: SET ASIDE, NEVER DELETED.
// Every Quarter 3 and 4 row dated before the day Quarter 3 opens is left out
// of what the app loads (hydrate), so it does not count anywhere: not done,
// not graded, not owed, not in the garden. The rows stay in her database and
// in her export, and the first time this runs a copy also goes to the recycle
// bin. Quarter 1 and 2 rows are never touched. Work she does in Quarter 3 on
// or after Jan 4 is dated on or after it, so it counts normally.
//
// Pure: rows in, { kept, setAside } out, so a check can test it without a
// browser.
// ---------------------------------------------------------------------------

import { allWeeks } from '../config/assessment.js';
import { PROJECTS } from '../config/projects.js';
import { QUARTER_OPENS } from '../config/quarterOpens.js';
import { bankItemById } from '../data/assessments/appBank.js';

export const RESTART_FROM_QUARTER = 3;
export const RESTART_ON = QUARTER_OPENS[RESTART_FROM_QUARTER]; // '2027-01-04'

const isLater = (q) => Number(q) >= RESTART_FROM_QUARTER;
const before = (stamp) => Boolean(stamp) && String(stamp).slice(0, 10) < RESTART_ON;

function heldSets() {
  const lessons = new Set();
  const tests = new Set();
  const courses = new Set();
  for (const w of allWeeks()) {
    courses.add(w.course);
    if (!isLater(w.quarter)) continue;
    tests.add(w.id);
    for (const l of w.lessons) lessons.add(l);
  }
  for (const c of courses) for (let q = RESTART_FROM_QUARTER; q <= 4; q++) tests.add(`${c}-q${q}-final`);
  const projects = new Set(PROJECTS.filter((p) => isLater(p.quarter)).map((p) => p.id));
  return { lessons, tests, projects };
}

/** The lesson a review question belongs to, from the question bank. */
const lessonOfQuestion = (qid) => bankItemById(qid)?.lesson || String(qid || '').replace(/-q\d+$/, '');

/**
 * @returns { kept: {lessonReadRows, attemptRows, reviewRows, projectRows},
 *            setAside: same shape, the early Quarter 3+ rows }
 */
export function setAsideEarlyLaterQuarters({ lessonReadRows = [], attemptRows = [], reviewRows = [], projectRows = [] } = {}) {
  const held = heldSets();
  const split = (rows, isEarly) => {
    const kept = [];
    const aside = [];
    for (const r of rows || []) (r && isEarly(r) ? aside : kept).push(r);
    return [kept, aside];
  };
  const [reads, readsAside] = split(lessonReadRows, (r) => held.lessons.has(r.lessonId) && before(r.lastReadAt || r.firstReadAt));
  const [attempts, attemptsAside] = split(attemptRows, (a) => held.tests.has(a.testId) && before(a.dayKey || a.at));
  const [reviews, reviewsAside] = split(reviewRows, (r) => held.lessons.has(lessonOfQuestion(r.questionId)) && (!r.lastSeen || before(r.lastSeen)));
  const [projects, projectsAside] = split(projectRows, (p) => held.projects.has(p.projectId) && before(p.doneAt || p.startedAt));
  return {
    kept: { lessonReadRows: reads, attemptRows: attempts, reviewRows: reviews, projectRows: projects },
    setAside: { lessonReadRows: readsAside, attemptRows: attemptsAside, reviewRows: reviewsAside, projectRows: projectsAside }
  };
}

export const setAsideCount = (s) =>
  (s?.lessonReadRows?.length || 0) + (s?.attemptRows?.length || 0) + (s?.reviewRows?.length || 0) + (s?.projectRows?.length || 0);
