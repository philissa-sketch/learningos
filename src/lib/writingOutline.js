// ---------------------------------------------------------------------------
// WRITE INTO THE SHAPE, NOT TOWARDS IT. (Dec 20, 2026.)
//
// The Dec 20 audit: structured technical forms (lab report, research report,
// design documentation, mission report, observation) scored below 80% nine
// times in thirty-two; daily writing six in forty-three. The lesson card
// already names each part — and he still turned in one undivided block,
// because naming a part above the box is not the same as having it IN the box.
//
// Two small things, both opt-in per lesson (`outline: true`):
//   1. "Start with the outline" drops the part headings into an EMPTY box.
//      Never into a box with words in it — it must not be a way to lose work.
//   2. A live checklist under the box: which parts are there, which still
//      need writing. Advisory only. It never blocks saving; a grown-up grades.
//
// Pure functions so scripts/verify-writing-outline.mjs can test them.
// ---------------------------------------------------------------------------

/** Words under a heading before the section counts as written. */
export const SECTION_MIN_WORDS = 8;

/** The text the outline button inserts: each part name as a heading line. */
export function outlineText(parts = []) {
  return parts.map((p) => `${p.name}:\n`).join('\n');
}

function escapeRe(s) {
  return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * True when a line is the heading for a part: the part's name alone, or the
 * name followed by a colon (writing may continue on the same line). Case and
 * leading markers like "1." "#" "-" are ignored.
 */
function isHeading(line, name) {
  const l = String(line).trim().replace(/^(?:#+|\d+[.)]|[-*•])\s*/, '');
  if (!name) return false;
  return new RegExp(`^${escapeRe(name.trim())}\\s*(?::|$)`, 'i').test(l);
}

/**
 * For each part: { name, present, words, done }.
 * present = its heading line is in the text; done = present and at least
 * SECTION_MIN_WORDS words sit between it and the next heading.
 */
export function outlineStatus(text = '', parts = []) {
  const lines = String(text).split(/\r?\n/);
  const at = parts.map((p) => lines.findIndex((ln) => isHeading(ln, p.name)));
  return parts.map((p, i) => {
    const start = at[i];
    if (start < 0) return { name: p.name, present: false, words: 0, done: false };
    const nexts = at.filter((x) => x > start);
    const end = nexts.length ? Math.min(...nexts) : lines.length;
    const head = lines[start];
    const colon = head.indexOf(':');
    const sameLine = colon >= 0 ? head.slice(colon + 1) : '';
    const body = [sameLine, ...lines.slice(start + 1, end)].join(' ');
    const words = body.split(/\s+/).filter(Boolean).length;
    return { name: p.name, present: true, words, done: words >= SECTION_MIN_WORDS };
  });
}
