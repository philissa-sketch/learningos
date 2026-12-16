// ---------------------------------------------------------------------------
// THE GLOSSARY — reference, not a lesson.
//
// A term lives in the school's glossary file once, and lessons point at it by
// id. It is meant to be searched in the middle of a conversation, so search
// matches the term, its other names and its abbreviations first, and the body
// text only after that.
//
// A term's shape (only `id`, `term` and `meaning` are required):
//
//   {
//     id: 'retainage',
//     term: 'Retainage',
//     aka: ['retention', 'holdback'],     // other names people use for it
//     meaning: 'What it is, in plain words.',
//     inSoftware: 'Where it shows up in the accounting software.',
//     whyItMatters: 'What it does to the business\'s money.',
//     subjects: ['bookkeeping'],          // subject ids, for filtering
//     stages: ['invoice'],                // path stage ids, for filtering
//     seeAlso: ['pay-application']        // other term ids
//   }
//
// Pure functions, so the check script can call them.
// ---------------------------------------------------------------------------

const norm = (s) => String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').trim();

/** Problems with a glossary, as sentences. Empty when it is sound. */
export function glossaryProblems(terms = []) {
  const problems = [];
  const ids = new Set();
  for (const t of terms) {
    if (!t || typeof t !== 'object') { problems.push('a glossary entry is not an object'); continue; }
    if (!t.id) problems.push(`"${t.term || '?'}" has no id`);
    else if (ids.has(t.id)) problems.push(`two terms share the id "${t.id}"`);
    else ids.add(t.id);
    if (!t.term) problems.push(`term "${t.id}" has no name`);
    if (!t.meaning) problems.push(`term "${t.id}" has no meaning`);
  }
  for (const t of terms) {
    for (const other of t?.seeAlso || []) {
      if (!ids.has(other)) problems.push(`term "${t.id}" points at "${other}", which is not in the glossary`);
    }
  }
  return problems;
}

/**
 * Terms matching a query, best first.
 *
 * Scoring, highest first: exact name or other name · name starts with the
 * query · name contains it · other name contains it · the explanation text
 * contains it. Every word of a multi-word query must appear somewhere.
 */
export function searchGlossary(terms = [], query = '', { subject = null, stage = null } = {}) {
  const q = norm(query);
  const words = q.split(/\s+/).filter(Boolean);
  const pool = terms.filter(
    (t) => t && (!subject || (t.subjects || []).includes(subject)) && (!stage || (t.stages || []).includes(stage))
  );
  if (!words.length) return [...pool].sort((a, b) => norm(a.term).localeCompare(norm(b.term)));

  const scored = [];
  for (const t of pool) {
    const name = norm(t.term);
    const akas = (t.aka || []).map(norm);
    const body = norm([t.meaning, t.inSoftware, t.whyItMatters].join(' '));
    const all = [name, ...akas, body].join(' ');
    if (!words.every((w) => all.includes(w))) continue;
    let score = 1;
    if (body.includes(q)) score = 2;
    if (akas.some((a) => a.includes(q))) score = 3;
    if (name.includes(q)) score = 4;
    if (name.startsWith(q)) score = 5;
    if (name === q || akas.includes(q)) score = 6;
    scored.push({ t, score });
  }
  return scored
    .sort((a, b) => b.score - a.score || norm(a.t.term).localeCompare(norm(b.t.term)))
    .map((s) => s.t);
}

/** Terms by id, in the order asked, skipping ids that do not exist. */
export function termsById(terms = [], ids = []) {
  const map = new Map(terms.map((t) => [t.id, t]));
  return ids.map((id) => map.get(id)).filter(Boolean);
}
