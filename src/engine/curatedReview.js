// ---------------------------------------------------------------------------
// SPACED REPETITION FOR CURATED LESSONS (Nov 26, 2026)
//
// WHY THIS EXISTS. `reviewSchedule` has worked since August, but only for
// daily-practice generators: `recordLessonResult` writes a schedule row for
// any answer carrying a `templateId`, and curated lesson questions have never
// carried one. The subjects taught by curated lessons are the ones
// ACTIVE subjects taught by the school's own curated lessons, and not one of
// them has ever scheduled a single review.
//
// The Nov 23 export proved it: 50 school days of daily use, `reviewSchedule`
// EMPTY. The parent's stated priority is retention through spaced retrieval —
// "revisiting concepts weeks later, not just at the final exam" — and the
// mechanism to do it was already built and simply never reached.
//
// This module supplies the missing half, and deliberately reuses
// `nextReviewScheduleEntry` rather than writing a second interval ladder.
// Two ladders drift apart; one does not.
//
// ---- WHY THE KEY LOOKS LIKE `lessonId::questionId` ----
//
// Question ids are only unique WITHIN a lesson — every lesson in the
// catalogue has a `q1`. Keying on the question id alone would collapse the
// first question of all 83 lessons into one schedule row. The lesson id makes
// it unique.
//
// `::` is the separator because a generator template id never contains one
// (they are slugs like `add-decimals-1`), so a curated key can never collide
// with a generator key in the same map. `isCuratedReviewKey` is how every
// consumer tells the two apart, and `verify-curated-review.mjs` asserts the
// no-collision property against the real template pool rather than trusting
// this comment.
// ---------------------------------------------------------------------------

export const CURATED_REVIEW_SEPARATOR = '::';

/** Schedule key for one question of one curated lesson. */
export function curatedReviewKey(lessonId, questionId) {
  if (!lessonId || !questionId) return null;
  return `${lessonId}${CURATED_REVIEW_SEPARATOR}${questionId}`;
}

/** True for keys this module owns; false for generator template ids. */
export function isCuratedReviewKey(key) {
  return typeof key === 'string' && key.includes(CURATED_REVIEW_SEPARATOR);
}

/**
 * Split a curated key back into its parts, or null if it is not one.
 *
 * Splits on the FIRST separator only. A lesson id has never contained `::`,
 * but if one ever did, the question id is the part that must stay intact —
 * it is what `answersById` and the result round-trip are keyed on.
 */
export function parseCuratedReviewKey(key) {
  if (!isCuratedReviewKey(key)) return null;
  const at = key.indexOf(CURATED_REVIEW_SEPARATOR);
  const lessonId = key.slice(0, at);
  const questionId = key.slice(at + CURATED_REVIEW_SEPARATOR.length);
  if (!lessonId || !questionId) return null;
  return { lessonId, questionId };
}

/**
 * Every curated question whose review has come due on or before `today`.
 *
 * Generator rows in the same map are ignored — they are served by
 * `generateDailyPracticeSet`, which owns its own due logic and its own
 * subjects. Sorted by due date, oldest first, so the longest-overdue
 * material is what a short set spends its slots on.
 */
export function dueCuratedReviews(reviewSchedule = {}, today) {
  const due = [];
  for (const [key, entry] of Object.entries(reviewSchedule)) {
    // Fast path only. Mutation testing (Nov 26) showed removing this line
    // alone changes nothing, because parseCuratedReviewKey below returns null
    // for a generator id and that is what actually rejects it. Both have to
    // go before a generator row leaks into a review set. Kept because it says
    // the intent at the top of the loop; recorded here so the next person does
    // not mistake it for the guard.
    if (!isCuratedReviewKey(key)) continue;
    if (!entry?.nextDueDate || entry.nextDueDate > today) continue;
    const parsed = parseCuratedReviewKey(key);
    if (!parsed) continue;
    due.push({ key, ...parsed, entry });
  }
  due.sort((a, b) =>
    a.entry.nextDueDate === b.entry.nextDueDate
      ? a.key.localeCompare(b.key)
      : a.entry.nextDueDate.localeCompare(b.entry.nextDueDate)
  );
  return due;
}

