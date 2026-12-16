// ---------------------------------------------------------------------------
// THE PATH — lessons ordered along the school's own stages.
//
// A school built on this kit names its STAGES in the order the work happens in
// real life, and each lesson says which stage it belongs to. A school may
// instead declare PARTS (for example levels of a course); then the path is
// built from parts, in their order, and stages become a label on each lesson.
// pathSpec(school) says which, and every function below takes the result's
// `key` ('stage' or 'part') as its last argument. Subjects are a
// label on a lesson, not the thing the path is built from: two subjects can
// share a stage, and the path reads across them.
//
// There is no calendar anywhere in here. Where a learner is on the path is
// decided by what she has passed, never by what the date is.
//
// Pure functions, no screen and no database, so the check script can call them.
// ---------------------------------------------------------------------------

/** Stage id used for lessons whose stage the school has not declared. */
export const UNPLACED = '__unplaced__';

/** What the path is built from: parts when the school declares them, else stages. */
export function pathSpec(school) {
  const parts = school?.parts || [];
  return parts.length ? { groups: parts, key: 'part' } : { groups: school?.stages || [], key: 'stage' };
}

const byOrder = (a, b) =>
  (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER) ||
  String(a.id).localeCompare(String(b.id));

/**
 * Lessons grouped by stage, stages in the school's order.
 *
 * A lesson naming a stage nobody declared is not dropped: it lands in a final
 * "not yet placed" group, because a lesson that silently vanishes from the path
 * is worse than one that sits in the wrong place where it can be seen.
 *
 * @returns {Array<{ stage: {id,label,blurb?}, lessons: object[] }>}
 */
export function pathOf(stages = [], lessons = [], key = 'stage') {
  const known = new Map(stages.map((s) => [s.id, { stage: s, lessons: [] }]));
  const unplaced = { stage: { id: UNPLACED, label: 'Not yet placed on the path' }, lessons: [] };
  for (const lesson of lessons) {
    if (!lesson || !lesson.id) continue;
    (known.get(lesson[key]) || unplaced).lessons.push(lesson);
  }
  const groups = [...known.values()];
  if (unplaced.lessons.length) groups.push(unplaced);
  for (const g of groups) g.lessons.sort(byOrder);
  return groups;
}

/** Every lesson in path order, flat. */
export function lessonsInPathOrder(stages, lessons, key = 'stage') {
  return pathOf(stages, lessons, key).flatMap((g) => g.lessons);
}

/**
 * The first lesson on the path that is not passed yet, or null when all are.
 * `progress` is { [lessonId]: { passed } }.
 */
export function nextLesson(stages, lessons, progress = {}, key = 'stage') {
  return lessonsInPathOrder(stages, lessons, key).find((l) => !progress[l.id]?.passed) || null;
}

/**
 * Whether a lesson may be opened. Always true unless the school turned
 * `lockAhead` on, and then only lessons up to the next unpassed one open.
 */
export function canOpen(lessonId, stages, lessons, progress, settings, key = 'stage') {
  if (!settings?.lockAhead) return true;
  const ordered = lessonsInPathOrder(stages, lessons, key);
  const next = ordered.findIndex((l) => !progress?.[l.id]?.passed);
  const index = ordered.findIndex((l) => l.id === lessonId);
  return index !== -1 && (next === -1 || index <= next);
}

/** Passed and total, per stage and overall. */
export function pathProgress(stages, lessons, progress = {}, key = 'stage') {
  const groups = pathOf(stages, lessons, key).map((g) => ({
    stageId: g.stage.id,
    passed: g.lessons.filter((l) => progress[l.id]?.passed).length,
    total: g.lessons.length
  }));
  return {
    groups,
    passed: groups.reduce((n, g) => n + g.passed, 0),
    total: groups.reduce((n, g) => n + g.total, 0)
  };
}
