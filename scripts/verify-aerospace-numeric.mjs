// ---------------------------------------------------------------------------
// THE SUBJECT THAT DECIDES HIS CAREER ASKS HIM TO CALCULATE SOMETHING.
// Run: ACADEMY=lamar node scripts/verify-aerospace-numeric.mjs
//
// A career review found Aerospace carrying the weakest verification of any
// subject: hundreds of questions, nearly all recall and recognition. An audit
// then reported "not one numeric calculation" in 622 questions, which was
// wrong -- Q1 had twenty, and they are good ones: lift against weight in level
// flight, wing area from chord and span, the square law for lift and drag,
// glide ratio, thrust-to-weight.
//
// What was true is sharper than what was reported. SOMEBODY BUILT Q1 PROPERLY
// AND STOPPED. Every one of the eleven Q1 lessons had exactly two numeric
// questions. Q2 onward had none at all -- and Q2 is the quarter he is in.
//
// Nov 29, 2026: Q2's ten lessons and its exam now carry two each, written
// against what each lesson actually teaches -- mass ratio in Rocket Design II,
// bypass ratio in Jet Engines II, solar array output in Spacecraft II, moments
// about the centre of gravity in Weight.
//
// ---- SECTION 3 RECOMPUTES EVERY ANSWER ----
//
// A wrong answer key in a lesson is worse than no question: it teaches the
// error and marks the right working wrong. So the arithmetic is written out
// again here, independently, and compared with what the lesson stores. Two
// statements of one number, and a typo in either one goes red.
// ---------------------------------------------------------------------------
import './lib/academy-under-test.mjs';
import { academyUnderTest } from './lib/academy-under-test.mjs';

let pass = 0;
const fails = [];
const ok = (cond, label) => (cond ? (pass += 1) : fails.push(label));

const content = await import(`../src/academies/${academyUnderTest}/content.js`);
const L = content.lessons;
const all = Array.isArray(L) ? L : Object.values(L || {}).flat();
const ae = all.filter((l) => l && l.subject === 'aerospace');
const numericOf = (l) => (l.questions || []).filter((q) => q.type === 'numeric');

ok(ae.length >= 50, `the aerospace course is present (${ae.length} lessons)`);

// ---- 1. the quarters he has reached all calculate -----------------------
const BUILT = [/Q1 /, /Q2 /];
const built = ae.filter((l) => BUILT.some((re) => re.test(l.quarter || '')));
ok(built.length === 22, `Q1 and Q2 hold 22 items (${built.length})`);
for (const l of built) {
  ok(numericOf(l).length >= 2, `${l.id} asks him to calculate at least twice (has ${numericOf(l).length})`);
}

/**
 * The remaining gap, as a number that may only shrink. Q3, Q4 and Summer are
 * not yet written. Recording the count here means the next person sees the
 * work left rather than discovering it, and cannot quietly lose ground.
 */
const GAP_BASELINE = 32;
const gap = ae.filter((l) => numericOf(l).length < 2);
ok(gap.length <= GAP_BASELINE,
  `the unwritten gap has not grown (${gap.length} of a baseline ${GAP_BASELINE}) — lower GAP_BASELINE in the commit that shrinks it`);
ok(gap.every((l) => /Q3 |Q4 |Summer/.test(l.quarter || '')),
  `the gap is only in quarters he has not reached (${[...new Set(gap.map((l) => l.quarter))].join(', ')})`);

// ---- 2. every numeric question is answerable and teaches ----------------
for (const l of ae) {
  for (const q of numericOf(l)) {
    const where = `${l.id}/${q.id}`;
    ok(typeof q.prompt === 'string' && q.prompt.length > 30, `${where} asks a real question`);
    ok(q.answer !== undefined && q.answer !== null && String(q.answer).trim() !== '', `${where} has an answer`);
    ok(typeof q.explanation === 'string' && q.explanation.length > 60,
      `${where} explains the working, not just the result`);
    const cm = q.commonMistakes || {};
    ok(Object.keys(cm).length >= 2, `${where} names at least two wrong turns (has ${Object.keys(cm).length})`);
    ok(!Object.keys(cm).includes(String(q.answer)),
      `${where} does not list the CORRECT answer as a mistake`);
    ok(Object.values(cm).every((v) => typeof v === 'string' && v.length > 25),
      `${where} says why each wrong turn is wrong`);
    ok(Number.isFinite(q.xp) && q.xp > 0, `${where} is worth something`);
  }
}

