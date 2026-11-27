// ---------------------------------------------------------------------------
// AN END-OF-LEVEL TEST LINKS TO THE TEST, NOT TO THE COURSE.
// Run: node scripts/verify-course-challenge-links.mjs
//
// The grade-level ladder is a hard stop the parent chose: a level does not open
// until the level below it is passed. The one row it NEVER locks is the test
// itself, so that a shut level always has a way through — `rowIsLocked` states
// that outright, calling it "the one mistake that would strand him completely".
//
// Six of those rows were seeded in August carrying the COURSE's address rather
// than the TEST's. Everything else about them was right: flagged, sequenced 99,
// in the correct quarter, driving the gate exactly as designed. They just did
// not reach a test. Four were maths, where the gate is live now.
//
// So the ladder worked and the key opened nothing, which is a worse failure
// than a gate that does not hold — a held gate with a working key is a stall
// anyone can clear, and a held gate with a dead key is a stall that looks like
// the student's fault.
//
// ---- WHY THE REPAIR MAY NEVER BE KEYED ON THE URL ----
//
// Section 4. The ladder's sibling repair upstream finds its rows BY URL, which
// is correct for what it fixes. Pointed at this, it would be exactly wrong: the
// URL is the broken field, so a URL-keyed lookup can only find rows that are
// already right, miss all six, and — because that pass adds what it cannot
// find — write six duplicates alongside them. That is the mechanism that put
// 2,000 phantom rows in this database in August. This guard forbids it.
// ---------------------------------------------------------------------------
import fs from 'node:fs';
import { KHAN_SEED_BATCHES, KHAN_URL_FIXES } from '../src/academies/lamar/data/khanSeed/khanSeedBatches.js';

let pass = 0;
const fails = [];
const ok = (cond, label) => (cond ? (pass += 1) : fails.push(label));
const eq = (a, b, label) => ok(JSON.stringify(a) === JSON.stringify(b), `${label} (got ${JSON.stringify(a)})`);

/** A real end-of-course test address: /test/<course id>:course-challenge */
const IS_TEST_URL = (u) => /^https:\/\/www\.khanacademy\.org\/.+\/test\/[A-Za-z0-9_-]+:course-challenge$/.test(String(u || ''));

const src = fs.readFileSync('src/store/useAppStore.js', 'utf8');

// ---- 1. every seeded end-of-level test reaches a test ----------------------
const seedRows = Object.values(KHAN_SEED_BATCHES).flat().filter((r) => r && typeof r === 'object');
const challenges = seedRows.filter((r) => r.isCourseChallenge);
ok(challenges.length >= 10, `the seed carries the end-of-level tests (found ${challenges.length})`);
for (const r of challenges) {
  ok(IS_TEST_URL(r.khanAcademyUrl), `"${r.skillTitle}" links to the test, not the course (${r.khanAcademyUrl})`);
}
ok(
  !challenges.some((r) => /khanacademy\.org\/(math|ela|science|humanities|computing)\/[^/]+\/?$/.test(String(r.khanAcademyUrl))),
  'no end-of-level test points at a bare course home page'
);
// A flagged row must also sort last in its quarter, or it surfaces as "today's
// lesson" before the units it is meant to come after.
for (const r of challenges) {
  ok(Number(r.sequenceInQuarter) >= 90, `"${r.skillTitle}" still sorts last in its quarter (seq ${r.sequenceInQuarter})`);
}

// ---- 2. the repair list is real and matches real rows ----------------------
const fixes = KHAN_URL_FIXES.courseChallengeUrls;
ok(Array.isArray(fixes), 'the repair list is a list');
eq(fixes.length, 6, 'six rows are repaired — the six that were wrong');
for (const f of fixes) {
  ok(IS_TEST_URL(f.khanAcademyUrl), `repair for "${f.skillTitle}" is a test address`);
  const row = challenges.find((r) => r.subject === f.subject && r.skillTitle === f.skillTitle);
  ok(Boolean(row), `repair for "${f.skillTitle}" matches a real seeded row`);
  if (row) ok(row.khanAcademyUrl === f.khanAcademyUrl, `the seed and the repair agree for "${f.skillTitle}"`);
}
ok(new Set(fixes.map((f) => f.khanAcademyUrl)).size === fixes.length, 'no two repairs share one address');
ok(fixes.every((f) => f.subject && f.skillTitle), 'every repair is keyed on subject AND title');

