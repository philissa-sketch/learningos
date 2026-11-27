// ---------------------------------------------------------------------------
// GRAMMAR AND READING ARE TWO STRANDS OF ONE SUBJECT, AND NEITHER GATES THE OTHER.
// Run: ACADEMY=lamar node scripts/verify-grammar-strand.mjs
//
// ---- WHAT THE PARENT DECIDED (Nov 27, 2026) ----
//
// "so we can remove grammar 5th and 6th, add the 7th and 8th in its place."
//
// Reading carried 58 rows and thirty were grammar, in three passes over the
// same nine topics. The 5th-6th and 7th-8th courses have IDENTICAL unit titles
// and differ only in level, and he had already scored eight A+ and two A- on
// those topics in the foundations course. The 5th-6th rung rested on a
// placement from a diagnostic since cancelled, so its evidence could never
// refresh. It is gone; grammar is one pass at the right level, in Q2.
//
// ---- AND WHY THE TWO STRANDS WERE SPLIT APART ----
//
// Implemented alone, that change put the Q2 grammar BEHIND A READING EXAM.
// `levelRank` reads the first number in a level label, so a grammar course
// spanning `7th-8th` ranked equal to `7th` reading and sorted after it: an
// unsat 7th-grade reading challenge shut every grammar row, while the grammar
// foundations challenge he had already PASSED — the gate meant to open 7th-8th
// grammar — opened nothing.
//
// Measured on the real record: 9 rows reachable on one ladder, 18 on two.
//
// A ladder answers "has the level below this been earned." Within a strand
// that is a real question. Across strands it is the wrong question, and a lock
// is the wrong answer to it.
// ---------------------------------------------------------------------------
import './lib/academy-under-test.mjs';
import fs from 'node:fs';
import { academyUnderTest } from './lib/academy-under-test.mjs';
import {
  ladderState, ladderStatesByStrand, rowIsLockedByStrand, strandOf, ladderStrands, MAIN_STRAND
} from '../src/lib/gradeLadder.js';

let pass = 0;
const fails = [];
const ok = (cond, label) => (cond ? (pass += 1) : fails.push(label));
const eq = (a, b, label) => ok(JSON.stringify(a) === JSON.stringify(b), `${label} (got ${JSON.stringify(a)})`);

const store = fs.readFileSync('src/store/useAppStore.js', 'utf8');
const { GRAMMAR_COURSES, grammarUnitUrl } =
  await import(`../src/academies/${academyUnderTest}/data/khan/grammarCourseOrder.js`);

// ---- 1. one grammar pass, at the right level, in Q2 ----------------------
{
  const spec = store.slice(store.indexOf('const GRAMMAR_LADDER_SPEC = ['), store.indexOf('];', store.indexOf('const GRAMMAR_LADDER_SPEC = [')));
  ok(!/courseId: 'g56'/.test(spec), "the 5th-6th course is no longer seeded — it was the third pass over nine topics he had already mastered");
  ok(/courseId: 'g78', batchLabel: 'Q2 2026-2027'/.test(spec), 'the 7th-8th course sits in Q2, in its place');
  ok((spec.match(/courseId: 'g78'/g) || []).length === 1, 'and in ONE rung, not split across quarters');
  ok(/unitIndexes: \[0, 1, 2, 3, 4, 5, 6, 7, 8\]/.test(spec), 'carrying all nine of its units');
  ok(/challenge: true, gradeLevel: '7th-8th'/.test(spec), 'with its course challenge');
  ok(!/'Q3 2026-2027'/.test(spec) && !/'Q4 2026-2027'/.test(spec), 'Q3 and Q4 carry no grammar at all');
  ok(/RETIRED_GRAMMAR_COURSE_IDS = \['g56'\]/.test(store), 'the dropped course is named as retired');
  ok(!/https:\/\/www\.khanacademy\.org\/ela\/5th-and-6th/.test(store),
    'by COURSE ID, not by link — no curriculum is written into the store');
}

// ---- 2. the dropped course's rows leave, and only the untouched ones ------
{
  ok(/retiredGrammarUrls\.has\(a\.khanAcademyUrl\)/.test(store), 'retirement matches on the Khan address');
  const pass_ = store.slice(store.indexOf('const retiredGrammarIds'), store.indexOf('const retiredGrammarIds') + 400);
  ok(/!a\.completed/.test(pass_), 'a unit he finished is never retired');
  ok(/!a\.grade/.test(pass_), 'and neither is one carrying a grade — that is his transcript');
  ok(/a\.subject === 'reading'/.test(pass_), 'and it only ever touches this subject');
  // ordering: the retire pass must sit BELOW the seeder, per verify-retired-slots-stay-retired
  ok(store.indexOf('const retiredGrammarUrls') > store.indexOf('if (grammarLadderMissing.length > 0)'),
    'retirement runs AFTER the seeding — above it, a seeder that does not know about the retirement rebuilds the rows every boot');
}

