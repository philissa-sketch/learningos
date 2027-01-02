/**
 * QUARTER 3 CATCH-UP PLAN (Dec 28, 2026; from Jan 4, 2027).
 *
 * The parent: "He is starting a new quarter. I don't want him to be
 * overwhelmed. I want him to learn." Her one-page schedule gives back work one
 * 30-minute slot (block-cu, Mon-Thu) and keeps it out of everything else.
 *
 *   inOwnBlock  Khan rows that keep their own daily block: unfinished Quarter 2
 *               units come first there, then Quarter 3. Both courses build
 *               unit on unit.
 *   slot        what the catch-up slot serves, in order: the first unfinished
 *               Quarter 2 unit of the first entry that still has one.
 *   then        when the list is done, the slot offers the next lesson in this
 *               subject.
 */
/*
 * SECOND SEMESTER (approved by the parent Jan 1, 2027). The research-based
 * plan keeps the load real: only these Khan courses continue, each in its OWN
 * daily block, unfinished Quarter 2 units first:
 *   math     Quarter 2 units first, then Quarter 3; the plan's pace is
 *            1 unit every 1-2 weeks, never moving on under 80%
 *   reading  about 2 units every 3 weeks
 *   science  about 1 unit every 2 weeks
 * Grammar is no longer a Khan course: it is practised inside his writing
 * (sentence combining beats grammar drills in the research). Social Studies
 * is taught by the app course. The catch-up slot is gone: its time is now
 * Technology, Mon-Thu, so that aerospace and technology both run daily.
 * `skipOnToday` keeps the dropped Khan rows off his day; their records and
 * grades stay.
 */
export const CATCH_UP_PLAN = Object.freeze({
  startsOn: '2027-01-04',
  carryFrom: Object.freeze(['Q2 2026-2027']),
  inOwnBlock: Object.freeze([
    Object.freeze({ subject: 'math' }),
    Object.freeze({ subject: 'reading', strand: 'reading' }),
    Object.freeze({ subject: 'science' })
  ]),
  slot: Object.freeze([]),
  then: null,
  // Unit done only at 80%+; under it, 2 school days of practice on the
  // missed skills, then a retake. Newest score counts. (lib/unitMastery.js)
  mastery: Object.freeze({ passPercent: 80, retakeAfterDays: 2 }),
  // Semester grade (lib/semesterGrade.js): unit tests and exams 50, Friday
  // quizzes 20, written work 20, practice 10. Work before `from` keeps the
  // grades it already has.
  grading: Object.freeze({
    from: '2027-01-04',
    label: 'Semester 2',
    weights: Object.freeze({ tests: 50, quizzes: 20, written: 20, practice: 10 })
  }),
  // Friday 1:30 test and review (block-1r): mixed math review from earlier
  // skills (interleaved practice, Rohrer RCT 62% vs 38%) and the "How would
  // an engineer use this?" sentences.
  friday: Object.freeze({ mathQuestions: 10, promptId: 'w7-engineer-friday' }),
  skipOnToday: Object.freeze([
    Object.freeze({ subject: 'reading', strand: 'language-arts' }),
    Object.freeze({ subject: 'socialStudies' })
  ])
});
