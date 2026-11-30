// ---------------------------------------------------------------------------
// WHERE HE IS, PER STRAND — the arithmetic behind the placement report.
//
// ---- THE RULE, AND WHY IT IS THIS ONE (Nov 30, 2026) ----
//
// A strand's items climb one grade at a time. Placement is the highest grade
// at which EVERY item up to and including it is right. The band runs from
// there to the first grade he missed.
//
// That is deliberately strict. A looser rule -- "count the correct ones" --
// would place a learner who guessed one eighth-grade item above a learner who
// answered fourth, fifth and sixth correctly and stopped, which is the wrong
// way round. A placement is a claim about what he can be RELIED ON to do.
//
// ---- THE UNEVEN ANSWER, WHICH IS REAL AND MUST NOT BE HIDDEN ----
//
// Children do not answer monotonically. He can miss the fifth-grade fraction
// item and get the seventh-grade one right, because the seventh is dressed as
// a recipe and the fifth is bare. The band reports the strict reading, and
// `inconsistent` flags that a higher item was right above the first miss, so
// the report can say so rather than quietly average it away.
//
// ---- WHAT THIS DELIBERATELY DOES NOT PRODUCE ----
//
// No score on a 0-1300 scale, no percentile, no grade-equivalent decimal.
// Those are statements about OTHER children and require a normed sample this
// project does not have and cannot fake. Everything here is criterion-
// referenced: measured against the grade a standard belongs to, nothing else.
// ---------------------------------------------------------------------------

/** Suffix a grade number the way a report should read it. */
export function gradeLabel(n) {
  const s = ['th', 'st', 'nd', 'rd'][n % 10 > 3 || (n % 100 >= 11 && n % 100 <= 13) ? 0 : n % 10] || 'th';
  return `${n}${s}`;
}

const correctIndexOf = (item) => item.o.findIndex((o) => o.ok);

/**
 * One strand.
 *
 * `responses` maps an item's index WITHIN THE STRAND to the option index he
 * chose, or null/undefined for a skip. A skip counts as not demonstrated --
 * never as correct, and never silently dropped from the ladder.
 */
export function placeStrand(strand, responses = {}) {
  const items = [...(strand.items || [])].sort((a, b) => a.grade - b.grade);
  const marked = items.map((item, i) => {
    const chosen = responses[i];
    const answered = chosen !== null && chosen !== undefined;
    return { item, chosen, answered, correct: answered && chosen === correctIndexOf(item) };
  });

  let placedAt = null;
  for (const row of marked) {
    if (!row.correct) break;
    placedAt = row.item.grade;
  }

  const firstMiss = marked.find((r) => !r.correct) || null;
  const inconsistent = firstMiss
    ? marked.some((r) => r.correct && r.item.grade > firstMiss.item.grade)
    : false;

  const lowest = items[0]?.grade ?? null;
  const highest = items[items.length - 1]?.grade ?? null;

  let band;
  let state;
  if (placedAt === null) {
    band = `below ${gradeLabel(lowest)} grade`;
    state = 'below';
  } else if (!firstMiss) {
    band = `at or above ${gradeLabel(highest)} grade`;
    state = 'at-or-above';
  } else {
    band = `${gradeLabel(placedAt)}–${gradeLabel(firstMiss.item.grade)} grade`;
    state = 'banded';
  }

  return {
    strandId: strand.id,
    label: strand.label,
    ixlBand: strand.ixlBand || null,
    placedAt,
    band,
    state,
    inconsistent,
    correct: marked.filter((r) => r.correct).length,
    total: items.length,
    nextSkill: firstMiss
      ? { grade: firstMiss.item.grade, skill: firstMiss.item.skill, reteach: firstMiss.item.re }
      : null,
    misses: marked
      .filter((r) => !r.correct)
      .map((r) => ({
        grade: r.item.grade,
        skill: r.item.skill,
        prompt: r.item.prompt,
        chose: r.answered ? r.item.o[r.chosen].t : null,
        mistake: r.answered ? r.item.o[r.chosen].m : 'Skipped — worth asking what stopped him',
        correctAnswer: r.item.o[correctIndexOf(r.item)].t,
        reteach: r.item.re
      }))
  };
}

/**
 * The whole diagnostic. `responses` is keyed `${strandId}:${itemIndex}`, which
 * is what a flat answer sheet produces and what survives a reload.
 */
export function placeDiagnostic(diagnostic, responses = {}) {
  const strands = (diagnostic.strands || []).map((strand) => {
    const own = {};
    (strand.items || []).forEach((_, i) => {
      const v = responses[`${strand.id}:${i}`];
      if (v !== undefined) own[i] = v;
    });
    return placeStrand(strand, own);
  });

  const placed = strands.map((s) => s.placedAt).filter((g) => g !== null);
  return {
    diagnosticId: diagnostic.id,
    subject: diagnostic.subject,
    strands,
    correct: strands.reduce((n, s) => n + s.correct, 0),
    total: strands.reduce((n, s) => n + s.total, 0),
    /** The weakest and strongest strands, which is the pair she acts on. */
    lowest: strands.slice().sort((a, b) => (a.placedAt ?? -1) - (b.placedAt ?? -1))[0] || null,
    highest: strands.slice().sort((a, b) => (b.placedAt ?? -1) - (a.placedAt ?? -1))[0] || null,
    spread: placed.length ? Math.max(...placed) - Math.min(...placed) : null
  };
}