// ---- 3. every grammar row is marked, from the course data, not the title --
{
  ok(/allGrammarUrls\.has\(a\.khanAcademyUrl\)/.test(store), 'the strand is stamped by address');
  ok(!/strand.*skillTitle|skillTitle.*'grammar'/i.test(store.slice(store.indexOf('const allGrammarUrls'), store.indexOf('const retiredGrammarUrls'))),
    'and never by title — ten of these rows are called "Parts of speech: the noun", with grammar nowhere in them');
  ok(/a\.strand !== 'grammar'/.test(store), 'idempotent — only unmarked rows are written');
  // the address set really does cover every course, including the foundations
  const urls = new Set();
  for (const [id, c] of Object.entries(GRAMMAR_COURSES)) {
    for (const u of c.units || []) urls.add(grammarUnitUrl(id, u.slug));
    if (c.challengePath) urls.add('https://www.khanacademy.org' + c.challengePath);
  }
  ok(urls.size >= 28, `every grammar course contributes its addresses (${urls.size})`);
  const foundations = GRAMMAR_COURSES.general;
  ok(Boolean(foundations?.challengePath), 'the foundations course has a challenge — it is the gate that opens 7th-8th grammar');
  ok(urls.has('https://www.khanacademy.org' + foundations.challengePath),
    'and its address is in the set, so the challenge he already passed lands on the grammar ladder');
}

// ---- 4. the ladders, run ------------------------------------------------
{
  const rows = [
    // grammar: foundations passed, 7th-8th waiting
    ...Array.from({ length: 10 }, (_, i) => ({ id: i + 1, gradeLevel: '5th', strand: 'grammar', completed: true })),
    { id: 11, gradeLevel: '5th', strand: 'grammar', isCourseChallenge: true, completed: true, gradePercent: 92 },
    ...Array.from({ length: 9 }, (_, i) => ({ id: 20 + i, gradeLevel: '7th-8th', strand: 'grammar' })),
    { id: 29, gradeLevel: '7th-8th', strand: 'grammar', isCourseChallenge: true },
    // reading: 7th in progress, its challenge unsat, 8th above it
    ...Array.from({ length: 12 }, (_, i) => ({ id: 40 + i, gradeLevel: '7th', completed: i < 3 })),
    { id: 52, gradeLevel: '7th', isCourseChallenge: true },
    ...Array.from({ length: 10 }, (_, i) => ({ id: 60 + i, gradeLevel: '8th' })),
    { id: 70, gradeLevel: '8th', isCourseChallenge: true }
  ];
  const ladders = ladderStatesByStrand(rows);
  eq(ladderStrands(rows), [MAIN_STRAND, 'grammar'], 'two strands, main first');

  const g78 = rows.find((r) => r.id === 20);
  ok(!rowIsLockedByStrand(ladders, g78),
    'the 7th-8th grammar work is OPEN — the foundations challenge he passed is what opens it');
  const eighth = rows.find((r) => r.id === 60);
  ok(rowIsLockedByStrand(ladders, eighth),
    '8th-grade reading is still shut behind the 7th-grade reading challenge — the gate she chose still holds');
  const seventh = rows.find((r) => r.id === 40);
  ok(!rowIsLockedByStrand(ladders, seventh), '7th-grade reading is open');
  ok(!rowIsLockedByStrand(ladders, rows.find((r) => r.id === 29)), 'a challenge is never locked, in either strand');

  // the whole point, stated as a count
  const openCount = rows.filter((r) => !r.completed && !rowIsLockedByStrand(ladders, r)).length;
  const oneLadder = ladderState(rows);
  const openOnOne = rows.filter((r) => !r.completed && !r.isCourseChallenge
    && (oneLadder.find((x) => x.level === r.gradeLevel)?.locked !== true)).length;
  ok(openCount > openOnOne,
    `two ladders reach more of his work than one (${openCount} vs ${openOnOne})`);

  // an unsat reading challenge must not reach across
  const readingBlocks = oneLadder.find((x) => x.level === '7th-8th');
  ok(readingBlocks?.locked === true,
    'on ONE ladder the grammar rung is locked — this is the behaviour being replaced, asserted so the comparison is real');
}

