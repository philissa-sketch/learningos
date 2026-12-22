// ---------------------------------------------------------------------------
// THE DAILY GRAMMAR DRILL — the rules, with no screen and no database.
//
// ---- WHY (Dec 21, 2026) ----
//
// A placement test put a learner's grammar well below the level of the online
// grammar units that had been passed. Units that allow unlimited
// retries were not showing whether the skill carried over. The parent chose a
// short daily drill at the level the placement found, where he retypes each
// sentence with the mistake fixed and the app checks it.
//
// The content (skills, rules, sentences, accepted answers) belongs to the
// school and arrives as one object; see a school's `writing` slot. This file
// only decides: is this answer right, which skill is he on, and which six
// sentences does he get today.
//
// ---- THE RULES ----
//
//   * Six sentences a day (`perDay`), from the current skill.
//   * A skill is passed after `passDays` different days at `passScore` or
//     better. Same spirit as the lessons' "twice at 80%+".
//   * Anything he got wrong the last time he saw it comes back first.
//   * Once every skill is passed, the set mixes every skill, so the drill
//     keeps running instead of running out.
//   * Capitals and punctuation count. Extra spaces and curly vs straight
//     quotes do not, because those are keyboard accidents, not grammar.
// ---------------------------------------------------------------------------

/** One sentence, compared the way a teacher would compare it. */
export function normalizeSentence(text) {
  return String(text ?? '')
    .replace(/[\u2018\u2019\u02BC]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,!?;:])/g, '$1')
    .trim();
}

export function isCorrectAnswer(item, typed) {
  const t = normalizeSentence(typed);
  if (!t) return false;
  return (item?.a || []).some((ans) => normalizeSentence(ans) === t);
}

/** Every sitting, oldest first. */
function sittings(log) {
  return (log || [])
    .filter((r) => r && r.kind === 'sitting' && Array.isArray(r.results))
    .sort((a, b) => String(a.createdAt || a.date || '').localeCompare(String(b.createdAt || b.date || '')));
}

/** The days a skill was passed on: distinct dates with a sitting at passScore+. */
export function passingDays(drill, log, skillId) {
  const days = new Set();
  for (const s of sittings(log)) {
    if (s.skillId !== skillId) continue;
    if ((Number(s.correct) || 0) >= (drill?.passScore ?? 5)) days.add(s.date);
  }
  return [...days].sort();
}

export function skillPassed(drill, log, skillId) {
  return passingDays(drill, log, skillId).length >= (drill?.passDays ?? 2);
}

/** The first skill not passed yet, or null when every one is. */
export function currentSkill(drill, log) {
  for (const skill of drill?.skills || []) {
    if (!skillPassed(drill, log, skill.id)) return skill;
  }
  return null;
}

/** itemId -> { correct, date } for the LAST time each sentence was answered. */
export function lastResults(log) {
  const last = new Map();
  for (const s of sittings(log)) {
    for (const r of s.results) {
      if (r?.itemId) last.set(r.itemId, { correct: Boolean(r.correct), date: s.date });
    }
  }
  return last;
}

/** A small, stable shuffle so the same day always gets the same order. */
function seeded(list, seedText) {
  let h = 2166136261;
  for (const ch of String(seedText)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 13), 1103515245) >>> 0;
    const j = h % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * Today's set: { mode: 'skill' | 'mixed', skill, items: [{ ...item, skillId }] }.
 *
 * Order inside the pool: missed last time, then never seen, then the ones seen
 * longest ago. The seeded shuffle only breaks ties, so a sentence he got wrong
 * is never pushed out by luck.
 */
export function todaysSet(drill, log, date) {
  const perDay = drill?.perDay ?? 6;
  const skill = currentSkill(drill, log);
  const pool = skill
    ? skill.items.map((it) => ({ ...it, skillId: skill.id }))
    : (drill?.skills || []).flatMap((s) => s.items.map((it) => ({ ...it, skillId: s.id })));
  const last = lastResults(log);
  const rank = (it) => {
    const r = last.get(it.id);
    if (r && !r.correct) return `0|${r.date}`;
    if (!r) return '1|';
    return `2|${r.date}`;
  };
  const shuffled = seeded(pool, `${date}|${skill?.id || 'mixed'}`);
  const ordered = shuffled
    .map((it, i) => ({ it, i, k: rank(it) }))
    .sort((a, b) => (a.k < b.k ? -1 : a.k > b.k ? 1 : a.i - b.i))
    .map((x) => x.it);
  return { mode: skill ? 'skill' : 'mixed', skill, items: ordered.slice(0, perDay) };
}

/** The sitting finished on `date`, if there was one. */
export function sittingOn(log, date) {
  return sittings(log).filter((s) => s.date === date).pop() || null;
}

/** For the progress list: every skill with its state. */
export function skillBoard(drill, log) {
  const current = currentSkill(drill, log);
  return (drill?.skills || []).map((skill) => {
    const days = passingDays(drill, log, skill.id);
    const tries = sittings(log).filter((s) => s.skillId === skill.id);
    const passed = days.length >= (drill?.passDays ?? 2);
    return {
      id: skill.id,
      title: skill.title,
      level: skill.level,
      passed,
      current: current?.id === skill.id,
      passingDays: days.length,
      sittings: tries.length,
      lastScore: tries.length ? `${tries[tries.length - 1].correct}/${tries[tries.length - 1].total}` : null
    };
  });
}

/** Builds the row the database keeps. Pure, so a check can call it. */
export function sittingRow({ date, skillId, results, pastesBlocked = 0, now = new Date() }) {
  const clean = (results || []).map((r) => ({
    itemId: r.itemId,
    skillId: r.skillId || skillId,
    typed: String(r.typed ?? ''),
    correct: Boolean(r.correct)
  }));
  return {
    date,
    kind: 'sitting',
    skillId,
    results: clean,
    correct: clean.filter((r) => r.correct).length,
    total: clean.length,
    pastesBlocked: Number(pastesBlocked) || 0,
    createdAt: now.toISOString()
  };
}
