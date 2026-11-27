// ---------------------------------------------------------------------------
// WORK ALREADY GRADED IS NOT GRADED COLD A SECOND TIME.
// Run: node scripts/verify-writing-repeats.mjs
//
// Six pieces in one real record had been graded twice. Two were copies of a
// single submission. The other four were the SAME TEXT, character for
// character, submitted again weeks later — and every one scored higher the
// second time:
//
//   design documentation   D- "Not your writings."  ->  C, nine weeks later
//   lab report             D- "This isn't an experiment." -> B+, two days later
//   space journal          B+                        ->  A+, two weeks later
//   project survey         A+ 97                     ->  A+ 100, seven weeks later
//
// Nothing was done wrong at the keyboard. The grading screen shows one entry at
// a time and shows the entry alone, so a piece already seen and rejected
// arrives looking new. The judgment made weeks earlier was nowhere on the page.
//
// ---- SECTION 5 IS THE IMPORTANT ONE ----
//
// The obvious fix — widening the import's match key so identical text lands on
// the existing row — DESTROYS the record it was meant to protect. The grade
// rule for a row on both machines is monotonic by `gradedAt`: the later grade
// wins. Collapsing the pair overwrites "Not your writings." with the passing
// grade that followed it. Section 5 forbids that key, in writing, so the next
// person to spot the duplicate rows does not helpfully delete the evidence.
// ---------------------------------------------------------------------------
import fs from 'node:fs';
import {
  textFingerprint, writingIdentity, priorGradingsOf, repeatedTextGroups
} from '../src/lib/writingHistory.js';

let pass = 0;
const fails = [];
const ok = (cond, label) => (cond ? (pass += 1) : fails.push(label));
const eq = (a, b, label) => ok(JSON.stringify(a) === JSON.stringify(b), `${label} (got ${JSON.stringify(a)})`);

// The six real groups, as they sit in the record.
const REAL = [
  { id: 18, promptId: 'gd7-project-sun-survey', text: 'I took pictures of the locations of the sun on the buckets.', wordCount: 70, completedAt: '2026-09-11T13:49:48Z', gradedAt: '2026-09-11', grade: 'A+', gradePercent: 97, gradeNote: "I wrote this for you, but I won't complete it again." },
  { id: 43, promptId: 'gd7-project-sun-survey', text: 'I took pictures of the locations of the sun on the buckets.', wordCount: 70, completedAt: '2026-10-28T17:24:58Z', gradedAt: '2026-10-28', grade: 'A+', gradePercent: 100 },
  { id: 25, promptId: 'w7-design-documentation', text: 'Short Research Report: Mars Ingenuity Helicopter', wordCount: 264, completedAt: '2026-09-21T18:59:30Z', gradedAt: '2026-10-02', grade: 'D-', gradePercent: 60, gradeNote: 'Not your writings.' },
  { id: 75, promptId: 'w7-design-documentation', text: 'Short Research Report: Mars Ingenuity Helicopter', wordCount: 264, completedAt: '2026-11-23T18:52:24Z', gradedAt: '2026-11-27', grade: 'C', gradePercent: 73 },
  { id: 56, promptId: 'w7-lab-report', text: 'Place one standard piston on the ground facing forward.', wordCount: 162, completedAt: '2026-11-02T21:53:13Z', gradedAt: '2026-11-04', grade: 'D-', gradePercent: 60, gradeNote: "This isn't an experiment." },
  { id: 58, promptId: 'w7-lab-report', text: 'Place one standard piston on the ground facing forward.', wordCount: 162, completedAt: '2026-11-04T18:57:45Z', gradedAt: '2026-11-16', grade: 'B+', gradePercent: 87 },
  { id: 50, promptId: 'w7-space-journal', text: 'This month I read about the N159 nebula.', wordCount: 131, completedAt: '2026-11-02T15:16:50Z', gradedAt: '2026-11-04', grade: 'B+', gradePercent: 87 },
  { id: 60, promptId: 'w7-space-journal', text: 'This month I read about the N159 nebula.', wordCount: 131, completedAt: '2026-11-16T19:41:23Z', gradedAt: '2026-11-27', grade: 'A+', gradePercent: 100 },
  { id: 33, promptId: 'w7-paragraph', text: 'Aerospace engineers must use both math and creativity.', wordCount: 116, completedAt: '2026-10-13T13:41:54Z', gradedAt: '2026-10-23', grade: 'A+', gradePercent: 100 },
  { id: 45, promptId: 'w7-paragraph', text: 'Aerospace engineers must use both math and creativity.', wordCount: 116, completedAt: '2026-10-13T13:41:35Z', gradedAt: '2026-11-02', grade: 'A+', gradePercent: 100 },
  // and one piece written twice with DIFFERENT words, which must never match
  { id: 90, promptId: 'w7-lab-report', text: 'I dissolved salt in water at four temperatures and timed it.', wordCount: 150, completedAt: '2026-11-20T10:00:00Z', gradedAt: '2026-11-21', grade: 'A', gradePercent: 94 },
  // and an ungraded entry, which is not a prior judgment
  { id: 91, promptId: 'w7-space-journal', text: 'This month I read about the N159 nebula.', wordCount: 131, completedAt: '2026-11-25T09:00:00Z', grade: null, gradePercent: null },
  // an ungraded entry written BEFORE a graded one, so "only graded counts" is load-bearing
  { id: 10, promptId: 'w7-paragraph', text: 'Aerospace engineers must use both math and creativity.', wordCount: 116, completedAt: '2026-10-01T08:00:00Z', grade: null, gradePercent: null },
  // two copies of one submission sharing the exact instant — the id breaks the tie
  { id: 101, promptId: 'w7-mission-report', text: 'The rocket reached apogee at four seconds.', wordCount: 40, completedAt: '2026-10-05T12:00:00Z', gradedAt: '2026-10-06', grade: 'B', gradePercent: 85 },
  { id: 102, promptId: 'w7-mission-report', text: 'The rocket reached apogee at four seconds.', wordCount: 40, completedAt: '2026-10-05T12:00:00Z', gradedAt: '2026-10-07', grade: 'A', gradePercent: 94 }
];