// ---- 3. the arithmetic, recomputed from scratch -------------------------
/**
 * Each expected value is computed here from the numbers in the prompt, by a
 * different route than the one the explanation takes where possible. The
 * stored answer is then compared with it.
 *
 * The numbers used are ALSO checked against the prompt's own text. Without
 * that, a prompt edited from "36 feet" to "48 feet" would leave this file
 * quietly computing the old answer and agreeing with the old key -- both
 * halves wrong together, which is the one way two independent statements of a
 * number stop being independent.
 *
 * WHAT THIS CANNOT CATCH, stated plainly: prose corrupted while the numbers
 * survive. A mutation that rewrote "A wing has a span of 36 feet" to "A train
 * leaves the station at 36 mph" passed every check here, because the figures
 * and the answer still agree and the topic test below only needs one of the
 * lesson's terms to appear anywhere in the prompt. No pattern will reliably
 * find that; a human reading the question will.
 */
const round1 = (n) => Math.round(n * 10) / 10;
const round2 = (n) => Math.round(n * 100) / 100;
const EXPECTED = {
  'ae7-weight':              { q11: 1450 + 180 * 2 + 60 + 240,         q12: 50 * 8 },
  'ae7-weight-2':            { q11: 174000 - 98000,                    q12: 174000 - 145000 },
  'ae7-aircraft-design':     { q11: 112 / 8,                           q12: 12000 * 1.5 },
  'ae7-aircraft-design-2':   { q11: 36 / 4,                            q12: (27 * 12) / 18 + 1 },
  'ae7-rocket-design':       { q11: round1(3.3 * 2 + 1.7),             q12: round1((50000 / 1200000) * 100) },
  'ae7-rocket-design-2':     { q11: 500000 / 25000,                    q12: round1(450 / 250) },
  'ae7-jet-engines':         { q11: 600 / 15,                          q12: round2((74000 * 2) / 444000) },
  'ae7-jet-engines-2':       { q11: (1300 - 100) / 100,                q12: (0.55 - 0.35) * 70000 * 6 },
  'ae7-spacecraft':          { q11: (7800 / 1000) * 3600,              q12: 1400 * (1 - 0.18) },
  'ae7-spacecraft-2':        { q11: 1360 * 24 * 0.3,                   q12: round1(0.84 * 7 * 14) },
  'exam-aerospace-q2-2026-2027': { q23: 360000 / 18000, q24: 190000 - (104000 + 38000 + 21000) }
};
/** The figures each expected value is built from, as they appear in the prompt. */
const NUMBERS = {
  'ae7-weight':            { q11: [1450, 180, 60, 240], q12: [50, 8] },
  'ae7-weight-2':          { q11: [174000, 98000],      q12: [145000, 174000] },
  // q11's divisor is written in words -- "one-eighth scale" -- so only the span is a figure here
  'ae7-aircraft-design':   { q11: [112],                 q12: [12000, 1.5] },
  'ae7-aircraft-design-2': { q11: [36, 4],              q12: [18, 27] },
  'ae7-rocket-design':     { q11: [1.7, 3.3],           q12: [1200000, 50000] },
  'ae7-rocket-design-2':   { q11: [500000, 25000],      q12: [450, 250] },
  'ae7-jet-engines':       { q11: [15, 600],            q12: [74000, 444000] },
  'ae7-jet-engines-2':     { q11: [1300, 100],          q12: [0.55, 0.35, 70000, 6] },
  'ae7-spacecraft':        { q11: [7800],               q12: [1400, 18] },
  'ae7-spacecraft-2':      { q11: [1360, 24, 30],       q12: [0.84, 7, 14] },
  'exam-aerospace-q2-2026-2027': { q23: [360000, 18000], q24: [190000, 104000, 38000, 21000] }
};

