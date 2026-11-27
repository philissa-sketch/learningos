// ---------------------------------------------------------------------------
// THE REAL GRADE-ENTRY ACTIONS, RUNNABLE FROM A CHECK.
//
// ---- WHY THIS EXISTS (Nov 27, 2026) ----
//
// Three checks asserted that clearing a grade clears the score, the fraction
// and the completion by GREPPING THE STORE for a literal field list:
//
//     /const cleared = \{ gradePercent: null, gradeRaw: null, grade: null, .../
//
// Then the three callers that each held their own copy of that list were
// collapsed into one shared definition — and all three checks went red over
// code that had got strictly better and behaved identically. That is the
// failure this repository has now written down eight times: a check that goes
// red when the code improves was testing the wrong thing.
//
// A field list is not the property worth protecting. The property is what the
// record LOOKS LIKE afterwards. So these checks now run the real functions
// over a fake database and read the row.
//
// The actions are lifted out of the store rather than imported because the
// store is a single 14,000-line module that pulls in Dexie, the content slots
// and the whole Academy on import. Lifting the function bodies and injecting
// their dependencies runs the same code without standing the school up.
// ---------------------------------------------------------------------------
import { readFileSync } from 'node:fs';
import { percentToLetter, parsePercent } from '../../src/lib/gradeScale.js';

const STORE = 'src/store/useAppStore.js';

/** One action's source, braces matched, by name. */
export function actionSource(src, name) {
  let start = src.indexOf(`  async ${name}(`);
  if (start < 0) start = src.indexOf(`  ${name}(`);
  if (start < 0) return null;
  let depth = 0;
  for (let i = src.indexOf('{', start); i < src.length; i += 1) {
    if (src[i] === '{') depth += 1;
    else if (src[i] === '}') { depth -= 1; if (depth === 0) return src.slice(start, i + 1); }
  }
  return null;
}

export const KHAN_GRADE_ACTIONS = [
  '_khanGradeClearedChanges',
  '_unitXpChanges',
  'markKhanAcademyAssignmentNotDone',
  'setKhanAcademyAssignmentGrade',
  'setKhanAcademyAssignmentPercent'
];

/**
 * A live store built from the real sources over a fake database.
 *
 * `get()` returns state AND actions on one object, because that is what the
 * real one does: these functions read `get()._unitXpChanges` and
 * `state.khanAcademyAssignments` off the same value, and a harness that split
 * them would pass while the app crashed.
 */
export function khanGradeHarness(rows, { xp = 0, src = null } = {}) {
  const source = src || readFileSync(STORE, 'utf8');
  const missing = [];
  const bodies = KHAN_GRADE_ACTIONS.map((name) => {
    const body = actionSource(source, name);
    if (!body) missing.push(name);
    return body;
  }).filter(Boolean);
  if (missing.length) throw new Error(`not found in the store: ${missing.join(', ')}`);

  const writes = [];
  const store = {};
  Object.assign(store, {
    khanAcademyAssignments: rows, xp, streak: 0, lastActiveDate: null,
    currentRank: null, lessonProgress: {}
  });
  const deps = {
    get: () => store,
    set: (patch) => Object.assign(store, typeof patch === 'function' ? patch(store) : patch),
    updateKhanAcademyAssignmentRecord: async (id, changes) => { writes.push({ id, changes }); },
    saveMeta: async () => {},
    percentToLetter,
    parsePercent,
    getCurrentRank: () => 'rank',
    totalMasteredCount: () => 0
  };
  Object.assign(store, new Function(
    ...Object.keys(deps), `return { ${bodies.join(',\n')} };`
  )(...Object.values(deps)));

  return { store, state: store, writes, row: () => store.khanAcademyAssignments[0] };
}

/** A graded unit, as one sits on her machine. */
export function gradedUnit(over = {}) {
  return {
    id: 1, subject: 'math', skillTitle: 'Decimal Place Value', batchLabel: 'Q1 2026-2027',
    completed: true, grade: 'B-', gradePercent: 82, gradeRaw: '9/11',
    unitXpAwardedAt: '2026-10-01T00:00:00.000Z', completedAt: '2026-10-01T00:00:00.000Z',
    ...over
  };
}
