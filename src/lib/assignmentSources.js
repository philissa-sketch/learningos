/**
 * =============================================================================
 * ONE FACT, ONE LINK. WHERE A RESEARCH CLAIM ACTUALLY CAME FROM.
 * =============================================================================
 *
 * WHY THIS EXISTS. (Nov 26, 2026.)
 *
 * A research report came in naming three institutions in its prose and
 * carrying no link, no article title and no date for any of them. One of the
 * three attributions described a kind of document that the named organisation
 * does not publish. Every fact in the report was correct; not one of them
 * could be checked.
 *
 * The record had nowhere to put a source. A research assignment held notes, a
 * rough draft, a finished draft, feedback and a grade — so the assignment
 * asked where the facts came from and the app gave no answer field. Asking a
 * twelve-year-old to show his sources while providing nowhere to show them
 * makes the question an interrogation after the fact instead of part of the
 * work.
 *
 * ---- WHY A FACT IS PAIRED WITH ITS LINK, NOT A BIBLIOGRAPHY AT THE END ----
 *
 * A list of three links at the bottom of a report proves that three pages were
 * opened. It does not say which page any particular sentence came from, which
 * is the only question that matters when a claim turns out to be wrong — and
 * it is also the shape that generated text imitates most easily, because
 * naming plausible institutions is free.
 *
 * Pairing each claim with the link it came from is not free. It is the step
 * that cannot be produced without having actually read something.
 *
 * ---- WHAT THIS DELIBERATELY DOES NOT DO ----
 *
 * It does not fetch the link, check that the page exists, or verify that the
 * page says what the claim says. It cannot, and pretending otherwise would be
 * worse than useless: a green tick next to an unread source is a false
 * assurance aimed at the one person relying on it. A human reads the link.
 * This module's whole job is to make sure there IS one to read.
 */
import { normalizeEvidenceUrl } from './driveLinks.js';

/**
 * Twelve is a ceiling, not a target. It exists so a malformed paste cannot
 * write a thousand rows into a record that travels between two computers as
 * one hand-carried file.
 */
export const MAX_ASSIGNMENT_SOURCES = 12;

/** A claim shorter than this is a label, not something that can be checked. */
export const MIN_CLAIM_CHARS = 10;

/** Collapse whitespace so a claim typed across two lines compares equal. */
export function claimText(input) {
  return String(input ?? '').replace(/\s+/g, ' ').trim();
}

/**
 * Identity of a source row: the claim it supports and the page it came from.
 *
 * NOT the id and NOT the position in the list. A merge between two computers
 * compares these, and a positional or id-based key would make the same source
 * typed on both machines look like two different sources — which is how a
 * record ends up with duplicates of its own contents.
 */
export function sourceKey(source) {
  return `${claimText(source?.claim).toLowerCase()}::${String(source?.url || '').trim().toLowerCase()}`;
}

/**
 * One row, cleaned up, or the reason it cannot be saved.
 *
 * The messages are written to be read by the student, since he is the one who
 * will see them: they say what to do, not what is invalid.
 */
export function normalizeAssignmentSource(entry) {
  const claim = claimText(entry?.claim);
  if (!claim) return { ok: false, error: 'Write the fact this link is for.' };
  if (claim.length < MIN_CLAIM_CHARS) {
    return { ok: false, error: 'Say the fact in a few more words, so it can be checked.' };
  }

  const checked = normalizeEvidenceUrl(entry?.url);
  if (!checked.ok) return { ok: false, error: checked.error };
  if (!checked.url) return { ok: false, error: 'Paste the link you found this on.' };

  return {
    ok: true,
    source: {
      claim,
      url: checked.url,
      // Kept rather than regenerated, so a row that has merely moved up the
      // list does not look newly added when the two machines are compared.
      addedAt: entry?.addedAt || new Date().toISOString()
    }
  };
}

/**
 * A whole list, cleaned up. Returns what can be saved AND what cannot, so the
 * screen can keep a half-finished row on the page instead of discarding it:
 * silently dropping a row he typed is how a source gets lost between the
 * keyboard and the record.
 *
 * Two rows naming the same claim and the same page collapse to one. Two rows
 * naming the same claim with DIFFERENT pages are both kept — a claim confirmed
 * in two places is better evidence, not a mistake.
 */
export function normalizeAssignmentSources(list) {
  const sources = [];
  const errors = [];
  const seen = new Set();

  for (const [index, entry] of (Array.isArray(list) ? list : []).entries()) {
    // A row with nothing in it at all is an empty line on a form, not an
    // error worth shouting about.
    if (!claimText(entry?.claim) && !String(entry?.url || '').trim()) continue;

    const result = normalizeAssignmentSource(entry);
    if (!result.ok) {
      errors.push({ index, error: result.error });
      continue;
    }
    const key = sourceKey(result.source);
    if (seen.has(key)) continue;
    seen.add(key);
    sources.push(result.source);
    if (sources.length >= MAX_ASSIGNMENT_SOURCES) break;
  }

  return { sources, errors };
}

/**
 * Two machines' lists, combined so nothing is lost.
 *
 * A union, never a replacement. The surrounding merge for this record is
 * documented as monotonic — "a tick stays ticked, text is never blanked" —
 * and a source list has to obey the same rule: a page he found on his computer
 * must not disappear because she opened the same assignment on hers.
 *
 * Order is kept stable with the local list first, so her screen does not
 * reshuffle itself after an import.
 */
export function mergeAssignmentSources(mine, theirs) {
  const out = [];
  const seen = new Set();
  for (const source of [...(mine || []), ...(theirs || [])]) {
    const normalized = normalizeAssignmentSource(source);
    if (!normalized.ok) continue;
    const key = sourceKey(normalized.source);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(normalized.source);
  }
  return out.slice(0, MAX_ASSIGNMENT_SOURCES);
}

/**
 * How many DISTINCT pages are behind this work.
 *
 * Counted by page rather than by row because the number is there to answer
 * "did he look in more than one place", and five claims taken from one article
 * is one place. That is not a failing — but it is not three sources either,
 * and the count should not say it is.
 */
export function distinctSourceCount(sources) {
  const hosts = new Set();
  for (const s of sources || []) {
    const url = String(s?.url || '').trim();
    if (!url) continue;
    try {
      hosts.add(new URL(url).toString().toLowerCase());
    } catch {
      /* a row that cannot be parsed is not a page that can be counted */
    }
  }
  return hosts.size;
}
