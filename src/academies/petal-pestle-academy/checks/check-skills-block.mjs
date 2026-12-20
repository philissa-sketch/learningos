// ---------------------------------------------------------------------------
// check-skills-block.mjs — the Skills Block (added Nov 30 2026).
//
// Two halves. The first runs lib/skillsBlock.js's own pure functions and
// checks their output directly — the adaptive math tier never runs away in
// either direction, a scrambled word is never the word itself, every fact
// generated is actually true arithmetic, and the Sentence Fix bank is well
// formed. The second reads four source files AS TEXT and asserts the wiring
// a runtime test cannot easily reach from here: the schedule's 'skills'
// subject actually resolves to a screen, the screen is actually routed, the
// petal award exists, and the result is actually persisted — the same
// "read every call site as text" approach check-khan-units uses, because a
// disconnected wire looks identical to a connected one until something tries
// to use it.
//
// Run: node checks/check-skills-block.mjs        (self-test: --self-test)
// ---------------------------------------------------------------------------
import { readFileSync, cpSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';

const here = dirname(fileURLToPath(import.meta.url));
const arg = process.argv.find((a) => a.startsWith('--root='));
const root = arg ? arg.slice(7) : join(here, '..');

if (process.argv.includes('--self-test')) {
  const bugs = {
    'math tier can climb past the top': (s) =>
      s.replace('Math.min(MATH_TIER_COUNT, tier + 1)', 'tier + 1'),
    'math tier can drop below 1': (s) =>
      s.replace('Math.max(1, tier - 1)', 'tier - 1'),
    'tier moves up after two right instead of three': (s) =>
      s.replace('if (streak >= 3) return { tier: Math.min', 'if (streak >= 2) return { tier: Math.min'),
    'tier moves down after three wrong instead of two': (s) =>
      s.replace('if (streak >= 2) return { tier: Math.max', 'if (streak >= 3) return { tier: Math.max'),
    'Mon/Wed back to the 80-minute plan (Math Fluency part not 10 min)': (s) =>
      s.replace('parts: { math: 10, reading: 10, review: 10 }', 'parts: { math: 25, reading: 25, review: 30 }'),
    'Friday runs the short plan instead of the check-in': (s) =>
      s.replace('if (dow === 5) return SKILLS_BLOCK_PLAN.checkIn;', ''),
    'a re-run check-in on the same Friday is stored twice': (s) =>
      s.replace('const rest = (checkIns || []).filter((c) => c.dayKey !== record.dayKey);', 'const rest = checkIns || [];'),
    'a math set can repeat the same fact twice': (s) =>
      s.replace('if (seenPrompts.has(item.prompt)) continue;', 'if (false) continue;'),
    'word unscramble can hand back the real word': (s) =>
      s.replace(
        "while (out.toLowerCase() === word.toLowerCase() && guard < 20) {",
        'while (false && guard < 20) {'
      )
  };
  let ok = true;
  for (const [name, f] of Object.entries(bugs)) {
    const d = mkdtempSync(join(tmpdir(), 'csb-'));
    cpSync(join(here, '..'), d, { recursive: true });
    const file = join(d, 'lib/skillsBlock.js');
    const a = readFileSync(file, 'utf8');
    const b = f(a);
    if (a === b) {
      console.log('CANNOT apply:', name);
      ok = false;
      continue;
    }
    writeFileSync(file, b);
    const r = spawnSync('node', [join(d, 'checks/check-skills-block.mjs'), '--root=' + d], { encoding: 'utf8' });
    console.log((r.status !== 0 ? 'caught   ' : 'MISSED   ') + name);
    if (r.status === 0) ok = false;
  }

  // ---- wiring mutations: each on its OWN source file, each run against a
  // fresh copy, so one wiring bug never masks the next one. ----
  const wiringBugs = [
    {
      name: 'the schedule block no longer resolves to a screen (lib/blockLinks.js)',
      file: 'lib/blockLinks.js',
      f: (s) => s.replace("if (subject === 'skills') {", "if (subject === 'skillsX') {")
    },
    {
      name: 'the Skills Block petal award is gone (config/assessment.js)',
      file: 'config/assessment.js',
      f: (s) => s.replace('skillsBlock: 4,', '')
    },
    {
      name: "Her School no longer routes to the Skills Block screen (screens/HerSchool/HerSchool.jsx)",
      file: 'screens/HerSchool/HerSchool.jsx',
      f: (s) => s.replace("view === 'skillsBlock'", "view === 'skillsBlockX'")
    },
    {
      name: 'a finished session is no longer persisted (store/useAppStore.js)',
      file: 'store/useAppStore.js',
      f: (s) => s.replace("writeMeta('skillsBlockState', nextState);", '')
    }
  ];
  for (const bug of wiringBugs) {
    const d = mkdtempSync(join(tmpdir(), 'csb-'));
    cpSync(join(here, '..'), d, { recursive: true });
    const file = join(d, bug.file);
    const a = readFileSync(file, 'utf8');
    const b = bug.f(a);
    if (a === b) {
      console.log('CANNOT apply:', bug.name);
      ok = false;
      continue;
    }
    writeFileSync(file, b);
    const r = spawnSync('node', [join(d, 'checks/check-skills-block.mjs'), '--root=' + d], { encoding: 'utf8' });
    console.log((r.status !== 0 ? 'caught   ' : 'MISSED   ') + bug.name);
    if (r.status === 0) ok = false;
  }

  process.exit(ok ? 0 : 1);
}

const fails = [];
const m = await import(pathToFileURL(join(root, 'lib/skillsBlock.js')).href + '?t=' + Date.now());
const { SENTENCE_FIX_BANK } = await import(
  pathToFileURL(join(root, 'data/skillsBlock/sentenceFixBank.js')).href + '?t=' + Date.now()
);

// ---------------------------------------------------------------------------
// 1. THE SESSION PLAN — full Mon/Wed (the 80-minute, three-part version since
// Dec 4 2026: Math Fluency 25, Reading & Writing Foundations 25,
// Missed-Questions Review 30), shorter blended Tue/Thu, the check-in on Friday,
// every track present in all three (never dropped to save time — the Nov 30
// 2026 approval's own words).
// ---------------------------------------------------------------------------
const MONDAY = new Date('2026-11-30T00:00:00');
const TUESDAY = new Date('2026-12-01T00:00:00');
const WEDNESDAY = new Date('2026-12-02T00:00:00');
const THURSDAY = new Date('2026-12-03T00:00:00');
const FRIDAY = new Date('2026-12-04T00:00:00');

for (const [name, date] of [['Monday', MONDAY], ['Wednesday', WEDNESDAY]]) {
  const p = m.skillsBlockPlanForDay(date);
  if (JSON.stringify(p) !== JSON.stringify(m.SKILLS_BLOCK_PLAN.full)) fails.push(`${name} should run the full plan`);
}
for (const [name, date] of [['Tuesday', TUESDAY], ['Thursday', THURSDAY]]) {
  const p = m.skillsBlockPlanForDay(date);
  if (JSON.stringify(p) !== JSON.stringify(m.SKILLS_BLOCK_PLAN.short)) fails.push(`${name} should run the short plan`);
}
if (m.skillsBlockPlanForDay(FRIDAY) !== m.SKILLS_BLOCK_PLAN.checkIn) fails.push('Friday should run the Skills Check-In plan');
if (m.SKILLS_BLOCK_PLAN.checkIn?.kind !== 'checkIn') fails.push("the check-in plan is not marked kind: 'checkIn' — the screen would not save it as a check-in");

// The 30-minute three-part Mon/Wed version, as decided Dec 20 2026 (it was 80
// minutes from Dec 4 and was ticked 11 times, really done 5).
const parts = m.SKILLS_BLOCK_PLAN.full.parts || {};
if (parts.math !== 10 || parts.reading !== 10 || parts.review !== 10) {
  fails.push(`Mon/Wed parts should be Math Fluency 10 / Reading & Writing 10 / Review 10 (got ${JSON.stringify(parts)})`);
}
// The check-in is SHORT — smaller than the full session in every track.
for (const track of ['math', 'wordUnscramble', 'sentenceFix', 'review']) {
  if (!(m.SKILLS_BLOCK_PLAN.checkIn[track] < m.SKILLS_BLOCK_PLAN.full[track])) {
    fails.push(`the Friday check-in is not shorter than the full session on ${track}`);
  }
}

// Check-in records: tallies are right, one per Friday, newest first, capped.
const rec = m.buildCheckInRecord({
  dayKey: '2026-12-04', mathTierStart: 2, mathTierEnd: 3,
  mathOutcomes: [true, true, false], readingOutcomes: [true], reviewOutcomes: []
});
if (rec.math.right !== 2 || rec.math.total !== 3) fails.push('buildCheckInRecord miscounts math');
if (rec.reading.right !== 1 || rec.reading.total !== 1) fails.push('buildCheckInRecord miscounts reading');
if (rec.review.total !== 0) fails.push('buildCheckInRecord invents review results');
let hist = m.addCheckIn([], rec);
hist = m.addCheckIn(hist, { ...rec, math: { right: 3, total: 3 } });
if (hist.length !== 1) fails.push('re-running the check-in on the same Friday stored it twice');
hist = m.addCheckIn(hist, { ...rec, dayKey: '2026-12-11' });
if (hist[0].dayKey !== '2026-12-11') fails.push('addCheckIn does not keep the newest check-in first');
let big = [];
for (let k = 0; k < m.CHECK_IN_HISTORY_LIMIT + 5; k++) big = m.addCheckIn(big, { ...rec, dayKey: `d${k}` });
if (big.length !== m.CHECK_IN_HISTORY_LIMIT) fails.push('check-in history is not capped');
for (const [key, plan] of Object.entries(m.SKILLS_BLOCK_PLAN)) {
  for (const track of ['math', 'wordUnscramble', 'sentenceFix', 'review']) {
    if (!(plan[track] > 0)) fails.push(`${key} plan drops the ${track} track (every track must run every day)`);
  }
}

// ---------------------------------------------------------------------------
// 2. MATH FLUENCY — every tier generates CORRECT arithmetic, fill-in only
// (no choices field anywhere on an item), no duplicate prompt within a set,
// and the adaptive tier never leaves [1, MATH_TIER_COUNT].
// ---------------------------------------------------------------------------
function arithmeticIsTrue(prompt, answer) {
  const match = prompt.match(/^(\d+) (.) (\d+)$/u);
  if (!match) return false;
  const [, aStr, op, bStr] = match;
  const a = Number(aStr);
  const b = Number(bStr);
  const want = Number(answer);
  if (op === '+') return a + b === want;
  if (op === '−') return a - b === want;
  if (op === '×') return a * b === want;
  if (op === '÷') return b !== 0 && a / b === want && Number.isInteger(want);
  return false;
}

for (let tier = 1; tier <= m.MATH_TIER_COUNT; tier++) {
  if (!m.MATH_TIER_LABELS[tier]) fails.push(`tier ${tier} has no label in MATH_TIER_LABELS`);
  const set = m.buildMathSet(tier, 6, `check-seed-${tier}`);
  if (set.length !== 6) fails.push(`tier ${tier}: asked for 6 facts, got ${set.length}`);
  const prompts = new Set();
  for (const item of set) {
    if (prompts.has(item.prompt)) fails.push(`tier ${tier}: the fact "${item.prompt}" was generated twice in one set`);
    prompts.add(item.prompt);
    if ('choices' in item) fails.push(`tier ${tier}: a math fact carries multiple-choice "choices" — it must be fill-in only`);
    if (!arithmeticIsTrue(item.prompt, item.answer)) {
      fails.push(`tier ${tier}: "${item.prompt} = ${item.answer}" is not correct arithmetic`);
    }
  }
  const single = m.generateMathItem(tier, `check-single-${tier}`);
  if (!arithmeticIsTrue(single.prompt, single.answer)) {
    fails.push(`generateMathItem tier ${tier}: "${single.prompt} = ${single.answer}" is not correct arithmetic`);
  }
}

// Tier 1 (addition, 0-9 and 0-9) has only 100 distinct facts, so a set of 30
// is big enough that the dedup guard above is near-certain to be exercised —
// a set of 6 (the real session size) mostly isn't, which is why this is its
// own stress check rather than folded into the loop above.
const dedupStress = m.buildMathSet(1, 30, 'check-dedup-stress');
if (new Set(dedupStress.map((x) => x.prompt)).size !== dedupStress.length) {
  fails.push('a 30-item tier-1 math set contains a duplicate fact — the dedup guard in buildMathSet is broken');
}

// Tier adjustment never runs away past the ladder's ends.
let hi = { tier: m.MATH_TIER_COUNT, correctStreak: 0, wrongStreak: 0 };
for (let i = 0; i < 10; i++) hi = m.applyMathOutcome(hi, true);
if (hi.tier > m.MATH_TIER_COUNT) fails.push(`the math tier climbed past ${m.MATH_TIER_COUNT} after ten correct answers at the top`);
let lo = { tier: 1, correctStreak: 0, wrongStreak: 0 };
for (let i = 0; i < 10; i++) lo = m.applyMathOutcome(lo, false);
if (lo.tier < 1) fails.push('the math tier dropped below 1 after ten wrong answers at the bottom');

// Three right in a row moves up one tier, exactly, and resets both streaks.
let mid = { tier: 2, correctStreak: 0, wrongStreak: 0 };
mid = m.applyMathOutcome(mid, true);
mid = m.applyMathOutcome(mid, true);
if (mid.tier !== 2) fails.push('the math tier moved up after only two right answers');
mid = m.applyMathOutcome(mid, true);
if (mid.tier !== 3) fails.push('three right answers in a row did not move the math tier up by one');
if (mid.correctStreak !== 0 || mid.wrongStreak !== 0) fails.push('a tier change did not reset both streaks');

// Two wrong in a row moves down one tier, exactly.
let down = { tier: 3, correctStreak: 0, wrongStreak: 0 };
down = m.applyMathOutcome(down, false);
if (down.tier !== 3) fails.push('the math tier moved down after only one wrong answer');
down = m.applyMathOutcome(down, false);
if (down.tier !== 2) fails.push('two wrong answers in a row did not move the math tier down by one');

if (!m.gradeMathAnswer({ answer: '12' }, ' 12 ')) fails.push('gradeMathAnswer should trim surrounding whitespace');
if (m.gradeMathAnswer({ answer: '12' }, '13')) fails.push('gradeMathAnswer accepted a wrong answer');

// ---------------------------------------------------------------------------
// 3. WORD UNSCRAMBLE — her real current spelling list, never the real word
// handed back as its own "scrambled" version, fill-in only.
// ---------------------------------------------------------------------------
const words = [
  { word: 'black' }, { word: 'plant' }, { word: 'glass' }, { word: 'stamp' },
  { word: 'crab' }, { word: 'split' }, { word: 'twist' }, { word: 'drink' }
];
const wu = m.buildWordUnscramble(words, 5, 'check-wu-seed');
if (wu.length !== 5) fails.push(`word unscramble: asked for 5, got ${wu.length}`);
for (const item of wu) {
  if (item.scrambled.toLowerCase() === item.word.toLowerCase()) {
    fails.push(`word unscramble: "${item.word}" was handed back unscrambled`);
  }
  if ('choices' in item) fails.push(`word unscramble: "${item.word}" carries "choices" — it must be fill-in only`);
  if (!m.gradeWordUnscramble(item, item.word)) fails.push(`word unscramble: typing "${item.word}" back was not graded correct`);
  if (!m.gradeWordUnscramble(item, ` ${item.word.toUpperCase()} `)) {
    fails.push(`word unscramble: grading is not trimmed/case-insensitive for "${item.word}"`);
  }
}

// ---------------------------------------------------------------------------
// 4. SENTENCE FIX BANK — well formed, fill-in, unique ids.
// ---------------------------------------------------------------------------
const seenIds = new Set();
for (const item of SENTENCE_FIX_BANK) {
  if (seenIds.has(item.id)) fails.push(`sentence fix bank: duplicate id "${item.id}"`);
  seenIds.add(item.id);
  if ('choices' in item) fails.push(`sentence fix bank: "${item.id}" carries "choices" — it must be fill-in only`);
  if (!item.answer || !String(item.answer).trim()) fails.push(`sentence fix bank: "${item.id}" has no answer`);
  if (!item.skill) fails.push(`sentence fix bank: "${item.id}" has no skill label (needed for the Grown-Up Corner)`);
}
if (SENTENCE_FIX_BANK.length < 20) fails.push(`sentence fix bank has only ${SENTENCE_FIX_BANK.length} items — too thin to avoid quick repeats`);

const sf = m.pickSentenceFix(5, 'check-sf-seed', []);
if (sf.length !== 5) fails.push(`pickSentenceFix: asked for 5 with nothing recent, got ${sf.length}`);
const recent = sf.map((x) => x.id);
const sf2 = m.pickSentenceFix(5, 'check-sf-seed-2', recent);
if (sf2.some((x) => recent.includes(x.id)) && SENTENCE_FIX_BANK.length - recent.length >= 5) {
  fails.push('pickSentenceFix repeated a recently-seen item while enough fresh ones were available');
}

// ---------------------------------------------------------------------------
// 5. MISSED-QUESTIONS REVIEW — reuses pickWarmUp's pool, honors the exclude
// list (so a session never repeats this morning's warm-up).
// ---------------------------------------------------------------------------
const dayKey = '2026-11-30';
const reviewItems = {
  'q-1': { questionId: 'q-1', box: 0, dueOn: '2026-11-29', lastSeen: '2026-11-20', seen: 2, missed: 1 },
  'q-2': { questionId: 'q-2', box: 0, dueOn: '2026-11-29', lastSeen: '2026-11-20', seen: 2, missed: 1 },
  'q-3': { questionId: 'q-3', box: 0, dueOn: '2026-11-29', lastSeen: '2026-11-20', seen: 2, missed: 1 }
};
const pool = ['q-1', 'q-2', 'q-3'];
const picked = m.pickSkillsReview(reviewItems, dayKey, pool, ['q-1'], 5);
if (picked.includes('q-1')) fails.push('pickSkillsReview returned an id that was explicitly excluded');
if (!picked.includes('q-2') || !picked.includes('q-3')) fails.push('pickSkillsReview dropped an eligible, unexcluded, due item');

// ---------------------------------------------------------------------------
// 6. WIRING — read as text, because a disconnected wire runs clean in every
// unit test above and simply does nothing on her screen.
// ---------------------------------------------------------------------------
function readText(path) {
  return readFileSync(join(root, path), 'utf8');
}

const blockLinks = readText('lib/blockLinks.js');
if (!blockLinks.includes("subject === 'skills'")) fails.push("lib/blockLinks.js no longer resolves subject 'skills' to anything");
if (!blockLinks.includes("view: 'skillsBlock'")) fails.push("lib/blockLinks.js's 'skills' case no longer points at the 'skillsBlock' screen");
if (!blockLinks.includes("['skills', 'Skills Block")) fails.push('SUBJECT_OPTIONS no longer lists the Skills Block for the Grown-Up Corner');

const assessment = readText('config/assessment.js');
if (!/skillsBlock:\s*\d/.test(assessment)) fails.push('config/assessment.js no longer defines a PETALS.skillsBlock award');

const herSchool = readText('screens/HerSchool/HerSchool.jsx');
if (!herSchool.includes("view === 'skillsBlock'") || !herSchool.includes('<SkillsBlockView')) {
  fails.push("screens/HerSchool/HerSchool.jsx no longer routes the 'skillsBlock' view to SkillsBlockView");
}

const store = readText('store/useAppStore.js');
if (!store.includes('async recordSkillsBlockSession')) fails.push('store/useAppStore.js no longer defines recordSkillsBlockSession');
if (!store.includes("writeMeta('skillsBlockState'")) fails.push('recordSkillsBlockSession no longer persists skillsBlockState');
if (!store.includes('PETALS.skillsBlock')) fails.push('recordSkillsBlockSession no longer awards PETALS.skillsBlock');
if (!store.includes('buildCheckInRecord(') || !/recentSentenceFixIds,\s*checkIns\s*\}/.test(store)) {
  fails.push('recordSkillsBlockSession no longer saves Friday check-ins into skillsBlockState.checkIns');
}
const view = readText('components/SkillsBlock/SkillsBlockView.jsx');
if (!view.includes('checkIn: isCheckIn')) fails.push('SkillsBlockView no longer tells the store a Friday session is a check-in');
// The one rule that must never be true: this file must not feed the Skills
// Block's math or reading tracks into attempts (her real gradebook record).
// It is fine — and intended — for recordSkillsBlockSession to call
// recordReview/recordItemEvents for the Missed-Questions Review track, since
// those items are real bank questions reusing the exact same spaced-review
// plumbing the morning warm-up already uses.
const sessionFnMatch = store.match(/async recordSkillsBlockSession\([^]*?\n  \},/);
if (sessionFnMatch && /attempts:/.test(sessionFnMatch[0])) {
  fails.push('recordSkillsBlockSession appears to write to `attempts` — the Skills Block must never touch her graded record');
}

const panel = readText('components/Parent/SkillsBlockPanel.jsx');
if (!panel.includes('skillsBlockState') || !panel.includes('MATH_TIER_LABELS')) {
  fails.push('components/Parent/SkillsBlockPanel.jsx is missing, or no longer reads the Skills Block state it exists to show');
}

if (fails.length) {
  console.log('FAIL\n- ' + fails.join('\n- '));
  process.exit(1);
}
console.log(
  'PASS: every math tier generates correct, non-repeating, fill-in-only facts; the adaptive tier never leaves ' +
  `[1, ${m.MATH_TIER_COUNT}]; Word Unscramble never hands back the real word; the Sentence Fix bank is well ` +
  'formed and fill-in-only; Missed-Questions Review honors its exclude list; every track runs on both day ' +
  'shapes (30-minute three-part Mon/Wed, short Tue/Thu, check-in Friday); check-ins are tallied, one per Friday, ' +
  'capped; and the schedule block, the petal award, the screen route, the store action, and the parent panel ' +
  'are all wired together.'
);