/**
 * Build a lesson-shaped review set out of the questions that are due.
 *
 * Returns null when nothing is due, so a caller can render nothing rather
 * than an empty drill.
 *
 * ---- TWO THINGS THAT LOOK LIKE DETAIL AND ARE NOT ----
 *
 * 1. Questions are RENUMBERED `q1..qN` in the set. They have to be: the
 *    Lesson Engine keys answers by `question.id`, and two due questions from
 *    different lessons are both called `q1`. Without renumbering, answering
 *    one would answer the other.
 *
 * 2. Each question therefore carries `reviewKey` — its real identity — so the
 *    result can be scheduled back against the lesson it actually came from.
 *    `scoreLessonAttempt` passes `reviewKey` through for exactly this reason.
 *    Renumbering without it would write every result to the wrong row.
 *
 * A key whose lesson or question no longer exists is skipped rather than
 * failing the set. This is a multi-year curriculum; content gets retitled,
 * re-quartered and archived, and a stale schedule row must not be able to
 * break the review screen years later.
 */
export function buildCuratedReviewSet({
  reviewSchedule = {},
  allLessons = [],
  today,
  count = 8,
  subject = null
} = {}) {
  const byId = new Map(allLessons.map((l) => [l.id, l]));
  const picked = [];

  for (const item of dueCuratedReviews(reviewSchedule, today)) {
    if (picked.length >= count) break;
    const lesson = byId.get(item.lessonId);
    if (!lesson) continue;
    if (subject && lesson.subject !== subject) continue;
    const question = (lesson.questions || []).find((q) => q.id === item.questionId);
    if (!question) continue;
    picked.push({ lesson, question, reviewKey: item.key });
  }

  if (picked.length === 0) return null;

  const subjects = [...new Set(picked.map((p) => p.lesson.subject))];

  return {
    id: `curated-review-${subject || 'all'}-${today}`,
    subject: subjects.length === 1 ? subjects[0] : 'review',
    title: 'Review Drill',
    theme:
      picked.length === 1
        ? 'One question from an earlier lesson, back for review'
        : `${picked.length} questions from earlier lessons, back for review`,
    isPractice: true,
    isCuratedReview: true,
    questions: picked.map((p, i) => ({
      ...p.question,
      id: `q${i + 1}`,
      reviewKey: p.reviewKey,
      sourceLessonId: p.lesson.id,
      sourceLessonTitle: p.lesson.title
    }))
  };
}

/**
 * REVIEW FIRST, WHEN A SUBJECT IS STRUGGLING. (Dec 20, 2026.)
 *
 * After two tries under 80% on the same lesson, his Today row for that
 * subject puts this short drill ahead of the retry: the questions he missed
 * last time (choices reshuffled by the engine), then anything else in that
 * subject due for review, up to `count`. About 10 minutes.
 *
 * Practice, not a test: it never counts toward mastery. Each question keeps
 * its own review key, so answering it also moves its review schedule.
 * Returns null when there is nothing to put in it.
 */
export function buildStruggleReviewSet({ lesson, progress, reviewSchedule = {}, allLessons = [], today, count = 8 } = {}) {
  if (!lesson) return null;
  const missedIds = new Set(progress?.lastMissed || []);
  const own = (lesson.questions || [])
    .filter((q) => missedIds.has(q.id))
    .map((q) => ({ lesson, question: q, reviewKey: curatedReviewKey(lesson.id, q.id) }));
  const picked = [...own];
  const seen = new Set(own.map((p) => p.reviewKey));
  const byId = new Map(allLessons.map((l) => [l.id, l]));
  for (const item of dueCuratedReviews(reviewSchedule, today)) {
    if (picked.length >= count) break;
    if (seen.has(item.key)) continue;
    const src = byId.get(item.lessonId);
    if (!src || src.subject !== lesson.subject) continue;
    const question = (src.questions || []).find((q) => q.id === item.questionId);
    if (!question) continue;
    picked.push({ lesson: src, question, reviewKey: item.key });
    seen.add(item.key);
  }
  if (picked.length === 0) return null;
  return {
    id: `struggle-review-${lesson.id}-${today}`,
    subject: lesson.subject,
    title: `Review first — ${lesson.title}`,
    theme: `${picked.length} question${picked.length === 1 ? '' : 's'} on what you missed, before you try the lesson again`,
    isPractice: true,
    isCuratedReview: true,
    questions: picked.slice(0, count).map((p, i) => ({
      ...p.question,
      id: `q${i + 1}`,
      reviewKey: p.reviewKey,
      sourceLessonId: p.lesson.id,
      sourceLessonTitle: p.lesson.title
    }))
  };
}