// ---- 3. run the real repair ------------------------------------------------
const start = src.indexOf('const challengeUrlFixes = khanUrlFixes().courseChallengeUrls;');
ok(start > -1, 'the repair was found in the store');
const mapStart = src.indexOf('khanAcademyAssignments = khanAcademyAssignments.map((a) => {', start);
ok(mapStart > -1, 'the repair runs over the Khan rows');
let depth = 0, end = -1;
for (let i = src.indexOf('{', mapStart); i < src.length; i += 1) {
  if (src[i] === '{') depth += 1;
  else if (src[i] === '}') { depth -= 1; if (depth === 0) { end = src.indexOf(';', i) + 1; break; } }
}
const blockSrc = src.slice(start, end);
ok(blockSrc.length > 200 && blockSrc.includes('corrections.push'), 'the extracted repair is the real one');

function runRepair(rows, { fixList = fixes } = {}) {
  const fn = new Function(
    'khanUrlFixes', 'khanAcademyAssignments',
    'OLD_DUPLICATE_ANTONYMS_URL', 'CORRECTED_ANTONYMS_URL',
    `${blockSrc}; return { rows: khanAcademyAssignments, corrections };`
  );
  return fn(
    () => ({ courseChallengeUrls: fixList }),
    rows,
    KHAN_URL_FIXES.oldAntonymsUrl,
    KHAN_URL_FIXES.correctedAntonymsUrl
  );
}

// the six rows exactly as they sit in her database tonight
const BAD = [
  { id: 1, subject: 'math', skillTitle: '5th Grade Math — Course Challenge', isCourseChallenge: true, khanAcademyUrl: 'https://www.khanacademy.org/math/cc-fifth-grade-math', completed: true, grade: 'A+', gradePercent: 100 },
  { id: 2, subject: 'math', skillTitle: '6th Grade Math — Course Challenge', isCourseChallenge: true, khanAcademyUrl: 'https://www.khanacademy.org/math/cc-sixth-grade-math' },
  { id: 3, subject: 'math', skillTitle: '7th Grade Math — Course Challenge', isCourseChallenge: true, khanAcademyUrl: 'https://www.khanacademy.org/math/cc-seventh-grade-math' },
  { id: 4, subject: 'math', skillTitle: '8th Grade Math — Course Challenge', isCourseChallenge: true, khanAcademyUrl: 'https://www.khanacademy.org/math/cc-eighth-grade-math' },
  { id: 5, subject: 'reading', skillTitle: '7th Grade ELA — Course Challenge', isCourseChallenge: true, khanAcademyUrl: 'https://www.khanacademy.org/ela/7th-grade-reading-and-vocabulary' },
  { id: 6, subject: 'reading', skillTitle: '8th Grade ELA — Course Challenge', isCourseChallenge: true, khanAcademyUrl: 'https://www.khanacademy.org/ela/8th-grade-reading-and-vocabulary' }
];

{
  const r = runRepair(BAD.map((x) => ({ ...x })));
  eq(r.corrections.length, 6, 'all six are repaired in one pass');
  ok(r.rows.every((x) => IS_TEST_URL(x.khanAcademyUrl)), 'every repaired row now reaches a test');
  const fifth = r.rows.find((x) => x.id === 1);
  ok(fifth.completed === true && fifth.grade === 'A+' && fifth.gradePercent === 100,
    'a test he has already passed keeps its completion and its grade — repairing a link must never cost him credit');
  ok(r.rows.every((x, i) => x.id === BAD[i].id), 'no row changes id and none is reordered');
  eq(r.rows.length, 6, 'no row is added — this repairs, it does not seed');
}

// ---- idempotence: a second run writes nothing ------------------------------
{
  const once = runRepair(BAD.map((x) => ({ ...x })));
  const twice = runRepair(once.rows);
  eq(twice.corrections.length, 0, 'a second hydrate writes nothing');
  eq(twice.rows, once.rows, 'and changes nothing');
}