// ---- 4b. the lock is judged against the row's OWN strand ----------------
/**
 * The case that distinguishes "asks the right ladder" from "asks the main
 * ladder and gets lucky". Section 4's grammar rows sit at `7th-8th`, a level
 * the reading ladder does not carry, so looking them up on the WRONG ladder
 * returns no rung and therefore no lock — the right answer by accident.
 *
 * Here both strands carry a level named `8th`. On its own strand it is the
 * lowest rung and open; on the reading strand it is shut behind the 7th-grade
 * challenge. Only a lookup against the row's own strand gets this right.
 */
{
  const rows = [
    { id: 1, gradeLevel: '8th', strand: 'grammar' },
    { id: 2, gradeLevel: '8th', strand: 'grammar', isCourseChallenge: true },
    ...Array.from({ length: 5 }, (_, i) => ({ id: 10 + i, gradeLevel: '7th' })),
    { id: 15, gradeLevel: '7th', isCourseChallenge: true },
    { id: 16, gradeLevel: '8th' },
    { id: 17, gradeLevel: '8th', isCourseChallenge: true }
  ];
  const ladders = ladderStatesByStrand(rows);
  ok(!rowIsLockedByStrand(ladders, rows.find((r) => r.id === 1)),
    'a grammar row at a level the reading ladder also carries is judged on ITS OWN ladder, and is open');
  ok(rowIsLockedByStrand(ladders, rows.find((r) => r.id === 16)),
    'while the reading row at that same level stays shut behind the reading challenge');
  ok(ladders.get('grammar').length === 1 && ladders.get(MAIN_STRAND).length === 2,
    'each ladder is built from its own strand\'s rows alone');
}

// ---- 5. a subject with one strand is untouched ---------------------------
{
  const maths = [
    ...Array.from({ length: 16 }, (_, i) => ({ id: i + 1, gradeLevel: '5th', completed: true })),
    { id: 17, gradeLevel: '5th', isCourseChallenge: true, completed: true, gradePercent: 100 },
    ...Array.from({ length: 11 }, (_, i) => ({ id: 20 + i, gradeLevel: '6th' })),
    { id: 31, gradeLevel: '6th', isCourseChallenge: true },
    ...Array.from({ length: 21 }, (_, i) => ({ id: 40 + i, gradeLevel: '7th' }))
  ];
  const byStrand = ladderStatesByStrand(maths);
  eq([...byStrand.keys()], [MAIN_STRAND], 'a subject with no strands has exactly one ladder');
  const plain = ladderState(maths);
  eq(byStrand.get(MAIN_STRAND), plain, 'and it is the SAME ladder it always was — maths is unchanged');
  ok(rowIsLockedByStrand(byStrand, maths.find((r) => r.id === 40)),
    '7th-grade maths is still shut behind the 6th-grade challenge');
  ok(strandOf({ gradeLevel: '7th' }) === MAIN_STRAND, 'a row with no strand belongs to the main strand');
  ok(strandOf(null) === MAIN_STRAND, 'and so does nothing at all, rather than crashing');
}

// ---- 6. the screens use the strand-aware functions ----------------------
{
  const card = fs.readFileSync('src/components/Dashboard/KhanAcademyMissionsCard.jsx', 'utf8');
  ok(/ladderStatesByStrand/.test(card), 'his board builds one ladder per strand');
  ok(!/\browIsLocked\(/.test(card), 'and asks the strand-aware question, never the subject-wide one');
  ok(/strandOf\(l\) === shutStrand/.test(card),
    'the door names a test from the strand that is actually shut, so the key it shows would open these rows');
  const ladderCard = fs.readFileSync('src/components/Dashboard/GradeLadderCard.jsx', 'utf8');
  ok(/strandOf\(r\) === strand/.test(ladderCard), 'her ladder view is per strand too');
  ok(/strand = MAIN_STRAND/.test(ladderCard), 'defaulting to the main strand, so maths reads exactly as before');
}

if (fails.length) {
  console.error(`\nverify-grammar-strand: ${pass} passed, ${fails.length} FAILED\n`);
  for (const f of fails) console.error(`  ✗ ${f}`);
  process.exit(1);
}
console.log(`verify-grammar-strand: ${pass} checks passed`);
