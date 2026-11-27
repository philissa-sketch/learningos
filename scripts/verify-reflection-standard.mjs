// ---------------------------------------------------------------------------
// A REFLECTION HAS TO BE A REFLECTION.
// Run: node scripts/verify-reflection-standard.mjs
//
// Her words, as his teacher: "I have informed him multiple times that he should
// be writing in paragraphs so I know that he is learning." Until Nov 26 2026
// the box accepted "d" and advanced.
//
// The fixtures below are HIS REAL ANSWERS, taken from the Nov 23 export — the
// twenty-five that fell at or under two words, and a sample of the forty-five
// that ran past ten. A rule that lets any of the first group through, or stops
// any of the second, is the wrong rule, and inventing test strings would not
// have told us that.
// ---------------------------------------------------------------------------
import fs from 'node:fs';
import { checkReflection, reflectionWords, REFLECTION_MIN_WORDS, REFLECTION_MIN_DISTINCT } from '../src/lib/reflectionStandard.js';

let pass = 0;
const fails = [];
const ok = (cond, label) => (cond ? (pass += 1) : fails.push(label));

// ---- 1. his real one-word answers, every one of them -----------------------
const HIS_REJECTED = [
  'ASDFGHJKL;', 'asdfghjkl;', 'fortnit', 'mile stone', 'access control',
  'hard', 'intresting', 'ok', 'interesting', 'cool', 'no good', 'd', 'bad', "';p;"
];
for (const t of HIS_REJECTED) {
  ok(!checkReflection(t).ok, `rejected, as it must be: ${JSON.stringify(t)}`);
}
ok(!checkReflection('').ok, 'an empty box cannot continue');
// The empty box must read 0, not 1. ''.trim().split(/\s+/) yields [''] — one
// element — so without the filter the screen greets him with "1 / 15" before
// he has typed anything. The gate is unaffected, which is exactly why this
// needs its own check: a mutation here changes what he sees, not what passes.
ok(checkReflection('').words === 0, 'an empty box counts as zero words, not one');
ok(checkReflection('   ').words === 0, 'whitespace counts as zero words too');
ok(!checkReflection('   ').ok, 'whitespace is not an answer');

// ---- 2. his real good answers must still pass ------------------------------
// Shape and length taken from the 45 reflections he wrote over ten words.
const HIS_ACCEPTED = [
  'Drag is the force that pushes back on a plane when it moves through the air and it gets stronger the faster you go',
  'The Wright brothers were the first to fly a powered plane because they figured out how to steer it not just get it off the ground',
  'Racial reclassification means the census changed what race people were listed as which makes it really hard to trace a family line back'
];
for (const t of HIS_ACCEPTED) {
  const r = checkReflection(t);
  ok(r.ok, `accepted, as it must be (${r.words} words): ${JSON.stringify(t.slice(0, 40))}…`);
}

// ---- 3. the counts the screen shows him ------------------------------------
{
  const r = checkReflection('drag slows the plane down');
  ok(r.words === 5, 'words are counted');
  ok(r.needed === REFLECTION_MIN_WORDS - 5, 'it says exactly how many more are needed');
  ok(/more word/.test(r.message), '...and says so in words, not just a number');
  ok(checkReflection('a b c').needed === REFLECTION_MIN_WORDS - 3, 'the remaining count tracks the text');
  ok(reflectionWords('  two   spaced   words  ').length === 3, 'runs of whitespace do not inflate the count');
}

// ---- 4. the padding cheat --------------------------------------------------
{
  const padded = Array(30).fill('ok').join(' ');
  const r = checkReflection(padded);
  ok(!r.ok, 'thirty copies of "ok" clears the word count and is still refused');
  ok(r.reason === 'repetitive', '...and is refused for the right reason');
  ok(/same word/.test(r.message), '...and told why');
  const nearlyPadded = Array(25).fill('drag').concat(['air']).join(' ');
  ok(!checkReflection(nearlyPadded).ok, 'two distinct words in twenty-six is still padding');
}

// ---- 5. the floors are coherent at any setting -----------------------------
{
  // a short setting must not demand more distinct words than words
  const r = checkReflection('one two three four five', 5, 8);
  ok(r.ok, 'on a 5-word setting, 5 different words passes — the distinct floor never exceeds the word floor');
  ok(REFLECTION_MIN_DISTINCT <= REFLECTION_MIN_WORDS, 'the shipped defaults are coherent');
  ok(checkReflection('a '.repeat(40), 20, 8).ok === false, 'the default distinct floor still bites at the default word floor');
}

// ---- 6. THE REAL HANDLER, EXECUTED -----------------------------------------
// Sections 1-5 test the rule. This tests that the screen actually applies it:
// a handler that still saved on a short answer would pass everything above.
const src = fs.readFileSync('src/engine/LessonEngine.jsx', 'utf8');
const start = src.indexOf('const handleReflectContinue = () => {');
ok(start > -1, 'the reflect handler was found');
let depth = 0, end = -1;
for (let i = src.indexOf('{', start); i < src.length; i += 1) {
  if (src[i] === '{') depth += 1;
  else if (src[i] === '}') { depth -= 1; if (depth === 0) { end = i + 1; break; } }
}
const handlerSrc = src.slice(start, end);

function runHandler(text) {
  const saved = [];
  let advanced = 0, cleared = 0;
  const fn = new Function(
    'reflectionText', 'checkReflection', 'recordSelfExplanation', 'setReflectionText', 'advanceFromBeat', 'lesson', 'activeBeat',
    `${handlerSrc}; handleReflectContinue(); `
  );
  fn(
    text, checkReflection,
    (lessonId, label, t) => saved.push({ lessonId, label, t }),
    () => { cleared += 1; },
    () => { advanced += 1; },
    { id: 'ae7-drag-2' }, { label: 'Drag' }
  );
  return { saved, advanced, cleared };
}

{
  const short = runHandler('ok');
  ok(short.saved.length === 0, 'the real handler saves nothing for "ok"');
  ok(short.advanced === 0, '...and does not advance past the beat');
}
{
  const good = runHandler(HIS_ACCEPTED[0]);
  ok(good.saved.length === 1, 'the real handler saves a real answer');
  ok(good.saved[0].lessonId === 'ae7-drag-2', '...against the right lesson');
  ok(good.advanced === 1, '...and advances');
}
{
  ok(runHandler('').saved.length === 0, 'an empty box saves nothing');
  ok(runHandler(Array(30).fill('ok').join(' ')).saved.length === 0, 'padding saves nothing');
}

// ---- 7. the button is gated too, not just the handler ----------------------
ok(
  /disabled=\{!reflectionStatus\.ok\}/.test(src),
  'the Continue button is disabled until the standard is met'
);
ok(
  /reflectionStatus\.words\s*\}?\s*\/\s*\{?\s*REFLECTION_MIN_WORDS/.test(src),
  'he can see his word count against the target while he types'
);
ok(
  /const reflectionStatus = checkReflection\(reflectionText\)/.test(src),
  'the screen judges with the shared rule, not a second copy of it'
);

// ---------------------------------------------------------------------------
for (const f of fails) console.log('FAIL  ' + f);
console.log(`\n${pass} passed / ${fails.length} failed`);
process.exit(fails.length ? 1 : 0);
