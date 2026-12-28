import { letterToPercent } from './gradeScale.js';

/**
 * =============================================================================
 * A JOURNAL GRADE TRAVELS WHOLE, OR IT TELLS HIM NOTHING. (Dec 28, 2026.)
 * =============================================================================
 *
 * The import copied two fields onto a journal entry both computers already
 * had: the letter and its date. The note, the four scores and the percentage
 * were left behind, so advice on what to fix arrived as a bare letter.
 *
 * Two cases:
 *   1. The incoming grade wins (newer, or there was none): bring the grading
 *      whole. A field the file lacks is cleared, never left over from the
 *      older grade, because old scores under a new letter disagree.
 *   2. The same grading act is already here (same letter, same timestamp) but
 *      lost its note or scores to the old import: fill only the holes.
 *
 * `review` is deliberately NOT carried. It holds comments written for the
 * grown-up; only `gradeNote` is written for the learner.
 *
 * Returns the fields to write, or null when there is nothing to do.
 */
export function writingGradeChanges(local, incoming, incomingWins) {
  if (!local || !incoming || incoming.grade == null) return null;

  if (incomingWins) {
    return {
      grade: incoming.grade,
      gradedAt: incoming.gradedAt ?? null,
      gradePercent: Number.isFinite(incoming.gradePercent)
        ? incoming.gradePercent
        : letterToPercent(incoming.grade),
      rubric: incoming.rubric ?? null,
      gradeNote: incoming.gradeNote ?? null
    };
  }

  const sameGrading = Boolean(incoming.gradedAt)
    && incoming.gradedAt === local.gradedAt
    && incoming.grade === local.grade;
  if (!sameGrading) return null;

  const changes = {};
  if (!local.gradeNote && incoming.gradeNote) changes.gradeNote = incoming.gradeNote;
  if (!local.rubric && incoming.rubric) {
    changes.rubric = incoming.rubric;
    // The percentage came from these scores. The one here was estimated from
    // the letter, so it is replaced only together with them.
    if (Number.isFinite(incoming.gradePercent)) changes.gradePercent = incoming.gradePercent;
  }
  return Object.keys(changes).length > 0 ? changes : null;
}
