// ---------------------------------------------------------------------------
// TODAY — one short, fixed study session, worked out from what is passed and
// what is due.
//
// A school opts in by handing the kit a `today` object (see todayProblems()
// below). Without one, nothing here is used and the home screen is unchanged.
//
//   today: {
//     minutes: 30,                                 // the session length
//     focus: {                                     // optional: do these first
//       label: 'Before the client's 1099s',
//       lessonIds: ['lesson-a', 'lesson-b'],
//       by: '2027-01-15',                          // optional target day
//       lessonBy: { 'lesson-a': '2026-12-31' },    // optional earlier day for one lesson
//       why: 'One line on why these come first'
//     },
//     mixed: {                                     // optional: weekly mixed review
//       label: 'EA Part 2 mixed review',
//       part: 'ea2',                               // questions from this part's lessons
//       count: 10,
//       everyDays: 7,
//       domains: [                                 // optional: share of questions per group
//         { label: 'Entities', lessonIds: [...], share: 30 }
//       ]
//     },
//     balance: { part: 'ea2' },                    // optional: after the do-first list,
//                                                  // alternate this part with the rest
//     exam: { label: 'EA Part 2', on: '2027-05-15' }  // optional countdown
//   }
//
// ---- WHAT A SESSION HOLDS ----
//
//   1. Review whatever is due, up to the school's cap (about a minute each).
//   2. The weekly mixed review, when it is due — but not while the do-first
//      list is unfinished and its day has not passed.
//   3. The next lesson, if nearly a whole one fits in the minutes left — the
//      first unpassed focus lesson, else the next on the path.
//
// A missed day changes nothing. There are no streaks and nothing is "late":
// the session is worked out fresh every time the home screen opens.
//
// Pure functions, so the check script can call them.
// ---------------------------------------------------------------------------

import { daysBetween, dueItems } from './review.js';
import { lessonsInPathOrder } from './spine.js';

/** Minutes assumed per review or mixed question, and per lesson. */
export const MINUTES_PER_QUESTION = 1.5;
export const MINUTES_PER_LESSON = 20;

const DAY = /^\d{4}-\d{2}-\d{2}$/;

/** Problems with a school's `today` object, as sentences. Empty when sound or absent. */
export function todayProblems(today, school) {
  if (today == null) return [];
  if (typeof today !== 'object') return ['"today" must be an object'];
  const problems = [];
  const lessonIds = new Set((school?.lessons || []).map((l) => l?.id));
  const partIds = new Set((school?.parts || []).map((p) => p?.id));
  if (!(Number.isFinite(today.minutes) && today.minutes > 0)) problems.push('today: "minutes" must be a number above 0');
  if (today.focus) {
    const ids = today.focus.lessonIds;
    if (!Array.isArray(ids) || ids.length === 0) problems.push('today: focus needs a list of lessonIds');
    for (const id of ids || []) if (!lessonIds.has(id)) problems.push(`today: focus names lesson "${id}", which the school does not have`);
    if (today.focus.by && !DAY.test(today.focus.by)) problems.push('today: focus "by" must be a YYYY-MM-DD day');
    for (const [id, day] of Object.entries(today.focus.lessonBy || {})) {
      if (!lessonIds.has(id)) problems.push(`today: focus lessonBy names lesson "${id}", which the school does not have`);
      if (!DAY.test(day)) problems.push(`today: focus lessonBy for "${id}" must be a YYYY-MM-DD day`);
    }
  }
  if (today.mixed) {
    const m = today.mixed;
    if (!partIds.has(m.part)) problems.push(`today: mixed review names part "${m.part}", which the school does not have`);
    if (!(Number.isInteger(m.count) && m.count > 0)) problems.push('today: mixed "count" must be a whole number above 0');
    if (!(Number.isInteger(m.everyDays) && m.everyDays > 0)) problems.push('today: mixed "everyDays" must be a whole number above 0');
    for (const d of m.domains || []) {
      if (!d?.label || !(d.share > 0) || !Array.isArray(d.lessonIds)) problems.push('today: each mixed domain needs a label, a share and lessonIds');
      for (const id of d?.lessonIds || []) if (!lessonIds.has(id)) problems.push(`today: mixed domain "${d.label}" names lesson "${id}", which the school does not have`);
    }
  }
  if (today.balance && !partIds.has(today.balance.part)) problems.push(`today: balance names part "${today.balance.part}", which the school does not have`);
  if (today.exam) {
    if (!today.exam.label) problems.push('today: exam needs a label');
    if (today.exam.on && !DAY.test(today.exam.on)) problems.push('today: exam "on" must be a YYYY-MM-DD day');
  }
  return problems;
}

