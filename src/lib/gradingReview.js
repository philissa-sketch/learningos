/**
 * ======================================================================
 * THE WEEKLY GRADING REVIEW. (Dec 20, 2026.)
 * ======================================================================
 *
 * The parent asked for a grader that also checks "if the writing is written
 * correctly about the subject". Rules can count words and capitals; they
 * cannot tell whether a paragraph about lift is right about lift. She chose:
 * every Sunday Claude reads his export, grades the ungraded work on the same
 * rubric plus subject accuracy, and hands back a file. This reads that file.
 *
 * THE GRADES GO IN (changed the same day). First version attached a review
 * and waited for her Save. Her answer, looking at 30 rows on the board:
 * "Is there a way that the grades are entered in once you grade them?" So
 * the import now writes the grade too (after a backup), and the review stays
 * on the row so she can see why and change any grade the normal way. Work
 * she already graded is never touched.
 *
 * File shape (grading-review-YYYY-MM-DD.json):
 *   { kind: 'learningos-grading-review', version: 1, reviewedAt, items: [
 *     { table: 'writingEntries', match: { promptId, completedAt },
 *       rubric: { structure, clarity, detail, mechanics },   1–4 each
 *       accuracy: 1–4, accuracyNote, letter, percent, comment, noteForHim },
 *     { table: 'academicAssignments', match: { slotId } or { title, dueDate },
 *       accuracy, accuracyNote, letter, percent, comment, noteForHim } ] }
 */
export const REVIEW_KIND = 'learningos-grading-review';
const TABLES = new Set(['writingEntries', 'academicAssignments', 'selfExplanations']);
const LETTER = /^(A\+|A|A-|B\+|B|B-|C\+|C|C-|D\+|D|D-|F)$/;

const score = (n) => (Number.isInteger(n) && n >= 1 && n <= 4 ? n : null);
const text = (s, max = 1200) => (typeof s === 'string' && s.trim() ? s.trim().slice(0, max) : null);

export function isReviewFile(data) {
  return Boolean(data && data.kind === REVIEW_KIND && Array.isArray(data.items));
}

/** One item, cleaned. Anything malformed comes back null and is skipped. */
export function cleanItem(item, reviewedAt) {
  if (!item || !TABLES.has(item.table) || !item.match || typeof item.match !== 'object') return null;
  const letter = typeof item.letter === 'string' && LETTER.test(item.letter.trim()) ? item.letter.trim() : null;
  // A reopen (late work back on his list, no grade) is assignments only.
  const reopen = item.reopen === true && item.table === 'academicAssignments';
  if (!letter && !reopen) return null;
  const review = {
    letter: reopen ? null : letter,
    reopen,
    percent: Number.isFinite(item.percent) ? Math.max(0, Math.min(100, Math.round(item.percent))) : null,
    accuracy: score(item.accuracy),
    accuracyNote: text(item.accuracyNote),
    comment: text(item.comment),
    noteForHim: text(item.noteForHim, 400),
    reviewedAt: typeof reviewedAt === 'string' ? reviewedAt : null
  };
  if (item.table === 'writingEntries' && item.rubric) {
    const r = Object.fromEntries(['structure', 'clarity', 'detail', 'mechanics'].map((k) => [k, score(item.rubric[k])]));
    if (Object.values(r).every((v) => v !== null)) review.rubric = r;
  }
  return { table: item.table, match: item.match, review };
}

function matches(row, match) {
  if (match.syncId) return row.syncId === match.syncId;
  if (match.slotId) return row.slotId === match.slotId;
  if (match.lessonId && match.completedAt) return row.lessonId === match.lessonId && row.completedAt === match.completedAt;
  if (match.promptId && match.completedAt) return row.promptId === match.promptId && row.completedAt === match.completedAt;
  if (match.title && match.dueDate) return row.title === match.title && row.dueDate === match.dueDate;
  return false;
}

/**
 * What an import would do, without doing it. Graded rows are left alone:
 * a review is for work she has not graded yet.
 */
export function planReviewImport(data, { writingEntries = [], academicAssignments = [], selfExplanations = [] } = {}) {
  const plan = { attach: [], alreadyGraded: 0, notFound: 0, skipped: 0 };
  if (!isReviewFile(data)) return plan;
  for (const raw of data.items) {
    const item = cleanItem(raw, data.reviewedAt);
    if (!item) { plan.skipped += 1; continue; }
    const rows = item.table === 'writingEntries' ? writingEntries
      : item.table === 'selfExplanations' ? selfExplanations : academicAssignments;
    const row = rows.find((r) => !r.deletedAt && matches(r, item.match));
    if (!row) { plan.notFound += 1; continue; }
    // A reopen may undo an F that an earlier review file entered (row.review
    // marks it as ours); a grade she gave herself is never touched.
    if (row.grade != null && !(item.review.reopen && row.review)) { plan.alreadyGraded += 1; continue; }
    plan.attach.push({ table: item.table, id: row.id, review: item.review });
  }
  return plan;
}
