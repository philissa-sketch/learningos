// ---------------------------------------------------------------------------
// LINE PLOTS FROM A LEARNER'S OWN RECORDS (Dec 22, 2026).
//
// A school audit found line plots were a learner's lowest online math score,
// and proposed one visual practice set built from real data the learner made
// himself (dated records of things he did). This file turns dated rows
// into weekly counts and writes five questions about the line plot of those
// counts. Every answer is computed from the same numbers that are drawn.
// Pure functions, so a check can call them.
// ---------------------------------------------------------------------------

function parse(d) {
  const [y, m, day] = String(d).split('-').map(Number);
  return new Date(y, (m || 1) - 1, day || 1);
}
const pad = (n) => String(n).padStart(2, '0');
const fmt = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/** Monday of the week holding `dateStr`. */
export function weekStart(dateStr) {
  const d = parse(dateStr);
  const back = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - back);
  return fmt(d);
}

/**
 * One count per week, for the `weeks` full weeks before the week of `today`.
 * Weeks with nothing are 0, because a week off is data too.
 */
export function weeklyCounts(dates, today, weeks = 12) {
  const thisWeek = parse(weekStart(today));
  const starts = [];
  for (let i = weeks; i >= 1; i--) {
    const d = new Date(thisWeek);
    d.setDate(d.getDate() - 7 * i);
    starts.push(fmt(d));
  }
  const byWeek = new Map(starts.map((s) => [s, 0]));
  for (const date of dates || []) {
    if (!date) continue;
    const w = weekStart(date);
    if (byWeek.has(w)) byWeek.set(w, byWeek.get(w) + 1);
  }
  return starts.map((s) => ({ week: s, count: byWeek.get(s) }));
}

/** value -> how many times it occurs, for every value from 0 to the max. */
export function tally(values) {
  const max = Math.max(0, ...values);
  const out = [];
  for (let v = 0; v <= max; v++) out.push({ value: v, times: values.filter((x) => x === v).length });
  return out;
}

/**
 * Five questions about the plot of `values`. Each: { id, prompt, answer }.
 * The mode question is only asked when one value is clearly most common.
 */
export function linePlotQuestions(values, unit = 'times') {
  const t = tally(values);
  const n = values.length;
  const max = Math.max(...values);
  const min = Math.min(...values);
  const total = values.reduce((a, b) => a + b, 0);
  const top = Math.max(...t.map((x) => x.times));
  const modes = t.filter((x) => x.times === top);
  const threshold = Math.max(1, Math.round((max + min) / 2));
  const atLeast = values.filter((v) => v >= threshold).length;
  const qs = [
    { id: 'weeks', prompt: 'How many weeks does the line plot show? (Count every X.)', answer: n },
    { id: 'range', prompt: `What is the range? (Most ${unit} in a week minus fewest.)`, answer: max - min },
    { id: 'at-least', prompt: `In how many weeks were there ${threshold} or more ${unit}?`, answer: atLeast },
    { id: 'total', prompt: `How many ${unit} in all, across every week shown?`, answer: total }
  ];
  if (modes.length === 1) qs.splice(1, 0, { id: 'mode', prompt: `Which number of ${unit} happened in the most weeks?`, answer: modes[0].value });
  else qs.push({ id: 'zero', prompt: `In how many weeks were there 0 ${unit}?`, answer: values.filter((v) => v === 0).length });
  return qs.slice(0, 5);
}

export function checkAnswer(q, typed) {
  const n = Number(String(typed ?? '').trim());
  return String(typed ?? '').trim() !== '' && Number.isFinite(n) && n === q.answer;
}
