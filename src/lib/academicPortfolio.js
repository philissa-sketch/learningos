import { comparePortfolioNewestFirst } from './academicOrder.js';

/**
 * Academic Success Center — Portfolio aggregation (PROJECT_PLAN.md
 * Part 9, "Portfolio Integration").
 *
 * Part 9 asks for ONE place where every completed piece of academic work
 * lives. Three real sources already exist in this app and none of them
 * is being replaced or migrated here — this only reads them:
 *
 *   1. `writingEntries` — the Writing Journal. Covers writing skill
 *      prompts, recurring writing projects, hands-on Aerospace projects,
 *      AND Science experiments, because all four log into that one table
 *      via WritingPromptEngine (confirmed in useAppStore's
 *      getWritingJournalSummary, which had to be fixed for exactly this
 *      reason). Titles are resolved against all three content pools.
 *   2. `academicAssignments` — completed Academic Success Center
 *      assignments (book reports, research papers, presentations,
 *      portfolio entries).
 *   3. `portfolio` — the Parent Dashboard's hand-logged project entries,
 *      which predate this Center and stay exactly where they are.
 *
 * Pure function, no store access, so it can be unit-tested and so
 * components call it against reactively-selected state instead of
 * through a Zustand getter — a getter's reference never changes, so it
 * won't re-render when the underlying data does (a real bug this
 * project already hit, see schoolQuarter.js's groupByQuarter comment).
 */

/**
 * ORDER LIVES IN lib/academicOrder.js. (Aug 16, 2026.)
 *
 * What used to be here was a `sortKey` that returned the stored string
 * unchanged, under a comment promising it compared "their first 10
 * characters." It never sliced. Two shapes go into this list — a bare local
 * 'YYYY-MM-DD' from hand-logged rows, a full UTC ISO timestamp from writing
 * entries and assignments — so comparing them raw meant a piece finished after
 * 8pm Eastern sorted under TOMORROW while its own card, which converts back to
 * local to display, printed today. It appeared above rows whose visible date
 * was later than its own.
 *
 * comparePortfolioNewestFirst converts to a local day first, so the day a row
 * sorts by is the day it shows.
 */

export function buildAcademicPortfolio({
  writingEntries = [],
  academicAssignments = [],
  portfolio = [],
  promptPools = []
}) {
  const titleById = new Map();
  const subjectById = new Map();
  const categoryById = new Map();
  for (const pool of promptPools) {
    for (const item of pool) {
      titleById.set(item.id, item.title);
      if (item.subject) subjectById.set(item.id, item.subject);
      if (item.category) categoryById.set(item.id, item.category);
    }
  }

  const items = [];

  for (const entry of writingEntries) {
    const category = categoryById.get(entry.promptId);
    items.push({
      key: `writing::${entry.id}`,
      source: 'writing-journal',
      // Carried so a consumer can tell WHICH pool resolved this row. The
      // records packet summarises the daily drills instead of listing
      // thirty-four of them, and the id is the only honest way to spot one
      // (Nov 30, 2026).
      promptId: entry.promptId,
      sourceLabel:
        category === 'experiment' ? 'Project / Experiment' : category === 'project' ? 'Journal Project' : 'Writing',
      title: titleById.get(entry.promptId) || entry.promptId,
      subject: subjectById.get(entry.promptId) || null,
      completedAt: entry.completedAt,
      grade: entry.grade ?? null,
      detail: entry.wordCount ? `${entry.wordCount} words` : null
    });
  }

  for (const assignment of academicAssignments) {
    if (assignment.status !== 'completed' || !assignment.title) continue;
    items.push({
      key: `academic::${assignment.id}`,
      source: 'academic-success-center',
      sourceLabel: assignment.type,
      title: assignment.title,
      subject: assignment.subject,
      completedAt: assignment.completedAt,
      grade: assignment.grade ?? null,
      detail: assignment.quarter || null,
      // Part 9 asks the portfolio to hold reflections, not just titles —
      // in June this is the part that's actually worth reading back.
      reflection: assignment.reflection || null
    });
  }

  for (const entry of portfolio) {
    items.push({
      key: `portfolio::${entry.id}`,
      source: 'logged-project',
      sourceLabel: 'Logged Project',
      title: entry.title,
      subject: entry.subject || null,
      /**
       * `dateCompleted` is the real column (db.js: `portfolio: '++id, dateCompleted'`),
       * and `completedAt` is the fallback for a row that arrived from the other
       * computer's export or from an older build. Both are needed: dropping the
       * fallback made every legacy row read "no date", which is the Aug 13, 2026
       * bug in a new place. verify-field-trip-records holds this line.
       */
      completedAt: entry.dateCompleted || entry.completedAt,
      grade: null,
      /**
       * The reflection goes in `reflection`, NOT in `detail` (Nov 30, 2026).
       *
       * It used to be put in `detail`, which was invisible while this builder
       * only fed the Portfolio screen -- the screen prints both fields. The
       * records packet labels the reflection ("Reflection: ...") and prints
       * `detail` plainly, so leaving it in `detail` dropped the label from every
       * field trip in the packet, and setting BOTH printed it twice.
       */
      reflection: entry.reflection || null,
      detail: null,
      // Carried so the records packet can still print "File: <link>" for a row
      // she filed with one. Nov 30, 2026 -- the packet reads this builder now.
      driveUrl: entry.driveUrl || null
    });
  }

  return items.sort(comparePortfolioNewestFirst);
}

