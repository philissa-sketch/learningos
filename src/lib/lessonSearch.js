// ---------------------------------------------------------------------------
// SEARCHING THE LESSON ROSTER (Nov 26, 2026)
//
// Her words: "There is too much for him to search through." The roster lists
// every browsable lesson across six subjects — over two hundred of them — and
// until today the only way to reach one was to scroll.
//
// The rule lives here rather than inside the component so a guard can run it
// against the real lesson catalogue. A search box whose behaviour is only
// testable by eye is a search box nobody checks again.
// ---------------------------------------------------------------------------

/**
 * Everything one lesson can be found by.
 *
 * Title and theme are the obvious two. Quarter is included so "Q2" lists a
 * quarter, and the subject's labels so "social studies" lists a subject —
 * he will usually type a word from the title, and the rest is for when he
 * cannot remember it.
 *
 * Labels are passed in rather than imported: they come from whichever Academy
 * is open, and this module must stay loadable without one.
 */
export function lessonSearchHaystack(lesson, labels = []) {
  // `subject` is included as well as the labels so this module is useful
  // without an Academy loaded — a guard can search the raw catalogue, and
  // "aerospace" works even where no label was supplied.
  return [lesson?.title, lesson?.theme, lesson?.quarter, lesson?.subject, ...labels]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
}

/**
 * EVERY term must match, so "drag aerospace" narrows rather than widens —
 * the behaviour everyone already expects from a search box, and the opposite
 * of what a naive substring test on the whole phrase would do.
 *
 * An empty or whitespace query matches everything, so the roster renders
 * exactly as it did before anyone typed.
 */
export function lessonMatchesQuery(lesson, query, labels = []) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return true;
  const hay = lessonSearchHaystack(lesson, labels);
  return q.split(/\s+/).every((term) => hay.includes(term));
}