/** The lesson today's session should open: first unpassed focus lesson, else next on the path. */
export function lessonForToday(school, pathGroups, key, progress = {}) {
  const lessons = school.lessons || [];
  const byId = new Map(lessons.map((l) => [l.id, l]));
  for (const id of school.today?.focus?.lessonIds || []) {
    const l = byId.get(id);
    if (l && !progress[id]?.passed) return { lesson: l, fromFocus: true, by: school.today.focus.lessonBy?.[id] || school.today.focus.by || null };
  }
  const ordered = lessonsInPathOrder(pathGroups, lessons, key);
  const open = (l) => !progress[l.id]?.passed;
  const balance = school.today?.balance?.part;
  if (balance) {
    // Take lessons from the balanced part and from the rest of the path in
    // turn: whichever side has fewer passed (outside the do-first list) goes next.
    const focus = new Set(school.today?.focus?.lessonIds || []);
    const passedIn = (inPart) => lessons.filter((l) => !focus.has(l.id) && (l.part === balance) === inPart && !open(l)).length;
    const nextIn = ordered.find((l) => l.part === balance && open(l));
    const nextOut = ordered.find((l) => l.part !== balance && open(l));
    const pickIn = nextIn && (!nextOut || passedIn(true) <= passedIn(false));
    const lesson = pickIn ? nextIn : nextOut;
    return lesson ? { lesson, fromFocus: false } : null;
  }
  const next = ordered.find(open);
  return next ? { lesson: next, fromFocus: false } : null;
}

/** Whether the weekly mixed review is due, given the day of the last one ('YYYY-MM-DD' or null). */
export function mixedIsDue(mixed, lastMixedOn, dayKey) {
  if (!mixed) return false;
  if (!lastMixedOn) return true;
  return daysBetween(lastMixedOn, dayKey) >= mixed.everyDays;
}

/**
 * Today's session.
 *
 * @returns {{ minutes, review: {count, minutes}, mixed: {due, count, minutes} | null,
 *             lesson: {lesson, fromFocus, minutes} | null, focus: {...} | null, exam: {...} | null }}
 */
export function todayPlan({ school, pathGroups, key, progress = {}, reviewItems = [], dayKey, settings, lastMixedOn = null }) {
  const today = school.today;
  const budget = today.minutes;
  const reviewCount = Math.min(dueItems(reviewItems, dayKey).length, settings.reviewPerSession);
  const reviewMinutes = Math.round(reviewCount * MINUTES_PER_QUESTION);
  let left = budget - reviewMinutes;

  // The do-first list comes first: while it is unfinished and its day has not
  // passed, the mixed review waits so the session goes to those lessons.
  const focusIds = today.focus?.lessonIds || [];
  const focusOpen = focusIds.some((id) => !progress[id]?.passed) && (!today.focus?.by || daysBetween(dayKey, today.focus.by) >= 0);

  let mixed = null;
  if (today.mixed) {
    const heldForFocus = focusOpen && mixedIsDue(today.mixed, lastMixedOn, dayKey);
    const due = !heldForFocus && mixedIsDue(today.mixed, lastMixedOn, dayKey);
    const minutes = Math.round(today.mixed.count * MINUTES_PER_QUESTION);
    const daysUntil = due || !lastMixedOn ? 0 : today.mixed.everyDays - daysBetween(lastMixedOn, dayKey);
    mixed = { due, heldForFocus, daysUntil, count: today.mixed.count, minutes, label: today.mixed.label || 'Mixed review' };
    if (due) left -= minutes;
  }

  const pick = lessonForToday(school, pathGroups, key, progress);
  // A lesson only goes in when nearly a whole one fits; half a lesson is not a
  // session. On a mixed-review day that usually means no lesson, and the
  // card says the lesson picks up next time.
  const lesson = pick && left >= MINUTES_PER_LESSON - 2 ? { ...pick, minutes: MINUTES_PER_LESSON } : null;
  const lessonWaiting = pick && !lesson ? pick.lesson : null;

  let focus = null;
  if (today.focus) {
    const ids = today.focus.lessonIds;
    const passed = ids.filter((id) => progress[id]?.passed).length;
    focus = {
      label: today.focus.label,
      why: today.focus.why || '',
      by: today.focus.by || null,
      daysLeft: today.focus.by ? daysBetween(dayKey, today.focus.by) : null,
      passed,
      total: ids.length
    };
  }

  const exam = today.exam ? { label: today.exam.label, on: today.exam.on || null, daysLeft: today.exam.on ? daysBetween(dayKey, today.exam.on) : null } : null;

  return { minutes: budget, review: { count: reviewCount, minutes: reviewMinutes }, mixed, lesson, lessonWaiting, focus, exam };
}

