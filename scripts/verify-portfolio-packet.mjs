// ---------------------------------------------------------------------------
// THE RECORDS PACKET SAID HIS PORTFOLIO WAS SIX FIELD TRIPS.
// Run: ACADEMY=lamar node scripts/verify-portfolio-packet.mjs
//
// The Nov 29-30 audit built the real packet from her real export. Section 5,
// "PORTFOLIO OF COMPLETED WORK", printed SIX rows -- every one of them a field
// trip -- while the app's own Portfolio screen showed those six PLUS seventy
// graded writing entries and fourteen completed assignments.
//
// The screen aggregates three sources through buildAcademicPortfolio. The
// section read the raw `portfolio` table, which only ever holds manually
// logged projects and field trips. So the one document that represents his year
// to anyone outside the house was the only place his academic work was absent.
//
// The audit had sized this as "nothing links a finished assignment to a
// portfolio entry, add the link." That was wrong: the link already existed on
// screen. What was missing was this section reading the same source.
//
// ---- WHAT THIS GUARD DOES ----
//
// It builds a real packet and reads section 5 out of it. Every assertion is
// about what the parent would actually see in the file she downloads, and the
// last one is the regression that started all of this: a row whose title never
// resolved printed as a raw promptId.
// ---------------------------------------------------------------------------
import './lib/academy-under-test.mjs';
import { academyUnderTest } from './lib/academy-under-test.mjs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const moduleUrl = (rel) => pathToFileURL(path.join(REPO, rel)).href;

const { installAcademyContent, academyContent } = await import(moduleUrl('src/content/academyContent.js'));
installAcademyContent(await import(moduleUrl(`src/academies/${academyUnderTest}/content.js`)), academyUnderTest);
const { buildCompliancePacket } = await import(moduleUrl('src/lib/compliancePacket.js'));
const { buildAcademicPortfolio } = await import(moduleUrl('src/lib/academicPortfolio.js'));
const { projectPools } = await import(moduleUrl('src/content/slots/projects.js'));

let pass = 0;
const fails = [];
const ok = (cond, label) => (cond ? (pass += 1) : fails.push(label));

// ---- the inputs, shaped exactly as her tables hold them ------------------
const drills = academyContent().writing?.dailyDrills || [];
const aDrill = drills[0];
const anotherDrill = drills[1];
const aPrompt = (academyContent().writing?.writingPrompts || [])[0];

const writingEntries = [
  // two daily drills -- summarised, not listed
  { id: 1, promptId: aDrill?.id, completedAt: '2026-10-05', grade: 'A', wordCount: 120 },
  { id: 3, promptId: anotherDrill?.id, completedAt: '2026-10-08', grade: 'B+', wordCount: 110 },
  // a real writing-journal piece -- listed by name
  { id: 4, promptId: aPrompt?.id, completedAt: '2026-10-09', grade: 'A+', wordCount: 300 },
  // an id no pool can resolve -- must stay visible rather than vanish
  { id: 2, promptId: 'not-a-real-prompt-id', completedAt: '2026-10-06', grade: 'B', wordCount: 90 }
];
const academicAssignments = [
  { id: 7, title: 'Family history research paper', subject: 'socialStudies', type: 'Research Paper',
    status: 'completed', completedAt: '2026-10-07', quarter: 'Q2 2026-2027', reflection: 'Three sources.' },
  { id: 8, title: 'Not finished yet', subject: 'math', type: 'Portfolio Entry', status: 'in-progress' }
];
const portfolio = [
  { id: 20, title: 'Field Trip: Morrow Library', subject: 'reading',
    dateCompleted: '2026-11-26', reflection: 'Got his library card.', driveUrl: 'https://drive.google.com/file/d/abc/view' }
];

const packet = buildCompliancePacket({
  studentName: 'Student', generatedOn: '2026-11-30',
  allAttendance: {}, readingLog: [], adminRecords: [], fieldTrips: [],
  writingEntries, academicAssignments, portfolio
});
const start = packet.indexOf('5. PORTFOLIO OF COMPLETED WORK');
const end = packet.indexOf('6. ACTIVITY AND TEST RECORDS');
ok(start !== -1 && end > start, 'the packet still has a section 5 and a section 6');
const S5 = packet.slice(start, end);

