/**
 * THIS WEEK'S WORD PART. (Jan 2, 2027.)
 *
 * A school can name one word part a week (writing slot `WORD_PARTS:
 * { startsOn, parts: [{ part, meaning, examples }] }`). Week 1 is the week
 * holding `startsOn`; the list repeats when it runs out. Null before the
 * start date or with no list. Pure, so it is checked without a browser.
 */
function mondayOf(d) {
  const m = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  m.setDate(m.getDate() - ((m.getDay() + 6) % 7));
  return m;
}

export function wordPartForDate(config, date = new Date()) {
  const parts = config && Array.isArray(config.parts) ? config.parts : [];
  const m = String(config?.startsOn || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!parts.length || !m) return null;
  const start = mondayOf(new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  const weeks = Math.round((mondayOf(date).getTime() - start.getTime()) / (7 * 86400000));
  if (weeks < 0) return null;
  return parts[weeks % parts.length];
}

/** "Word part: aero = air (aerospace, aerodynamic)". */
export function wordPartLine(p) {
  if (!p) return '';
  return `Word part: ${p.part} = ${p.meaning}${p.examples ? ` (${p.examples})` : ''}`;
}