// ---- what it must leave alone ---------------------------------------------
{
  const rows = [
    // she renamed this one herself — it no longer matches, so it is hers
    { id: 10, subject: 'math', skillTitle: 'Sixth grade final (mine)', isCourseChallenge: true, khanAcademyUrl: 'https://www.khanacademy.org/math/cc-sixth-grade-math' },
    // a unit, not a test, that happens to share a title
    { id: 11, subject: 'math', skillTitle: '6th Grade Math — Course Challenge', isCourseChallenge: false, khanAcademyUrl: 'https://www.khanacademy.org/math/cc-sixth-grade-math' },
    // right subject and title, but already correct
    { id: 12, subject: 'math', skillTitle: '6th Grade Math — Course Challenge', isCourseChallenge: true, khanAcademyUrl: 'https://www.khanacademy.org/math/cc-sixth-grade-math/test/x0267d782:course-challenge' },
    // same title, wrong subject
    { id: 13, subject: 'reading', skillTitle: '6th Grade Math — Course Challenge', isCourseChallenge: true, khanAcademyUrl: 'https://www.khanacademy.org/math/cc-sixth-grade-math' }
  ];
  const r = runRepair(rows.map((x) => ({ ...x })));
  eq(r.corrections.length, 0, 'a renamed row, a unit, an already-correct row and a wrong-subject row are all left alone');
  ok(r.rows.find((x) => x.id === 10).khanAcademyUrl === rows[0].khanAcademyUrl, 'a row she renamed is never rewritten');
  ok(r.rows.find((x) => x.id === 11).isCourseChallenge === false, 'a unit is still a unit');
}

// ---- the two older corrections still work ---------------------------------
{
  const rows = [
    { id: 20, subject: 'reading', skillTitle: 'Antonyms, connotation, and word choice (vocabulary)', khanAcademyUrl: KHAN_URL_FIXES.oldAntonymsUrl },
    { id: 21, subject: 'math', skillTitle: 'Rates and Percentages', khanAcademyUrl: 'https://x' }
  ];
  const r = runRepair(rows.map((x) => ({ ...x })));
  ok(r.rows.find((x) => x.id === 20).khanAcademyUrl === KHAN_URL_FIXES.correctedAntonymsUrl,
    'the vocabulary link correction still runs');
  ok(r.rows.find((x) => x.id === 21).skillTitle === 'Fractions, Decimals, and Percentages (including Rates)',
    'the rates retitle still runs');
}

// ---- 4. the repair is NOT keyed on the URL --------------------------------
// The whole point: the URL is the broken field. A lookup built from it finds
// only rows that are already right, and the pass that adds what it cannot find
// would write six duplicates. This is the August field-trip mechanism.
{
  const lookupLine = blockSrc.slice(0, blockSrc.indexOf('const corrections'));
  ok(/\.map\(\(f\) => \[`\$\{f\.subject\}\|\$\{f\.skillTitle\}`/.test(lookupLine),
    'the lookup is keyed on subject and title');
  ok(!/challengeUrlByKey\.get\([^)]*khanAcademyUrl/.test(blockSrc),
    'the lookup is never consulted by URL');
  // behavioural: the repair must find a row precisely BECAUSE its URL is wrong
  const r = runRepair([{ ...BAD[1] }]);
  eq(r.corrections.length, 1, 'a row is found by subject and title even though its URL is wrong');
}

// ---- 5. the ladder still refuses to lock a test ---------------------------
{
  const ladderSrc = fs.readFileSync('src/lib/gradeLadder.js', 'utf8');
  ok(/if \(!row \|\| row\.isCourseChallenge\) return false;/.test(ladderSrc),
    'the test itself is still never locked — the key stays reachable');
}

// ---- report ---------------------------------------------------------------
if (fails.length) {
  console.error(`\nverify-course-challenge-links: ${pass} passed, ${fails.length} FAILED\n`);
  for (const f of fails) console.error(`  ✗ ${f}`);
  process.exit(1);
}
console.log(`verify-course-challenge-links: ${pass} checks passed`);