/** A small seeded random, so the same day gives the same mixed set if the screen is reopened. */
function seeded(seedText) {
  let h = 2166136261;
  for (const ch of String(seedText)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

/** Whole-number seats per group, by share, adding up to `count` (largest remainder). */
export function seatsByShare(groups, count) {
  const total = groups.reduce((n, g) => n + g.share, 0);
  const raw = groups.map((g) => (g.share / total) * count);
  const seats = raw.map(Math.floor);
  let left = count - seats.reduce((a, b) => a + b, 0);
  const order = raw.map((r, i) => [r - Math.floor(r), i]).sort((a, b) => b[0] - a[0]);
  for (let k = 0; left > 0; k = (k + 1) % order.length, left -= 1) seats[order[k][1]] += 1;
  return seats;
}

/**
 * The weekly mixed set: `count` questions from one part's lessons, spread over
 * the domains by share (or evenly over the lessons), interleaved so no two in a
 * row come from the same lesson when that can be helped.
 *
 * Within a group, questions missed most come first, then ones never seen, then
 * the longest unseen — the ones most likely to be lost by exam day.
 *
 * @returns {Array<{ q, lesson }>}
 */
export function pickMixed({ school, reviewItems = [], dayKey }) {
  const mixed = school.today?.mixed;
  if (!mixed) return [];
  const lessons = (school.lessons || []).filter((l) => l.part === mixed.part);
  const lessonById = new Map(lessons.map((l) => [l.id, l]));
  const reviewById = new Map(reviewItems.map((r) => [r.questionId, r]));
  const rand = seeded(`${dayKey}:${mixed.part}`);

  const groups = (mixed.domains?.length ? mixed.domains : lessons.map((l) => ({ label: l.title, lessonIds: [l.id], share: 1 })))
    .map((d) => ({ ...d, lessonIds: d.lessonIds.filter((id) => lessonById.has(id)) }))
    .filter((d) => d.lessonIds.length);
  if (!groups.length) return [];

  const rank = (q) => {
    const r = reviewById.get(q.id);
    if (!r) return [1, 0, rand()];
    return [r.missed > 0 ? 0 : 2, -(r.missed || 0), r.lastSeen || ''];
  };
  const cmp = (a, b) => {
    const x = rank(a.q);
    const y = rank(b.q);
    for (let i = 0; i < x.length; i += 1) if (x[i] !== y[i]) return x[i] < y[i] ? -1 : 1;
    return 0;
  };

  const seats = seatsByShare(groups, mixed.count);
  const picked = [];
  groups.forEach((g, gi) => {
    // Round-robin over the group's lessons so one lesson cannot fill a domain.
    const pools = g.lessonIds.map((id) => {
      const l = lessonById.get(id);
      // Exam-style only: written questions belong in the lesson, not the mix.
      return [...(l.practice || []), ...(l.check || []), ...(l.bank || [])]
        .filter((q) => q?.id && (q.type || 'choice') !== 'written')
        .map((q) => ({ q, lesson: l }))
        .sort(cmp);
    });
    let taken = 0;
    for (let round = 0; taken < seats[gi] && pools.some((p) => p.length > round); round += 1) {
      for (const p of pools) {
        if (taken >= seats[gi]) break;
        if (p[round]) {
          picked.push(p[round]);
          taken += 1;
        }
      }
    }
  });

  // Interleave: shuffle, then nudge apart neighbours from the same lesson.
  for (let i = picked.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [picked[i], picked[j]] = [picked[j], picked[i]];
  }
  for (let i = 1; i < picked.length; i += 1) {
    if (picked[i].lesson.id === picked[i - 1].lesson.id) {
      const k = picked.findIndex((p, idx) => idx > i && p.lesson.id !== picked[i - 1].lesson.id);
      if (k !== -1) [picked[i], picked[k]] = [picked[k], picked[i]];
    }
  }
  return picked;
}