// ---- 1. the comparison form -------------------------------------------
{
  eq(textFingerprint('  Same   TEXT\n here '), 'same text here', 'whitespace collapses and case drops');
  ok(textFingerprint('a, b') !== textFingerprint('a b'), 'punctuation is content and is NOT normalised away');
  ok(textFingerprint('the end') !== textFingerprint('the ending'), 'and neither is wording');
  eq(textFingerprint(null), '', 'nothing at all is the empty form, not a crash');
  ok(writingIdentity({ promptId: 'a', text: 'x' }) !== writingIdentity({ promptId: 'b', text: 'x' }),
    'the same words under a different prompt are a different piece');
}

// ---- 2. what the screen is told ---------------------------------------
{
  const nov = REAL.find((e) => e.id === 75);
  const prior = priorGradingsOf(REAL, nov);
  eq(prior.length, 1, 'the November resubmission is told about the September grading');
  eq(prior[0].grade, 'D-', 'with the grade it was given');
  eq(prior[0].gradeNote, 'Not your writings.', 'and the note that was written on it');

  const sep = REAL.find((e) => e.id === 25);
  eq(priorGradingsOf(REAL, sep), [], 'the FIRST submission is told nothing — there was nothing before it');

  const labA = REAL.find((e) => e.id === 58);
  eq(priorGradingsOf(REAL, labA).map((p) => p.gradeNote), ["This isn't an experiment."],
    'the lab report resubmission carries the note from the piece before it');

  const other = REAL.find((e) => e.id === 90);
  eq(priorGradingsOf(REAL, other), [], 'a genuinely different piece under the same prompt matches nothing');

  const ungraded = REAL.find((e) => e.id === 91);
  eq(priorGradingsOf(REAL, ungraded).map((p) => p.id), [50, 60],
    'an entry still being graded is told about both earlier gradings of the same words');
  ok(priorGradingsOf(REAL, REAL.find((e) => e.id === 50)).every((p) => p.id !== 91),
    'and an UNGRADED entry is never reported as a prior judgment');

  ok(REAL.every((e) => priorGradingsOf(REAL, e).every((p) => p.id !== e.id)),
    'no entry is ever its own predecessor');
  ok(priorGradingsOf(REAL, REAL.find((e) => e.id === 33)).every((p) => p.id !== 10),
    'an UNGRADED entry written earlier is not a prior judgment — there is no judgment in it');
  // two copies of one submission, same instant: the id breaks the tie so the
  // duplicate is reported rather than both going silent
  eq(priorGradingsOf(REAL, REAL.find((e) => e.id === 102)).map((p) => p.id), [101],
    'a same-instant duplicate IS reported — ordering on time alone would make the pair mutually invisible');
  eq(priorGradingsOf(REAL, REAL.find((e) => e.id === 101)), [],
    'and only in one direction, so it is reported once');
  eq(priorGradingsOf([], nov), [], 'an empty record reports nothing');
  eq(priorGradingsOf(REAL, null), [], 'and no entry at all does not crash');
}

