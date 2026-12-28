// ---------------------------------------------------------------------------
// THE PRACTICE EXAM — a full-length, timed sitting laid out like the real one.
//
// A school opts in with a `mock` object (see mockProblems() below):
//
//   mock: {
//     label: 'EA Part 2 practice exam',
//     part: 'ea2',                 // questions come from this part's lessons
//     sections: [34, 33, 33],      // questions per section; a break between
//     minutes: 210,                // the whole exam's clock
//     breakMinutes: 10,            // offered between sections; the clock stops
//     target: 0.75,                // the share to aim for, shown on the result
//     domains: [{ label, share, lessonIds }]   // spread of questions by area
//   }
//
// How questions are chosen: exam-style (choice) questions from the part's
// lessons — practice, check and the `bank` of extra questions — spread over
// the domains by share. Within a domain, questions never answered come first,
// then the most-missed, then the longest unseen, so each sitting is as fresh
// as the bank allows.
//
// Like the real exam, a section can be reviewed and changed until it is
// finished; after that it is closed. Unlike the real exam, the clock can be
// paused: an adult studying around work and a child needs to stop sometimes.
//
// Pure functions, so the check script can call them.
// ---------------------------------------------------------------------------

import { seatsByShare } from './today.js';

/** Problems with a school's `mock` object, as sentences. Empty when sound or absent. */
export function mockProblems(mock, school) {
  if (mock == null) return [];
  if (typeof mock !== 'object') return ['"mock" must be an object'];
  const problems = [];
  const partIds = new Set((school?.parts || []).map((p) => p?.id));
  const lessonIds = new Set((school?.lessons || []).map((l) => l?.id));
  if (!partIds.has(mock.part)) problems.push(`mock: names part "${mock.part}", which the school does not have`);
  if (!Array.isArray(mock.sections) || !mock.sections.length || !mock.sections.every((n) => Number.isInteger(n) && n > 0)) {
    problems.push('mock: "sections" must be a list of whole numbers above 0');
  }
  if (!(Number.isFinite(mock.minutes) && mock.minutes > 0)) problems.push('mock: "minutes" must be a number above 0');
  if (mock.target != null && !(mock.target > 0 && mock.target <= 1)) problems.push('mock: "target" must be a share between 0 and 1');
  for (const d of mock.domains || []) {
    if (!d?.label || !(d.share > 0) || !Array.isArray(d.lessonIds)) problems.push('mock: each domain needs a label, a share and lessonIds');
    for (const id of d?.lessonIds || []) if (!lessonIds.has(id)) problems.push(`mock: domain "${d.label}" names lesson "${id}", which the school does not have`);
  }
  return problems;
}

/** Total questions in a sitting. */
export const mockCount = (mock) => (mock.sections || []).reduce((a, b) => a + b, 0);

/** Every exam-style question in the part, with its lesson. */
export function mockPool(school) {
  const mock = school.mock;
  return (school.lessons || [])
    .filter((l) => l.part === mock.part)
    .flatMap((l) => [...(l.practice || []), ...(l.check || []), ...(l.bank || [])].map((q) => ({ q, lesson: l })))
    .filter(({ q }) => q?.id && (q.type || 'choice') !== 'written');
}

/** A small seeded random, so tests can repeat a pick. */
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

/**
 * The questions for one sitting, in order, cut into sections.
 *
 * @returns {{ sections: Array<Array<{ q, lesson }>>, short: number }}
 *          `short` is how many questions the pool could not supply.
 */
export function pickMock({ school, reviewItems = [], seed = 'mock' }) {
  const mock = school.mock;
  const rand = seeded(seed);
  const pool = mockPool(school);
  const reviewById = new Map(reviewItems.map((r) => [r.questionId, r]));
  const total = mockCount(mock);

  // Freshest first: never answered, then most missed, then longest unseen.
  const rank = ({ q }) => {
    const r = reviewById.get(q.id);
    if (!r) return [0, 0, rand()];
    return [1, -(r.missed || 0), r.lastSeen || ''];
  };
  const sortFresh = (list) =>
    list
      .map((x) => ({ x, k: rank(x) }))
      .sort((a, b) => {
        for (let i = 0; i < a.k.length; i += 1) if (a.k[i] !== b.k[i]) return a.k[i] < b.k[i] ? -1 : 1;
        return 0;
      })
      .map((y) => y.x);

  const domains = (mock.domains || []).length ? mock.domains : [{ label: 'All', share: 1, lessonIds: [...new Set(pool.map((p) => p.lesson.id))] }];
  const seats = seatsByShare(domains, total);
  const picked = [];
  const used = new Set();
  domains.forEach((d, i) => {
    const inDomain = sortFresh(pool.filter((p) => d.lessonIds.includes(p.lesson.id)));
    for (const p of inDomain.slice(0, seats[i])) {
      picked.push(p);
      used.add(p.q.id);
    }
  });
  // A domain short of questions is topped up from the rest, freshest first.
  if (picked.length < total) {
    for (const p of sortFresh(pool.filter((x) => !used.has(x.q.id)))) {
      if (picked.length >= total) break;
      picked.push(p);
      used.add(p.q.id);
    }
  }

  // The real exam mixes areas; so does this.
  for (let i = picked.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [picked[i], picked[j]] = [picked[j], picked[i]];
  }

  const sections = [];
  let at = 0;
  for (const n of mock.sections) {
    sections.push(picked.slice(at, at + n));
    at += n;
  }
  return { sections: sections.filter((s) => s.length), short: Math.max(0, total - picked.length) };
}

/**
 * Scores a finished sitting.
 *
 * @param items   [{ questionId, lessonId, answer, correctIndex }] in exam order
 * @param domains the mock's domains
 * @returns {{ right, total, share, byDomain: [{ label, right, total }] }}
 */
export function scoreMock(items, domains = []) {
  const right = items.filter((it) => it.answer === it.correctIndex).length;
  const byDomain = domains.map((d) => {
    const mine = items.filter((it) => d.lessonIds.includes(it.lessonId));
    return { label: d.label, right: mine.filter((it) => it.answer === it.correctIndex).length, total: mine.length };
  });
  return { right, total: items.length, share: items.length ? right / items.length : 0, byDomain };
}

/** "3:05:09" or "42:07" from seconds. */
export function clockText(seconds) {
  const s = Math.max(0, Math.round(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return h ? `${h}:${pad(m)}:${pad(sec)}` : `${m}:${pad(sec)}`;
}
