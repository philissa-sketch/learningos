// ---------------------------------------------------------------------------
// A CALCULATION LESSON MUST HAVE SOMEWHERE TO DO THE CALCULATION.
// Run: ACADEMY=lamar node scripts/verify-numeric-working.mjs
//
// Nov 29, 2026: every Q2 Aerospace lesson gained two numeric questions.
// Nov 30: an audit found that not ONE of those eleven lessons had a printout.
// data/printouts.js had been written in August, when Q1 was the quarter he was
// in, and nobody went back. So the quarter he is actually sitting in asked him
// to work out a mass ratio and type a bare number, with no sheet to work it on
// and no line telling him to.
//
// That is the drift this guard exists to stop. Numeric questions arrive in
// batches, a quarter at a time; the sheets are written by hand from each
// lesson's own calculations. Nothing but a check makes the second half happen.
//
// ---- WHAT IS ASSERTED ----
//
//   1. every lesson carrying a numeric question has a printout
//   2. the sheet has real prompts, and they are not a template stamped across
//      several lessons
//   3. the renderer tells him to work it on paper, once, for every numeric
//      question there will ever be
//
// ---- THREE THINGS THIS GUARD ASSERTED ON ITS FIRST RUN AND SHOULD NOT ----
//
// Written strictly, it went red for reasons that were the CHECK's fault:
//
//   * it demanded sheets for 106 Mathematics lessons. Mathematics is
//     KHAN_TAUGHT, archived in app since the Khan pivot -- printing working
//     paper for lessons no learner is sent to is the busywork her framework
//     refuses. Scoped to ACTIVE_SUBJECTS.
//   * it demanded the sheet be `kind: 'steps'`. But ae7-how-airplanes-fly and
//     ae7-lift carry a calculation AND a `diagram` sheet, and one sheet per
//     lesson is chosen by the lesson's DOMINANT need. Drawing a wing is the
//     right sheet for that lesson even though it also divides two numbers.
//   * it demanded each sheet restate its own lesson's numbers. The August
//     sheets deliberately use FRESH practice figures instead -- more practice,
//     not less. That was my house style being asserted as if it were hers.
// ---------------------------------------------------------------------------
import './lib/academy-under-test.mjs';
import { academyUnderTest } from './lib/academy-under-test.mjs';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const moduleUrl = (rel) => pathToFileURL(path.join(REPO, rel)).href;
const read = (rel) => readFileSync(path.join(REPO, rel), 'utf8');

const content = await import(moduleUrl(`src/academies/${academyUnderTest}/content.js`));
const { LESSON_PRINTOUTS } = await import(moduleUrl(`src/academies/${academyUnderTest}/data/printouts.js`));

let pass = 0;
const fails = [];
const ok = (cond, label) => (cond ? (pass += 1) : fails.push(label));

const L = content.lessons;
const all = Array.isArray(L) ? L : Object.values(L || {}).flat();

/**
 * ---- THE ONE EXEMPTION, NAMED RATHER THAN SCOPED AROUND ----
 *
 * These Q1 lessons carry numeric questions and have no sheet. He finished Q1
 * in September, before the sheets existed; printing working paper for a lesson
 * already completed and graded is the busywork her framework is against
 * ("skip: a review day"). They are listed one by one, so adding a lesson here
 * is a decision somebody makes on purpose rather than a hole in the rule.
 *
 * A quarterly exam is also exempt, and for her own stated reason: "a quiz that
 * already tests the concept" does not earn a sheet.
 */
const FINISHED_BEFORE_SHEETS_EXISTED = [
  'ae7-history-of-flight',
  'ae7-history-of-flight-2',
  'ae7-how-airplanes-fly-2',
  'ae7-lift-2',
  'ae7-drag',
  'ae7-thrust'
];
const isExam = (l) => /^exam-/.test(l.id || '');

/**
 * Only the subjects this Academy actually teaches. Mathematics, Reading and
 * Science are KHAN_TAUGHT: their lessons are kept in the repo but archived out
 * of navigation, and 106 archived Mathematics lessons carry numeric questions
 * nobody is sent to.
 */
const ACTIVE = new Set(content.subjects?.ACTIVE_SUBJECTS || []);
ok(ACTIVE.size > 0, 'the Academy declares which subjects it actively teaches');

const numericLessons = all.filter(
  (l) => ACTIVE.has(l.subject) && (l.questions || []).some((q) => q.type === 'numeric')
);
ok(numericLessons.length > 0, `an actively taught subject asks him to calculate (${numericLessons.length} lessons)`);

