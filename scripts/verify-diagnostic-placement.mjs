// ---------------------------------------------------------------------------
// A PLACEMENT IS A CLAIM ABOUT WHAT HE CAN BE RELIED ON TO DO.
// Run: ACADEMY=lamar node scripts/verify-diagnostic-placement.mjs
//
// Built Nov 30, 2026, after the parent handed over his IXL Diagnostic Action
// Plan (Aug 7, 2026) and said "we do something similar". The thing worth
// copying is the shape: a band per strand and a named next skill carrying its
// grade. The 0-1300 number is not copyable -- it rests on IXL's normed sample.
//
// The failure this guard exists to prevent is a placement that flatters. A
// report that says "6th-7th grade" when he answered one sixth-grade item right
// and three wrong would send his mother to the wrong lesson, and she is using
// this to plan a year.
// ---------------------------------------------------------------------------
import './lib/academy-under-test.mjs';
import { academyUnderTest } from './lib/academy-under-test.mjs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const moduleUrl = (rel) => pathToFileURL(path.join(REPO, rel)).href;

const { placeStrand, placeDiagnostic, gradeLabel } = await import(moduleUrl('src/lib/diagnosticPlacement.js'));
const { MATH_DIAGNOSTIC } = await import(moduleUrl(`src/academies/${academyUnderTest}/data/diagnostics/math7.js`));

let pass = 0;
const fails = [];
const ok = (cond, label) => (cond ? (pass += 1) : fails.push(label));

// ---- 1. the content is shaped the way the engine requires ---------------
const D = MATH_DIAGNOSTIC;
ok(D.strands.length >= 5, `the diagnostic ladders several strands (${D.strands.length})`);
for (const s of D.strands) {
  const grades = s.items.map((i) => i.grade);
  ok(grades.every((g, i) => i === 0 || grades[i - 1] < g),
    `${s.id}: items climb one grade at a time, which is what makes a placement possible`);
  ok(grades.length >= 3, `${s.id}: a ladder needs at least three rungs`);
  ok(s.items.every((i) => i.o.filter((o) => o.ok).length === 1),
    `${s.id}: every item has exactly one correct answer`);
  ok(s.items.every((i) => i.o.filter((o) => !o.ok).every((o) => o.m && o.m.length > 10)),
    `${s.id}: every wrong option names the mistake it catches`);
  ok(s.items.every((i) => i.skill && i.re), `${s.id}: every item carries a skill name and a reteach note`);
}
/** A ladder that cannot reach below grade level cannot find a child who is below it. */
ok(Math.min(...D.strands.flatMap((s) => s.items.map((i) => i.grade))) <= 5,
  'the ladders reach down to 5th grade or lower — his August Fractions band was 370–570, a FIFTH grade recommendation, and a 7th-grade-only test cannot locate that');

// ---- 2. the strict rule ------------------------------------------------
const strand = {
  id: 't', label: 'Test', items: [
    { grade: 4, skill: 'four', re: 'r', o: [{ t: 'a', ok: true }, { t: 'b', m: 'mistake b' }] },
    { grade: 5, skill: 'five', re: 'r', o: [{ t: 'a', ok: true }, { t: 'b', m: 'mistake b' }] },
    { grade: 6, skill: 'six', re: 'r', o: [{ t: 'a', ok: true }, { t: 'b', m: 'mistake b' }] },
    { grade: 7, skill: 'seven', re: 'r', o: [{ t: 'a', ok: true }, { t: 'b', m: 'mistake b' }] }
  ]
};
const R = (...v) => Object.fromEntries(v.map((x, i) => [i, x]));
const C = 0, W = 1;

let r = placeStrand(strand, R(C, C, W, W));
ok(r.placedAt === 5 && r.band === '5th–6th grade',
  `two right then a miss places at the last reliable rung (got ${r.band})`);
ok(r.nextSkill?.skill === 'six', 'the next skill is the one he first missed');

r = placeStrand(strand, R(W, W, W, W));
ok(r.state === 'below' && /below 4th/.test(r.band), `all wrong reads as below the ladder (got ${r.band})`);
ok(r.placedAt === null, 'below the ladder has no placement grade');

r = placeStrand(strand, R(C, C, C, C));
ok(r.state === 'at-or-above' && /at or above 7th/.test(r.band),
  `a clean ladder reads as at-or-above the top rung, never beyond it (got ${r.band})`);
ok(r.nextSkill === null, 'a clean ladder recommends nothing');

// THE FLATTERING-PLACEMENT TEST: one lucky high answer must not lift him.
r = placeStrand(strand, R(C, W, W, C));
ok(r.placedAt === 4 && r.band === '4th–5th grade',
  `a right answer ABOVE the first miss does not raise the placement (got ${r.band})`);
ok(r.inconsistent === true,
  'but it IS flagged as inconsistent, so the report can say the pattern was uneven rather than hide it');
ok(r.correct === 2, 'the raw count still reports both right answers');

// A skip is not a pass.
r = placeStrand(strand, { 0: C, 1: null, 2: C, 3: C });
ok(r.placedAt === 4, 'a skipped rung stops the ladder — a skip is never counted as demonstrated');
ok(/Skipped/.test(r.misses.find((m) => m.grade === 5)?.mistake || ''),
  'a skipped item is reported as skipped, not as a wrong answer');

// ---- 3. misses carry what she needs to act --------------------------
r = placeStrand(strand, R(C, W, W, W));
const miss = r.misses[0];
ok(miss.chose === 'b' && miss.mistake === 'mistake b' && miss.correctAnswer === 'a' && miss.reteach === 'r',
  'each miss reports what he chose, the mistake it signals, the right answer and the reteach');

// ---- 4. the whole report ---------------------------------------------
const responses = {};
for (const s of D.strands) {
  s.items.forEach((item, i) => {
    const ci = item.o.findIndex((o) => o.ok);
    // right up to 6th everywhere, except fractions which stops after 4th
    const right = s.id === 'fractions' ? item.grade <= 4 : item.grade <= 6;
    responses[`${s.id}:${i}`] = right ? ci : (ci + 1) % item.o.length;
  });
}
const out = placeDiagnostic(D, responses);
ok(out.strands.length === D.strands.length, 'every strand is reported');
ok(out.lowest.strandId === 'fractions',
  `the weakest strand is identified (got ${out.lowest.strandId}) — this is the one she acts on`);
ok(out.spread !== null && out.spread >= 1, 'the spread between strongest and weakest is reported');
ok(out.strands.every((s) => s.ixlBand), 'each strand carries his August IXL band for comparison');
ok(out.total === 24 && out.correct > 0 && out.correct < out.total, 'the raw total is reported alongside');

// ---- 5. no fabricated norm-referenced score --------------------------
const text = JSON.stringify(out);
ok(!/percentile/i.test(text), 'the report invents no percentile');
ok(!/gradeEquivalent|grade_equivalent/i.test(text), 'and no grade-equivalent score');
ok(!/\b(1[0-3]\d{2})\b/.test(JSON.stringify(out.strands.map((s) => s.band))),
  'and no 0–1300 scale number — that scale belongs to IXL’s normed sample');

ok(gradeLabel(4) === '4th' && gradeLabel(1) === '1st' && gradeLabel(2) === '2nd' && gradeLabel(3) === '3rd',
  'grade labels read correctly');

if (fails.length) {
  console.log(`\n${pass} passed, ${fails.length} failed`);
  fails.forEach((f) => console.log(`  FAIL: ${f}`));
  console.log(`\n${fails.length} CHECK(S) FAILED`);
  process.exit(1);
}
console.log(`verify-diagnostic-placement: ${pass} checks passed`);