// ---- 1. the three sources all reach the packet --------------------------
ok(/Family history research paper/.test(S5),
  'a COMPLETED assignment appears in the packet -- this is the whole bug');
const esc = (t) => String(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
ok(new RegExp(esc(aPrompt?.title ?? 'never')).test(S5),
  'a graded writing-journal piece appears, under its real prompt title');
ok(/Field Trip: Morrow Library/.test(S5),
  'the manually logged field trips are still there -- nothing was traded away');

// ---- 2. and only finished work does ------------------------------------
ok(!/Not finished yet/.test(S5),
  'an assignment still in progress is NOT filed as completed work');

// ---- 3. the packet and the screen cannot disagree ----------------------
const items = buildAcademicPortfolio({
  writingEntries, academicAssignments, portfolio,
  promptPools: [
    academyContent().writing?.writingPrompts || [],
    drills,
    ...projectPools(academyContent()).map((p) => p.items)
  ]
});
const reported = Number((S5.match(/Entries:\s*(\d+)/) || [])[1]);
ok(reported === items.length,
  `the packet reports the same number of entries the Portfolio screen builds (packet ${reported}, screen ${items.length})`);
ok(items.filter((i) => i.promptId && i.promptId.startsWith('wd-')).length === 2,
  'the builder carries promptId, which is the only honest way to spot a drill');

// ---- 4. the details a records packet is read for -----------------------
ok(/Reflection: Three sources\./.test(S5), "an assignment's reflection is printed");
ok(/File: https:\/\/drive\.google\.com/.test(S5),
  'a row filed with a Drive link still prints the link');
ok(/graded A\+/.test(S5), 'a grade is printed where there is one');

// ---- 7. the daily drills are counted, not listed -----------------------
// The parent, Nov 30: "Daily drills should be summarized." Thirty-four nearly
// identical lines buried the work a reader of this packet is looking for.
ok(!new RegExp(esc(aDrill?.title ?? 'never')).test(S5),
  'a daily drill is NOT listed as its own row');
ok(!new RegExp(esc(anotherDrill?.title ?? 'never')).test(S5),
  '...nor is a second one');
ok(/DAILY WRITING DRILLS — 2 entries/.test(S5),
  'the drills appear as ONE summary line carrying the real count');
ok(/2 of 2 graded/.test(S5) && /A ×1/.test(S5) && /B\+ ×1/.test(S5),
  'the summary carries the grade spread, so nothing graded disappears into a count');
ok(/Oct 5, 2026 to Oct 8, 2026/.test(S5),
  'the summary carries the real date range');
ok(/Structures drilled: /.test(S5),
  'the summary says WHAT was drilled, which a list of titles never made clear');
ok(/Entries: 6/.test(S5) && /daily writing drills, summarised below: 2/.test(S5),
  'the headline count still reports every entry, with the summarised ones named');

// ---- 5. the Aug 13 regression, in its new home -------------------------
// A portfolio row's date lives in `dateCompleted`; the builder maps it onto
// `completedAt`. Get that wrong and every line reads "no date" -- which is what
// this section did for as long as it existed, because it looked gracefully
// wrong rather than broken.
ok(/Nov 26, 2026 — Field Trip: Morrow Library/.test(S5),
  'a field trip prints its real date, not "no date"');
ok(!/no date/.test(S5), 'no line in section 5 falls back to "no date"');

// ---- 6. no raw ids in a document she hands to someone ------------------
ok(!/wd-w\d+-d\d+/.test(S5),
  'no daily-drill promptId is printed raw -- the drills pool is handed to the builder');
ok(/not-a-real-prompt-id/.test(S5),
  'an id NO pool can resolve still appears rather than vanishing, so a gap is visible instead of silent');

if (fails.length) {
  console.log(`\n${pass} passed, ${fails.length} failed`);
  fails.forEach((f) => console.log(`  FAIL: ${f}`));
  console.log(`\n${fails.length} CHECK(S) FAILED`);
  process.exit(1);
}
console.log(`verify-portfolio-packet: ${pass} checks passed`);
