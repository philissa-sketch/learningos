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
export const CATCH_UP_PLAN = Object.freeze({
  startsOn: '2027-01-04',
  carryFrom: Object.freeze(['Q2 2026-2027']),
  inOwnBlock: Object.freeze([
    Object.freeze({ subject: 'math' }),
    Object.freeze({ subject: 'reading', strand: 'language-arts' })
  ]),
  slot: Object.freeze([
    Object.freeze({ subject: 'reading', strand: 'reading', label: 'Reading' }),
    Object.freeze({ subject: 'science', label: 'Science' }),
    Object.freeze({ subject: 'socialStudies', label: 'Social Studies' })
  ]),
  then: Object.freeze({ lessonSubject: 'technology', label: 'Technology' })
});
