// ---------------------------------------------------------------------------
// THE KIT'S RECORDS — what is kept, and how it is read and written.
//
// The kit does NOT open a database itself. Each school opens its own, from a
// file in its own folder (src/academies/<id>/db/db.js), under its own name, and
// hands the kit a function that returns that connection. That is the
// platform's rule for a school with its own records — the connection lives in
// the school's folder, so no two schools can ever share one — and the kit
// keeps it rather than working around it.
//
// What the kit owns is the SHAPE: the tables, their versions, and the helpers
// below. So a school's db file is a few lines, and every kit school stores its
// records the same way.
//
// ---- WHERE THE CASE NOTES LIVE ----
//
// In the school's database, in this browser, on this computer — and nowhere
// else. They are not in the project's files and are never uploaded with the
// code. The export below is the only way they leave, and only when the learner
// presses it.
// ---------------------------------------------------------------------------

/**
 * Table definitions, oldest first. A change is a NEW entry at the end, never an
 * edit to an old one — an edited old version is how saved records go missing.
 */
export const KIT_SCHEMA = Object.freeze([
  Object.freeze({
    progress: 'lessonId, lastAt',
    review: 'questionId, dueOn, lessonId',
    attempts: '++id, lessonId, at',
    caseNotes: 'id, at, stage',
    meta: 'key'
  })
]);

/** Every table, for export. Keep in step with the newest version. */
export const KIT_TABLES = Object.freeze(Object.keys(KIT_SCHEMA[KIT_SCHEMA.length - 1]));

/** Declare every kit version on a school's new connection. */
export function applyKitSchema(conn) {
  KIT_SCHEMA.forEach((stores, i) => conn.version(i + 1).stores(stores));
  return conn;
}

const asMap = (rows, key) => Object.fromEntries(rows.map((r) => [r[key], r]));

/**
 * The read and write helpers, bound to one school's connection.
 *
 * @param open  () => the school's open connection. Called on every use, never
 *              here, so nothing is opened until a screen asks.
 * @param schoolId  the school's id, written into the backup file
 */
export function makeRecords(open, schoolId) {
  return Object.freeze({
    /** Everything the screens need, in one read. */
    async loadAll() {
      const conn = open();
      const [progress, review, caseNotes, lastVisitRow, mixedRow, mockRow] = await Promise.all([
        conn.progress.toArray(),
        conn.review.toArray(),
        conn.caseNotes.orderBy('at').reverse().toArray(),
        conn.meta.get('lastVisit'),
        conn.meta.get('mixedHistory'),
        conn.meta.get('mockHistory')
      ]);
      return {
        progress: asMap(progress, 'lessonId'),
        review,
        caseNotes,
        lastVisit: lastVisitRow?.value || null,
        mixedHistory: Array.isArray(mixedRow?.value) ? mixedRow.value : [],
        mockHistory: Array.isArray(mockRow?.value) ? mockRow.value : []
      };
    },

    async setLastVisit(dayKey) {
      await open().meta.put({ key: 'lastVisit', value: dayKey });
    },

    /**
     * One finished check. Progress keeps the BEST score and stays passed once
     * passed — a weaker later attempt never un-passes a lesson.
     */
    async recordCheck({ lessonId, score, passed, answers, reviewItems, at }) {
      const conn = open();
      await conn.transaction('rw', conn.progress, conn.attempts, conn.review, async () => {
        const prior = await conn.progress.get(lessonId);
        await conn.progress.put({
          lessonId,
          passed: Boolean(prior?.passed || passed),
          bestScore: Math.max(prior?.bestScore ?? 0, score),
          attempts: (prior?.attempts || 0) + 1,
          lastAt: at
        });
        await conn.attempts.add({ lessonId, score, passed, answers, at });
        if (reviewItems?.length) await conn.review.bulkPut(reviewItems);
      });
    },

    /**
     * One finished weekly mixed review, added to the list in `meta`. Never
     * replaces an earlier result; the list only grows.
     */
    async addMixedResult({ on, right, total, at }) {
      const conn = open();
      await conn.transaction('rw', conn.meta, async () => {
        const row = await conn.meta.get('mixedHistory');
        const list = Array.isArray(row?.value) ? row.value : [];
        await conn.meta.put({ key: 'mixedHistory', value: [...list, { on, right, total, at }] });
      });
    },

    /** The practice exam in progress, or null. Saved after every answer. */
    async mockInProgress() {
      const row = await open().meta.get('mockInProgress');
      return row?.value || null;
    },

    async saveMockInProgress(state) {
      await open().meta.put({ key: 'mockInProgress', value: state });
    },

    /**
     * A finished practice exam: its result is added to the history (which
     * only grows), its answers move each question on the review schedule, and
     * the in-progress copy is cleared — all in one step, so nothing is half-saved.
     */
    async finishMock(result, reviewItems) {
      const conn = open();
      await conn.transaction('rw', conn.meta, conn.review, async () => {
        const row = await conn.meta.get('mockHistory');
        const list = Array.isArray(row?.value) ? row.value : [];
        await conn.meta.put({ key: 'mockHistory', value: [...list, result] });
        if (reviewItems?.length) await conn.review.bulkPut(reviewItems);
        await conn.meta.put({ key: 'mockInProgress', value: null });
      });
    },

    async saveReviewItems(items) {
      if (items?.length) await open().review.bulkPut(items);
    },

    /** The learner's own "Read more" links for one lesson. */
    async lessonLinks(lessonId) {
      const row = await open().meta.get(`links:${lessonId}`);
      return Array.isArray(row?.value) ? row.value : [];
    },

    async setLessonLinks(lessonId, links) {
      await open().meta.put({ key: `links:${lessonId}`, value: links });
    },

    async saveCaseNote(note) {
      await open().caseNotes.put(note);
    },

    async deleteCaseNote(id) {
      await open().caseNotes.delete(id);
    },

    /** Every table as plain data, for the learner's own backup file. */
    async exportAll() {
      const conn = open();
      const out = { kind: 'self-study-backup', version: KIT_SCHEMA.length, school: schoolId, exportedAt: new Date().toISOString(), tables: {} };
      for (const t of KIT_TABLES) out.tables[t] = await conn[t].toArray();
      return out;
    }
  });
}