/**
 * Reading history for the Book Library view. The Parent Dashboard's
 * Reading Log predates this Center and keeps its own rows (title,
 * author, amount, unit, date); rather than migrating or duplicating
 * them, the Library shows each book's matching log entries underneath
 * it, and everything that doesn't match a book in the library is
 * returned separately so no logged reading silently disappears.
 *
 * Matching is on normalized title only — the Reading Log has no book id
 * and never will retroactively, so title is the only honest join. Author
 * is deliberately NOT part of the match, since the same book is often
 * logged with and without an author.
 */
/**
 * ---- THE LOG AND THE LIBRARY DO NOT SPELL A BOOK THE SAME WAY (Nov 30, 2026) ----
 *
 * An audit of the current export found nine reading-log rows and NOT ONE of
 * them joined to a book. Trim-and-lowercase was not wrong, it was incomplete.
 *
 * A reading-log row is written from whatever title the thing he ticked carries,
 * and the thing he ticks is a Reading Assignment, whose title is the book plus
 * a pacing note:
 *
 *   log:     "A Long Walk to Water — weekly chapter pacing"
 *   library: "A Long Walk to Water"
 *
 * — the assignment titles in data/academicSuccessCenter/placeholders.js, and
 * the same string documented in lib/bookSwap.js. One of them carries two
 * suffixes ("Chasing Space: Young Readers' Edition — Leland Melvin — weekly
 * pacing"), so the cut is at the FIRST separator, not the last.
 *
 * ---- WHY ONLY A SPACED DASH, AND NOTHING CLEVERER ----
 *
 * The separator must be one a real title never contains. Checked against the
 * twenty books actually in her library: none holds a spaced em dash, a spaced
 * en dash, or a spaced hyphen. Hyphens and colons appear INSIDE real titles
 * ("Red-Tail Angels: The Story of…"), which is exactly why the plain hyphen is
 * not a separator here and the colon is left alone.
 *
 * No fuzzy matching, no prefix or containment fallback. A wrong join files his
 * reading under the wrong book, which is worse than leaving a row unmatched
 * where `matchReadingLogToBooks` already reports it. Rows that still do not
 * join are rows whose book is not in the library, and that is hers to add, not
 * this function's to guess.
 *
 * EXPORTED because the store's "and the library learns he has opened it"
 * promotion (useAppStore.logBookReading) ran its own trim-and-lowercase copy
 * and therefore never promoted a suffixed title off not-started. Two copies of
 * a join rule is one too many.
 */
const TITLE_SUFFIX = /\s[\u2014\u2013]\s.*$/;

export function normalizeBookTitle(title) {
  return (title || '').trim().replace(TITLE_SUFFIX, '').trim().toLowerCase();
}

export function matchReadingLogToBooks(books = [], readingLog = []) {
  const byTitle = new Map();
  for (const book of books) {
    const key = normalizeBookTitle(book.title);
    if (!key) continue;
    if (!byTitle.has(key)) byTitle.set(key, []);
    byTitle.get(key).push(book);
  }

  const logByBookId = new Map();
  const unmatched = [];
  for (const entry of readingLog) {
    const matches = byTitle.get(normalizeBookTitle(entry.title));
    if (!matches || matches.length === 0) {
      unmatched.push(entry);
      continue;
    }
    // A title can legitimately appear as a slot in more than one subject
    // (e.g. an aerospace biography also assigned for Social Studies).
    // Showing the log entry under each is correct — it's the same real
    // reading session, surfaced everywhere it counts, not duplicated data.
    for (const book of matches) {
      if (!logByBookId.has(book.id)) logByBookId.set(book.id, []);
      logByBookId.get(book.id).push(entry);
    }
  }

  return { logByBookId, unmatched };
}
