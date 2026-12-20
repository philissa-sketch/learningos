/**
 * LATE WORK, ON REAL DATES. (Dec 20, 2026.)
 *
 * The parent, looking at 21 rows of Past due: she chose "re-date late work,
 * clear leftovers". Late work moves to the winter make-up week (Dec 21-24,
 * see schedule/makeupWeeks.js). The two research papers go to the first two
 * Fridays back, because two papers plus the placement tests do not fit in
 * four days. Red-Tail Angels moves to Q3 at her direction.
 *
 * LATE_WORK_DATES uses the same guard as ASSIGNMENT_CORRECTIONS: a row moves
 * only from the date named in `fromDueDate`. A date she has changed herself
 * is hers and is left alone. `quarter` moves only for an entry that names
 * both `fromQuarter` and `quarter` (Red-Tail Angels, which she moved to Q3);
 * every other grade still counts toward the quarter the work belongs to.
 *
 * These are NOT seed corrections: the seed describes the plan for a new
 * learner, and a new learner has no late work. So they live here, not in
 * ASSIGNMENT_CORRECTIONS (whose dates must match the seed).
 */
export const LATE_WORK_DATES = {
  // Make-up week. Monday is placement tests, so only the 5-minute demo.
  'asg::technology::Q2::2':   { fromDueDate: '2026-12-11', dueDate: '2026-12-21' },
  'asg::science::Q2::1':      { fromDueDate: '2026-12-02', dueDate: '2026-12-22' },
  'asg::aerospace::Q2::2':    { fromDueDate: '2026-12-04', dueDate: '2026-12-23' },
  'asg::reading::Q2::2':      { fromDueDate: '2026-12-11', dueDate: '2026-12-24' },
  // The two research papers: first two Fridays after the break.
  'asg::socialStudies::Q2::2':{ fromDueDate: '2026-12-04', dueDate: '2027-01-08' },
  'asg::writing::Q2::1':      { fromDueDate: '2026-12-18', dueDate: '2027-01-15' },
  // Red-Tail Angels moves to Q3 (parent, Dec 20). Pacing first, report a week later.
  // These two also MOVE QUARTER: she wants them in Q3, listed and graded there.
  'asg::socialStudies::Q1::2':{ fromDueDate: '2026-10-30', dueDate: '2027-02-05', fromQuarter: 'Q1 2026-2027', quarter: 'Q3 2026-2027' },
  'asg::reading::Q1::2':      { fromDueDate: '2026-10-30', dueDate: '2027-02-12', fromQuarter: 'Q1 2026-2027', quarter: 'Q3 2026-2027' }
};

/**
 * Calendar rows that have no assignment record (week-numbered Journal items
 * and garden builds), keyed by the calendar key plannerFeeds gives them.
 *
 *   moveTo   — the row shows on this date instead of its scheduled Friday.
 *   setAside — the row stops showing as Past due. Nothing is deleted: the
 *              project is still in the Journal and can be done any time, and
 *              finishing it still counts.
 */
export const CALENDAR_ADJUSTMENTS = {
  moveTo: {
    'writing::w7-lab-report::w10': '2026-12-22'
  },
  setAside: [
    'writing::sci7-catapult::w14',
    'writing::sci7-satellite-model::w19',
    'writing::tech7-tinkercad-light-and-material::w20',
    'garden-build::gd7-project-self-watering-bucket',
    'garden-build::gd7-project-frost-cover'
  ]
};