// ---- 1 & 2. every calculating lesson has a working sheet ----------------
const missing = [];
for (const lesson of numericLessons) {
  if (isExam(lesson) || FINISHED_BEFORE_SHEETS_EXISTED.includes(lesson.id)) continue;
  if (!LESSON_PRINTOUTS[lesson.id]) missing.push(lesson.id);
}
ok(missing.length === 0,
  `every lesson that asks for a calculation has a sheet to do it on — missing: ${missing.join(', ')}`);

// Kind is NOT asserted: a lesson whose dominant need is spatial gets a diagram
// sheet and still calculates. What matters is that paper exists.
const kinds = new Set(
  numericLessons.filter((l) => LESSON_PRINTOUTS[l.id]).map((l) => LESSON_PRINTOUTS[l.id].kind)
);
ok([...kinds].every((k) => k && typeof k === 'string'),
  'every sheet on a calculating lesson declares a kind the printer knows');

// ---- 2. the sheets are real, and written per lesson ---------------------
const covered = numericLessons
  .filter((l) => !isExam(l) && !FINISHED_BEFORE_SHEETS_EXISTED.includes(l.id))
  .map((l) => [l.id, LESSON_PRINTOUTS[l.id]])
  .filter(([, sheet]) => sheet);

ok(covered.every(([, s]) => Array.isArray(s.prompts) && s.prompts.length >= 3),
  'every working sheet carries at least three prompts');
ok(covered.every(([, s]) => s.prompts.every((p) => typeof p === 'string' && p.trim().length > 25)),
  'no prompt is a stub');
ok(covered.every(([, s]) => typeof s.title === 'string' && s.title.trim().length > 0),
  'every working sheet has a title');

const titles = covered.map(([, s]) => s.title);
ok(new Set(titles).size === titles.length,
  'no two working sheets share a title — a template stamped across lessons is the busywork the framework refuses');
const firstPrompts = covered.map(([, s]) => s.prompts[0]);
ok(new Set(firstPrompts).size === firstPrompts.length,
  '...and no two open with the same line, which is how a template shows itself');

// ---- 3. the renderer says it, once, for all of them ---------------------
/**
 * ---- WHY THIS READS THE SYNTAX TREE AND NOT THE TEXT ----
 *
 * The first version of these three assertions was `/on paper/.test(card)` plus
 * `/question\.type === 'numeric'/.test(card)`. Mutation-testing walked
 * straight through it: replacing the guard condition with `{false && (` left
 * BOTH strings in the file -- the placeholder ternary mentions numeric too --
 * so the line was dead on screen and the check stayed green.
 *
 * A substring is not evidence that the text is REACHABLE. So this parses the
 * component and insists the paper line lives inside a branch actually gated on
 * the question being numeric.
 */
const cardPath = 'src/components/Lesson/QuestionCard.jsx';
const card = read(cardPath);
const { parse } = await import(moduleUrl('node_modules/@babel/parser/lib/index.js'));
const ast = parse(card, { sourceType: 'module', plugins: ['jsx'] });

const textOf = (node) => {
  let out = '';
  const walk = (n) => {
    if (!n || typeof n !== 'object') return;
    if (Array.isArray(n)) return n.forEach(walk);
    if (n.type === 'JSXText') out += n.value;
    if (n.type === 'StringLiteral') out += n.value;
    for (const k in n) { if (k !== 'loc') walk(n[k]); }
  };
  walk(node);
  return out.replace(/\s+/g, ' ');
};

const isNumericTest = (n) =>
  n && n.type === 'BinaryExpression' && n.operator === '===' &&
  n.right && n.right.type === 'StringLiteral' && n.right.value === 'numeric' &&
  n.left && n.left.type === 'MemberExpression' && n.left.property?.name === 'type';

let gatedPaperLine = false;
let numericGates = 0;
const walkAst = (n) => {
  if (!n || typeof n !== 'object') return;
  if (Array.isArray(n)) return n.forEach(walkAst);
  if (n.type === 'LogicalExpression' && n.operator === '&&' && isNumericTest(n.left)) {
    numericGates += 1;
    if (/on paper/i.test(textOf(n.right))) gatedPaperLine = true;
  }
  if (n.type === 'ConditionalExpression' && isNumericTest(n.test)) numericGates += 1;
  for (const k in n) { if (k !== 'loc') walkAst(n[k]); }
};
walkAst(ast.program);

ok(numericGates > 0,
  'the question renderer branches on the question being numeric');
ok(gatedPaperLine,
  'the "work it on paper" line sits INSIDE that numeric branch, so it actually reaches him');
ok((card.match(/on paper/gi) || []).length <= 2,
  '...and is written once, not pasted around the file');

if (fails.length) {
  console.log(`\n${pass} passed, ${fails.length} failed`);
  fails.forEach((f) => console.log(`  FAIL: ${f}`));
  console.log(`\n${fails.length} CHECK(S) FAILED`);
  process.exit(1);
}
console.log(`verify-numeric-working: ${pass} checks passed`);