// ---- 3. the whole picture, for a sheet --------------------------------
{
  const groups = repeatedTextGroups(REAL);
  eq(groups.length, 6, 'six pieces were graded more than once');
  eq(groups.map((g) => g.promptId),
    ['gd7-project-sun-survey', 'w7-design-documentation', 'w7-paragraph', 'w7-mission-report', 'w7-space-journal', 'w7-lab-report'],
    'ordered by when the work was first done — including an ungraded first draft, which is when that piece was begun');
  ok(groups.every((g) => g.gradedCount >= 2), 'every group really has two or more grades on it');
  const rose = groups.filter((g) => g.roseOnRepeat).map((g) => g.promptId);
  eq(rose, ['gd7-project-sun-survey', 'w7-design-documentation', 'w7-mission-report', 'w7-space-journal', 'w7-lab-report'],
    'the repeats that scored higher are named; the one that scored the same is not');
  ok(!groups.some((g) => g.promptId === 'w7-lab-report' && g.entries.some((e) => e.id === 90)),
    'the different lab report is in no group — identical text is the whole test');
  ok(groups.every((g) => g.entries.length >= 2 && g.entries[0].completedAt <= g.entries[1].completedAt),
    'entries inside a group run oldest first');
  eq(repeatedTextGroups([]), [], 'an empty record has no groups');
  eq(repeatedTextGroups([REAL[0]]), [], 'and one entry on its own is not a repeat');
}

// ---- 4. it reaches the grading screen, as a fact ------------------------
{
  const ui = fs.readFileSync('src/components/Dashboard/ParentDashboard.jsx', 'utf8');
  ok(/priorGradingsOf\(allEntries, entry\)/.test(ui), 'the grading row asks the question');
  ok(/Identical text was graded before/.test(ui), 'and the answer is on the screen');
  ok(/p\.gradeNote/.test(ui), 'with the earlier note, which is the part that was missing');
  // a fact, never a verdict — the line the check-problem count already holds
  for (const word of ['cheat', 'plagiar', 'copied', 'dishonest', 'lying', 'lied']) {
    ok(!new RegExp(word, 'i').test(ui.slice(ui.indexOf('Identical text was graded before') - 1800, ui.indexOf('Identical text was graded before') + 800)),
      `the banner never says "${word}" — a second submission and a duplicate copy look identical from here`);
  }
}

// ---- 5. THE ROWS ARE NOT MERGED, AND THAT IS DELIBERATE ----------------
/**
 * The fix that looks right and is not. Merging identical text onto one row
 * lets the monotonic grade rule overwrite the earlier mark with the later one,
 * which deletes "Not your writings." — the only record that the piece was
 * caught. If this check goes red, read the module header before changing it.
 */
{
  const store = fs.readFileSync('src/store/useAppStore.js', 'utf8');
  ok(/const writingKey = \(e\) => `\$\{e\.promptId\}\|\$\{e\.completedAt\}`;/.test(store),
    'the import still matches a writing entry on prompt AND time, so a resubmission stays its own row');
  ok(!/writingKey[\s\S]{0,120}textFingerprint|writingKey[\s\S]{0,120}e\.text/.test(store),
    'the key does NOT include the text — widening it would merge the pair and the later grade would overwrite the earlier one');
  ok(/between two grades, the later gradedAt wins/.test(store),
    'the rule that makes merging destructive is still written down where it applies');
  const hist = fs.readFileSync('src/lib/writingHistory.js', 'utf8');
  ok(/WHY THIS IS NOT FIXED BY MERGING THE ROWS/.test(hist),
    'and the reasoning sits in the module, not only in this check');
  ok(!/updateWritingEntryRecord|deleteWritingEntry/.test(hist),
    'this module reads the record and never writes to it');
}

if (fails.length) {
  console.error(`\nverify-writing-repeats: ${pass} passed, ${fails.length} FAILED\n`);
  for (const f of fails) console.error(`  ✗ ${f}`);
  process.exit(1);
}
console.log(`verify-writing-repeats: ${pass} checks passed`);