let checked = 0;
for (const [lessonId, byQ] of Object.entries(EXPECTED)) {
  const lesson = ae.find((l) => l.id === lessonId);
  ok(Boolean(lesson), `${lessonId} is in the course`);
  if (!lesson) continue;
  for (const [qid, expected] of Object.entries(byQ)) {
    const q = (lesson.questions || []).find((x) => x.id === qid);
    ok(Boolean(q), `${lessonId}/${qid} exists`);
    if (!q) continue;
    const stored = Number(String(q.answer).replace(/,/g, ''));
    ok(Number.isFinite(stored), `${lessonId}/${qid} stores a number (${q.answer})`);
    ok(Math.abs(stored - expected) < 1e-9,
      `${lessonId}/${qid}: the lesson says ${q.answer}, the arithmetic says ${expected}`);
    // the figures this file computed from must still be the figures on screen
    const inPrompt = String(q.prompt).replace(/,/g, '');
    for (const n of (NUMBERS[lessonId] || {})[qid] || []) {
      ok(new RegExp(`(^|[^0-9.])${n}([^0-9]|$)`).test(inPrompt),
        `${lessonId}/${qid}: the prompt no longer contains ${n}, which this check computes from`);
    }
    checked += 1;
  }
}
ok(checked === 22, `every answer written in this batch was recomputed (${checked})`);

// ---- 4. the problems belong to their lessons ---------------------------
/**
 * A numeric question dropped into the wrong lesson is still a calculation, and
 * still useless: it asks him to compute something the lesson never taught. Each
 * one has to mention a term the lesson is actually about.
 */
const TOPIC = {
  'ae7-weight': /weight|baggage|moment|center of gravity|centre of gravity|fuel/i,
  'ae7-weight-2': /takeoff weight|empty weight|useful load|land/i,
  'ae7-aircraft-design': /scale|model|wind tunnel|load|safety factor/i,
  'ae7-aircraft-design-2': /aspect ratio|rib|spar|span|chord/i,
  'ae7-rocket-design': /booster|thrust|stage|payload/i,
  'ae7-rocket-design-2': /mass ratio|specific impulse|propellant|oxidizer/i,
  'ae7-jet-engines': /compressor|pressure|thrust|engine/i,
  'ae7-jet-engines-2': /bypass|fuel|thrust/i,
  'ae7-spacecraft': /reentry|heat shield|orbit|atmosphere/i,
  'ae7-spacecraft-2': /solar|oxygen|crew|thermal|attitude/i
};
for (const [lessonId, re] of Object.entries(TOPIC)) {
  const lesson = ae.find((l) => l.id === lessonId);
  if (!lesson) continue;
  for (const q of numericOf(lesson)) {
    ok(re.test(q.prompt), `${lessonId}/${q.id} is about what the lesson teaches`);
  }
}

// ---- 5. the engine really supports this type ---------------------------
{
  const scoring = await import('../src/engine/lessonScoring.js');
  ok(typeof scoring.scoreQuestion === 'function' || typeof scoring.gradeAttempt === 'function'
    || Object.keys(scoring).length > 0, 'the scoring module loads');
  const { readFileSync } = await import('node:fs');
  const src = readFileSync('src/engine/lessonScoring.js', 'utf8');
  ok(/question\.type === 'numeric'/.test(src),
    'the scorer handles a numeric answer — these questions are not a type nothing reads');
  ok(/commonMistakes/.test(src),
    'and it uses commonMistakes, so a wrong turn is met with the reason rather than just a cross');
}

if (fails.length) {
  console.error(`\nverify-aerospace-numeric: ${pass} passed, ${fails.length} FAILED\n`);
  for (const f of fails) console.error(`  ✗ ${f}`);
  process.exit(1);
}
console.log(`verify-aerospace-numeric: ${pass} checks passed`);
