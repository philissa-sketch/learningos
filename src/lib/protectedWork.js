/**
 * ---- AN AUTOMATIC REPAIR MAY NEVER DELETE A LEARNER'S WORK ----  (Dec 20, 2026)
 *
 * WHY THIS EXISTS. The parent, Dec 20: "I have made so many changes and I
 * believe work went missing during audits, change of schedule, trying to
 * figure out how to balance the school work. What can we do for that not to
 * happen again?"
 *
 * It had happened before. On Sept 28 a duplicate clean-up on hydrate deleted
 * rows holding her grades (verify-dedupe-keeps-work.mjs). Since then every new
 * clean-up has written its own `!a.completed` guard by hand — some check
 * `grade`, some `completedAt`, some only `completed`. One forgotten field in
 * one future clean-up and graded work is gone again, silently, on the next
 * page load, and the auto-backup overwrites "latest" five minutes later.
 *
 * So there is now ONE door. Every delete that the app makes on its own (in
 * hydrate, in a migration, in a de-duplication) goes through
 * `autoRepairDelete`. It:
 *
 *   1. refuses to delete any row that carries work (see PROTECTED_FIELDS),
 *      unless it is a duplicate whose surviving copy already holds every
 *      piece of that work;
 *   2. copies every row it does delete into the recycle bin first
 *      (lib/recycleBin.js), so even a correct delete can be undone;
 *   3. reports what it kept, so a skipped row is visible, not silent.
 *
 * A row it refuses to delete stays on disk. The worst case is a harmless
 * leftover row on a list, never a grade that exists nowhere.
 *
 * scripts/verify-auto-delete-guard.mjs fails the build if hydrate() calls a
 * delete…Record function directly instead of coming through here.
 */
import { addToRecycleBin } from './recycleBin.js';

/**
 * Fields that mean "a learner or a parent put work into this row".
 * Any one of them being set makes the row protected.
 *
 * `notes` is deliberately NOT here: the seeded field-trip library ships a
 * `notes` text on every one of its 2,570 rows, so it says nothing about
 * whether a person did anything.
 */
export const PROTECTED_FIELDS = Object.freeze([
  'completed',
  'completedAt',
  'grade',
  'gradePercent',
  'gradeRaw',
  'gradedAt',
  'score',
  'scorePercent',
  'rubricScore',
  'rubricScores',
  'feedback',
  'submittedAt',
  'startedAt',
  'milestones',
  'answers',
  'response',
  'text',
  'body',
  'reflection'
]);

const DONE_STATUSES = new Set(['completed', 'complete', 'done', 'graded', 'submitted', 'in-progress', 'started']);

function hasValue(v) {
  if (v == null || v === false || v === '') return false;
  if (Array.isArray(v)) return v.length > 0;
  if (typeof v === 'object') return Object.keys(v).length > 0;
  if (typeof v === 'string') return v.trim().length > 0;
  return true;
}

/** The protected fields this row actually carries. */
export function workFieldsOf(row) {
  if (!row || typeof row !== 'object') return [];
  const found = PROTECTED_FIELDS.filter((f) => hasValue(row[f]));
  if (typeof row.status === 'string' && DONE_STATUSES.has(row.status.toLowerCase())) found.push('status');
  return found;
}

/** True when deleting this row could lose something a person did. */
export function isProtectedWork(row) {
  return workFieldsOf(row).length > 0;
}

/**
 * Pure planning step, tested directly.
 *
 * @param {object}   o
 * @param {Array}    o.ids        ids the caller wants deleted
 * @param {Array}    o.rows       the table's rows BEFORE the clean-up
 * @param {Array}   [o.survivors] rows that will remain (de-duplication only)
 * @param {Function}[o.keyOf]     row -> duplicate key (de-duplication only)
 * @returns {{ remove: Array, keep: Array<{id, reason, fields}> }}
 */
export function planAutoDelete({ ids = [], rows = [], survivors = null, keyOf = null } = {}) {
  const byId = new Map(rows.map((r) => [r?.id, r]));
  const doomedIds = new Set(ids);
  const survivorByKey = new Map();
  if (keyOf && survivors) {
    for (const s of survivors) {
      if (!s || doomedIds.has(s.id)) continue;
      const k = keyOf(s);
      if (k != null && !survivorByKey.has(k)) survivorByKey.set(k, s);
    }
  }

  const remove = [];
  const keep = [];
  for (const id of new Set(ids)) {
    const row = byId.get(id);
    if (!row) {
      // Not in the caller's list: we cannot see what it holds, so we do not touch it.
      keep.push({ id, reason: 'unseen', fields: [] });
      continue;
    }
    const fields = workFieldsOf(row);
    if (fields.length === 0) {
      remove.push(row);
      continue;
    }
    if (keyOf && survivors) {
      const keeper = survivorByKey.get(keyOf(row));
      const missing = keeper ? fields.filter((f) => f !== 'status' && !hasValue(keeper[f])) : fields;
      const sameGrade = !keeper || row.grade == null || keeper.grade == null || String(row.grade) === String(keeper.grade);
      if (keeper && missing.length === 0 && sameGrade) {
        remove.push(row);
        continue;
      }
      keep.push({ id, reason: keeper ? 'duplicate-holds-more' : 'no-surviving-copy', fields });
      continue;
    }
    keep.push({ id, reason: 'carries-work', fields });
  }
  return { remove, keep };
}

/**
 * The one door for deletes the app makes on its own.
 *
 * @param {object}   o
 * @param {string}   o.label      plain-words name of the clean-up, for the recycle bin
 * @param {string}  [o.table]     table name, for the recycle bin
 * @param {Array}    o.ids
 * @param {Array}    o.rows
 * @param {Array}   [o.survivors]
 * @param {Function}[o.keyOf]
 * @param {Function} o.remove     id -> Promise (the db.js delete…Record function)
 * @returns {Promise<{ deleted: Array, kept: Array }>}  deleted = ids actually removed
 */
export async function autoRepairDelete({ label, table = '', ids, rows, survivors, keyOf, remove }) {
  if (typeof remove !== 'function') throw new Error(`autoRepairDelete("${label}"): remove must be a function`);
  const plan = planAutoDelete({ ids, rows, survivors, keyOf });
  if (plan.remove.length > 0) {
    await addToRecycleBin(plan.remove.map((row) => ({ label, table, row })));
    await Promise.all(plan.remove.map((row) => remove(row.id)));
  }
  if (plan.keep.length > 0 && typeof console !== 'undefined') {
    console.warn(`[LearningOS] "${label}" left ${plan.keep.length} row(s) in place because they hold work:`, plan.keep);
  }
  return { deleted: plan.remove.map((r) => r.id), kept: plan.keep };
}
