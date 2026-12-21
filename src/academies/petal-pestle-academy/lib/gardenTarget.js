// ---------------------------------------------------------------------------
// WHERE A TEST CARD TAKES HER (Dec 21 2026).
//
// Gigi: "When Azianna does her Finish Up, My re-take garden, when she selects
// the card it needs to take her directly to the work that needs to be done."
//
// Before this, a plot opened the course's lesson list and she had to find the
// week, the test and the lessons to re-read herself. A quarter exam plot was
// worse: it did not match a week, so it opened the READING screen.
//
// Now a card goes to the next thing she actually has to do:
//   1. A lesson she must re-read before the re-take (lib/testGate.js) opens
//      that lesson.
//   2. Otherwise the test itself opens (LessonsView `testId`), and if the test
//      cannot start yet (the two-day wait, or three tries used) the course
//      opens with the reason at the top.
//   3. A flower (passed on a re-take) or a rested plot opens the course: there
//      is nothing left to do on it.
//   4. Reading tests open the Reading screen, which already starts the owed
//      reading test or shows the piece to read again.
//
// Pure: plot and records in, a place out, so a check can test it without a
// screen.
// ---------------------------------------------------------------------------

import { weekById } from '../config/assessment.js';
import { lessonsToReReadFirst } from './testGate.js';

const QUARTER_EXAM = /^(.+)-q(\d+)-final$/;

/** Which course test a test id is: { course, quarter, week|null } or null. */
export function courseTestOf(testId) {
  const week = weekById(testId);
  if (week) return { course: week.course, quarter: week.quarter, week };
  const m = QUARTER_EXAM.exec(String(testId || ''));
  if (m) return { course: m[1], quarter: Number(m[2]), week: null };
  return null;
}

/**
 * @param plot  { testId, state } from retakeGarden(), or { testId } for a test to sit
 * @returns { view, course?, lesson?, test? } for HerSchool's navigate()
 */
export function gardenTarget(plot, { attemptsByTest = {}, lessonReads = {} } = {}) {
  const testId = plot?.testId;
  const which = courseTestOf(testId);
  if (!which) return { view: 'readingLesson' };

  if (plot.state === 'bloom' || plot.state === 'rested') {
    return { view: 'lessons', course: which.course };
  }

  // Asked even while the two-day wait is running: re-reading during the wait
  // is the most useful thing she can do with it, and it is what opens the test.
  const reRead = lessonsToReReadFirst(attemptsByTest[testId] || [], lessonReads);
  if (reRead.length) {
    return { view: 'lessons', course: which.course, lesson: reRead[0] };
  }
  return { view: 'lessons', course: which.course, test: testId };
}
