/**
 * =============================================================================
 * HAS THIS EXACT TEXT BEEN GRADED BEFORE?
 * =============================================================================
 *
 * WHY THIS EXISTS. (Nov 27, 2026.)
 *
 * Six pieces of writing in one record had been graded twice. Two were copies
 * of a single submission; the other four were the SAME TEXT, character for
 * character, submitted again weeks later — and every one of them scored higher
 * the second time.
 *
 * One of the four had been marked down with the note "Not your writings." Nine
 * weeks later the identical text came back and was given a passing grade. On
 * another, "This isn't an experiment" was followed two days later by a B+ for
 * the same words.
 *
 * Nothing was done wrong at the keyboard. The grading screen shows one entry at
 * a time, and it shows the entry only — so a piece that has been seen and
 * rejected before arrives looking new. The adult is grading cold, against a
 * judgment she made weeks ago that is nowhere on the screen.
 *
 * ---- WHY THIS IS NOT FIXED BY MERGING THE ROWS ----
 *
 * The obvious fix was to widen the import's match key so identical text lands
 * on the existing row instead of beside it. That fix destroys the thing worth
 * keeping. The grade rule for a row that exists on both machines is monotonic
 * by `gradedAt` — the later grade wins — so collapsing the pair would overwrite
 * the earlier mark with the later one. The record of the piece being caught is
 * the earlier mark. Merging deletes exactly the evidence.
 *
 * There is also nothing to merge on: this table is keyed `++id, promptId,
 * completedAt` and carries no sync id, so a resubmission and a second copy of
 * one submission are indistinguishable except by how far apart their timestamps
 * fall. Any key wide enough to catch one catches the other.
 *
 * So no row is touched. Both submissions stay, both grades stay, and the
 * earlier judgment is put on the screen at the moment the later one is being
 * made. The information was always in the record; it was just never in front
 * of the person who needed it.
 *
 * ---- WHAT THIS DOES NOT CLAIM ----
 *
 * It reports that the text is identical. It does not say why, and it must not:
 * a second submission of unchanged work and a duplicate copy of one submission
 * look exactly the same from here, and only a human knows which. So this
 * surfaces a fact and leaves the reading of it alone — the same line the
 * submission's own check-problem count holds.
 */

/**
 * The comparison form of a piece of writing.
 *
 * Whitespace is collapsed and case is dropped, so a line break added on one
 * machine or a capital letter fixed in passing does not make the same text look
 * like different text. Nothing else is normalised: punctuation and wording are
 * the content, and two pieces that differ there are two pieces.
 */
export function textFingerprint(text) {
  return String(text ?? '').replace(/\s+/g, ' ').trim().toLowerCase();
}

/** Same prompt, same text. The identity used throughout this module. */
export function writingIdentity(entry) {
  return `${entry?.promptId ?? ''}::${textFingerprint(entry?.text)}`;
}

/** A graded entry is one carrying a letter. A percentage with no letter is mid-entry. */
function isGraded(entry) {
  return Boolean(entry?.grade);
}

/** Sortable instant for an entry, preferring when it was written. */
function writtenAt(entry) {
  return String(entry?.completedAt || entry?.gradedAt || '');
}

/**
 * A strict total order over entries: when written, then id.
 *
 * The id tiebreak is not decoration. Two copies of ONE submission can carry
 * the identical instant — that is what a duplicated save looks like — and
 * ordering on time alone makes such a pair mutually invisible: neither is
 * earlier than the other, so neither reports the other and the duplicate goes
 * unmentioned. With the tiebreak the lower id is the earlier row and the
 * higher one says so.
 *
 * Being strict is also what keeps an entry from being its own predecessor,
 * without a separate id check to go stale beside it.
 */
function isBefore(a, b) {
  const at = writtenAt(a);
  const bt = writtenAt(b);
  if (at !== bt) return at < bt;
  return Number(a?.id) < Number(b?.id);
}

/**
 * Every EARLIER graded entry carrying this entry's exact text, oldest first.
 *
 * Earlier by when it was WRITTEN, not by when it was graded: the question on
 * the screen is "have I seen these words before", and the answer is about the
 * writing, not about the order the adult happened to work through her queue.
 */
export function priorGradingsOf(entries, entry) {
  if (!entry) return [];
  const identity = writingIdentity(entry);
  return (entries || [])
    .filter(
      (other) =>
        other &&
        isGraded(other) &&
        writingIdentity(other) === identity &&
        isBefore(other, entry)
    )
    .sort((a, b) => (isBefore(a, b) ? -1 : isBefore(b, a) ? 1 : 0));
}

/**
 * Every group of entries sharing one prompt and one text where MORE THAN ONE
 * carries a grade — the whole picture, for a sheet rather than a screen.
 *
 * Groups are returned oldest-first inside, and ordered by their first entry, so
 * a printed list reads in the order the work was done.
 */
export function repeatedTextGroups(entries) {
  const byIdentity = new Map();
  for (const entry of entries || []) {
    if (!entry) continue;
    const identity = writingIdentity(entry);
    if (!byIdentity.has(identity)) byIdentity.set(identity, []);
    byIdentity.get(identity).push(entry);
  }

  const out = [];
  for (const [identity, group] of byIdentity) {
    const graded = group.filter(isGraded);
    if (graded.length < 2) continue;
    const rows = [...group].sort((a, b) => writtenAt(a).localeCompare(writtenAt(b)));
    out.push({
      identity,
      promptId: rows[0].promptId ?? null,
      wordCount: rows[0].wordCount ?? null,
      entries: rows,
      gradedCount: graded.length,
      /**
       * Whether the later grade is the kinder one. Reported as a plain
       * comparison of the two percentages rather than a verdict: a piece can
       * legitimately improve on a second look, and this module is in no
       * position to say which happened.
       */
      roseOnRepeat:
        graded.length >= 2 &&
        Number.isFinite(graded[0]?.gradePercent) &&
        Number.isFinite(graded[graded.length - 1]?.gradePercent) &&
        graded[graded.length - 1].gradePercent > graded[0].gradePercent
    });
  }
  return out.sort((a, b) => writtenAt(a.entries[0]).localeCompare(writtenAt(b.entries[0])));
}
