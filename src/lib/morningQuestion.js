// ---------------------------------------------------------------------------
// A SHORT QUESTION ON SOME MORNINGS (Dec 21, 2026).
//
// A school can give its morning meeting one multiple-choice question on
// certain weekdays: `{ days: [2, 4], startDate, items: [{ id, q, choices,
// answer, why }] }`. The question for a date is the Nth question day since
// `startDate`, so every computer shows the same one on the same day, and the
// list starts over after the last item. Nothing here knows the subject.
// ---------------------------------------------------------------------------

function parse(dateStr) {
  const [y, m, d] = String(dateStr).split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

/** The question for `dateStr`, or null on a day without one. */
export function questionForDate(set, dateStr) {
  const items = set?.items || [];
  const days = set?.days || [];
  if (!items.length || !days.length || !dateStr) return null;
  if (set.startDate && dateStr < set.startDate) return null;
  const target = parse(dateStr);
  if (!days.includes(target.getDay())) return null;
  let n = 0;
  const cursor = parse(set.startDate || dateStr);
  while (cursor <= target) {
    if (days.includes(cursor.getDay())) n += 1;
    cursor.setDate(cursor.getDate() + 1);
  }
  return items[(n - 1) % items.length];
}

/** What gets saved on the meeting row. */
export function questionAnswer(item, picked) {
  if (!item || picked === null || picked === undefined) return null;
  return { id: item.id, picked: Number(picked), correct: Number(picked) === item.answer };
}
