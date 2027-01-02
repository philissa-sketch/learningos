// ---------------------------------------------------------------------------
// KHAN'S FRACTION, TYPED STRAIGHT IN. Run: node scripts/verify-grade-entry.mjs
//
// The parent, Aug 10 2026: "the grades for Kahn Academy are in fractions not
// percentage. So is there a way that i put the fractions in and the app creates
// the percentage and letter grade?"
//
// Khan reports a unit test as 9/11, 8/10, 4/6 -- and the denominator changes
// between units. The grade box only took a percentage, so every score she
// entered began with mental arithmetic she had to get right. 9/11 is 82%. It is
// not 90%. That is a whole letter grade, on a record she keeps for years.
//
// These checks are about the ARITHMETIC being right and the record being
// checkable, which are the two things a homeschool transcript rests on.
// ---------------------------------------------------------------------------
import fs from 'node:fs';
import { khanGradeHarness, gradedUnit } from './lib/khan-grade-actions.mjs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { parseScore, parsePercent, percentToLetter, GRADE_SCALE } from '../src/lib/gradeScale.js';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let passed = 0;
const failures = [];
function ok(label, cond, detail = '') {
  if (cond) { passed += 1; console.log('PASS  ' + label); }
  else { failures.push(label); console.log('FAIL  ' + label + (detail ? `  ${detail}` : '')); }
}
const read = (rel) => fs.readFileSync(path.join(REPO, rel), 'utf8');
const codeOnly = (t) => t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\{\/\*[\s\S]*?\*\/\}/g, '').replace(/^\s*\/\/.*$/gm, '');

console.log('\n--- 1. the four scores on her screenshot ---');
{
  // Read straight off Khan's progress page, Aug 7 2026.
  const HERS = [
    { typed: '9/11', percent: 82, unit: 'Decimal place value' },
    { typed: '8/10', percent: 80, unit: 'Cells and organisms' },
    { typed: '8/10', percent: 80, unit: 'Parts of speech: the noun' }
  ];
  for (const h of HERS) {
    const s = parseScore(h.typed);
    ok(`${h.unit}: ${h.typed} is ${h.percent}%`, s !== null && s.percent === h.percent,
      s ? `got ${s.percent}` : 'unparseable');
  }
  ok('9/11 does NOT land on an A', percentToLetter('9/11') !== 'A' && percentToLetter('9/11') !== 'A-',
    `got ${percentToLetter('9/11')} — the mental-arithmetic trap this removes`);
}

console.log('\n--- 2. it still takes a percentage, exactly as before ---');
{
  ok("'82' is 82", parsePercent('82') === 82);
  ok("'82%' is 82", parsePercent('82%') === 82);
  ok("' 82.4 ' rounds to 82", parsePercent(' 82.4 ') === 82);
  ok('a bare number still works', parsePercent(92) === 92);
  ok('a stored value round-trips', parsePercent(parsePercent('9/11')) === 82);
}

console.log('\n--- 3. it refuses a score it cannot trust ---');
{
  const bad = ['', 'abc', '12/10', '5/0', '1/2/3', '-5', '120', '/', '9/', '/11'];
  const wrongly = bad.filter((b) => parseScore(b) !== null);
  ok('every unusable entry is rejected rather than guessed at', wrongly.length === 0, wrongly.join(', '));
  ok('more correct than there were questions is a typo, not 120%', parseScore('12/10') === null);
  ok('a zero denominator does not divide by zero', parseScore('5/0') === null);
  ok('nothing out of range is silently clamped to 100',
    parsePercent(120) === null && parsePercent(-5) === null,
    'clamping would record a grade she did not mean');
}

console.log('\n--- 4. the arithmetic, exhaustively ---');
{
  // Every fraction a Khan unit test can realistically produce.
  let wrong = 0;
  let mismatchedLetter = 0;
  for (let total = 1; total <= 40; total++) {
    for (let correct = 0; correct <= total; correct++) {
      const s = parseScore(`${correct}/${total}`);
      if (!s) { wrong += 1; continue; }
      if (s.percent !== Math.round((correct / total) * 100)) wrong += 1;
      if (s.percent < 0 || s.percent > 100) wrong += 1;
      // The letter must come from the same scale as a typed percentage.
      if (percentToLetter(`${correct}/${total}`) !== percentToLetter(s.percent)) mismatchedLetter += 1;
    }
  }
  ok('every fraction up to 40 questions converts correctly', wrong === 0, `${wrong} wrong`);
  ok('a fraction and its percentage always get the same letter', mismatchedLetter === 0);
  ok('0 out of anything is an F', percentToLetter('0/10') === 'F');
  ok('full marks is the top band', percentToLetter('11/11') === GRADE_SCALE[0].letter);
}

console.log('\n--- 5. the fraction is kept, not just the percentage ---');
{
  const s = parseScore('9/11');
  ok('the raw fraction survives parsing', s.raw === '9/11');
  ok('and so do both numbers', s.correct === 9 && s.total === 11);
  ok('spaces around the slash are tolerated', parseScore('9 / 11').raw === '9/11');
  ok('a typed percentage has no fraction to keep', parseScore('82').raw === null);

  const store = read('src/store/useAppStore.js');
  ok('the store writes gradeRaw beside gradePercent', /gradePercent, gradeRaw, grade,\s*completed: result\.passed/.test(store));
  /**
   * RUN, NOT GREPPED. (Nov 27, 2026.) This looked for the literal
   * `gradePercent: null, gradeRaw: null` in the store. The callers that each
   * held their own copy of those fields now read one shared definition, so the
   * literal is gone and the behaviour is not — exactly the shape of check this
   * repository has repeatedly recorded as testing the wrong thing.
   */
  {
    const h = khanGradeHarness([gradedUnit({ gradeRaw: '9/11' })]);
    await h.store.setKhanAcademyAssignmentPercent(1, '');
    ok('clearing a grade clears the fraction too', h.row().gradeRaw === null,
      'a percentage with a stale fraction beside it can no longer be checked against Khan');
  }
  ok('the two-computer merge carries gradeRaw', /gradeRaw: row\.gradeRaw/.test(store),
    'a grade arriving as 82% with the 9/11 lost can no longer be checked against Khan');
  // Comment lines stripped first, so the guard does not trip over the note
  // that documents the bug it is checking for -- the same trap
  // verify-word-study.mjs hit when it grepped for Math.random().
  const storeCode = store
    .split('\n')
    .filter((line) => !/^\s*(\*|\/\/|\/\*)/.test(line))
    .join('\n');
  ok('the store no longer parses percentages a second way',
    !/Math\.round\(Number\(String\(percent\)/.test(storeCode),
    'that line would have produced NaN the moment a fraction reached it');
  ok('the store uses the one shared parser', /const gradePercent = parsePercent\(percent\)/.test(store));
}

console.log('\n--- 6. the box says what it takes, in both places ---');
{
  const controls = read('src/components/Dashboard/GradeControls.jsx');
  ok('the input parses with parseScore', /parseScore\(draft\)/.test(controls));
  ok('the placeholder shows the fraction form', /placeholder="9\/11"/.test(controls));
  ok('the computed percentage is shown live', /isFraction && parsed !== null/.test(controls));
  ok('the error text names both accepted forms', /9\/11 or 82/.test(controls));
  ok('the commit hands the fraction on', /onCommit\(parsed, score \? score\.raw : null\)/.test(controls));
  ok('a graded row re-opens showing the fraction she typed', /const initial = raw \|\|/.test(controls));

  for (const file of ['src/components/Dashboard/MissionControlBoard.jsx', 'src/components/Dashboard/ParentDashboard.jsx']) {
    const src = read(file);
    const name = file.split('/').pop();
    ok(`${name} passes the stored fraction back in`, /raw=\{/.test(src));
    ok(`${name} passes it on to the store`, /raw\)/.test(src));
  }
}


console.log('\n--- finished work is never invisible, and never in the wrong list ---');
{
  /**
   * ---- TWO CORRECTIONS, ONE DAY APART ----
   *
   * Aug 18. She imported his export: "there is issues regarding what was
   * turned in and what was graded and what needs to be graded." One unit —
   * "Themes, figures of speech, and comparing texts", seeded Q2, marked
   * finished Aug 6 which is week 1 of Q1 — was completed, ungraded, and on no
   * screen. The queue filtered `batchLabel === quarter`; the Khan screen's
   * quarter chip defaults to the current quarter. So the queue was made
   * quarter-agnostic.
   *
   * Aug 20, looking at the result: **"Q2 work shouldn't be in ready to
   * grade."**
   *
   * Also right, and the first fix had walked past why. A Q2 unit finished in
   * Q1 week 1 is not a grading task — grading it puts a Q2 score on a Q1 week.
   * It is a question about what happened. So:
   *
   *   the grading queue  -> this quarter's finished work (a daily list)
   *   the watch panel    -> finished work from any other quarter (a judgement)
   *
   * The property both versions must hold, and the only one worth guarding:
   * **finished, ungraded work appears somewhere.** Which list it belongs in is
   * a product decision that changed; being invisible was the defect.
   */
  const board = read('src/components/Dashboard/MissionControlBoard.jsx');
  const code = codeOnly(board);

  ok('every finished, ungraded unit is collected before anything is filtered',
    /const finishedUngraded = khanAcademyAssignments\s*\n?\s*\.filter\(\(a\) => a\.completed && !a\.grade/.test(code),
    'one source, then two destinations — so nothing can fall between them');
  ok('...this quarter goes to the grading queue',
    /const khanUngraded = finishedUngraded\.filter\(\(a\) => a\.batchLabel === quarter\)/.test(code));
  ok('...every other quarter goes to the watch panel',
    /const ungradedOtherQuarter = finishedUngraded\.filter\(\(a\) => a\.batchLabel !== quarter\)/.test(code),
    'the two filters are complements, so no row belongs to neither');
  ok('...and the watch item names the unit, its quarter and when it was ticked',
    /Finished units from another quarter, still ungraded/.test(board)
      && /a\.batchLabel\}, marked done/.test(board));
  ok('...framed as a decision, not a score to enter',
    /he worked ahead, or the wrong row got ticked/.test(board));
  ok('the queue is sorted oldest first, so the longest wait is on top',
    /completedAt \|\| ''\)\.localeCompare/.test(code));

  const dash = read('src/components/Dashboard/ParentDashboard.jsx');
  ok('the Khan screen still counts ungraded work its own filter is hiding',
    /const hiddenUngraded = gradeable\.filter/.test(dash));
  ok('...counted against the whole record, not the filtered view',
    /quarterFilter !== 'all' && a\.batchLabel !== quarterFilter/.test(dash),
    'a count computed inside the filter can only ever report zero');
  ok('...and offers one tap to show them',
    /setQuarterFilter\('all'\); setGradeFilter\('ungraded'\)/.test(dash));
}

console.log('\n--- the row she grades from opens the work she is grading ---');
{
  /**
   * ---- WHERE THIS CAME FROM (Sep 8, 2026) ----
   *
   * The parent: "I went to the Parent Dashboard to grade. It shows that it was
   * done but it doesn't link me to the completed work to read. The open link
   * sends me to Reading Books in the Academic Success Center."
   *
   * The grade queue's Open could only name a Parent Dashboard SECTION, and his
   * report is not on one — it is in the Academic Center's Parent Setup tab.
   * So the row was pointed at the nearest-sounding section, which opens with
   * the Book Picker: "Change the book on an assignment."
   *
   * Fourth report of one rule: a row that names a thing must open THAT thing.
   * This checks the whole route, because every previous fix broke at a seam
   * between two files rather than inside one.
   */
  const board = codeOnly(read('src/components/Dashboard/MissionControlBoard.jsx'));
  const parent = codeOnly(read('src/components/Dashboard/ParentDashboard.jsx'));
  const app = codeOnly(read('src/App.jsx'));
  const home = codeOnly(read('src/components/Academic/AcademicHome.jsx'));
  const setup = codeOnly(read('src/components/Academic/AcademicParentSetupView.jsx'));
  const picker = codeOnly(read('src/components/Academic/AssignmentFormatPicker.jsx'));

  ok('the academic grade row carries the assignment id',
    /onOpen: onOpenAcademicCenter \? \(\) => onOpenAcademicCenter\(\{ kind: 'grade', id: a\.id \}\) : null/.test(board),
    'the row had no id at all — that is why it could only name a section');
  ok('...and the button prefers it over the section jump',
    /onClick=\{\(\) => \(item\.onOpen \? item\.onOpen\(\) : onGoTo\(item\.openSection\)\)\}/.test(board));
  ok('...with the section kept as a fallback, not deleted',
    /openSection: 'academic-success-center'/.test(board),
    'a build not handed the handler must still land somewhere real');
  ok('the board accepts the handler', /onOpenAcademicCenter = null/.test(board));
  ok('...the Parent Dashboard passes it through',
    /onOpenAcademicCenter = null/.test(parent) && /onOpenAcademicCenter=\{onOpenAcademicCenter\}/.test(parent),
    'every previous version of this fault broke at a seam between two files');
  ok('...and App gives the Parent Dashboard the same handler his board uses',
    /<ParentDashboard onSignOut=\{onSignOut\} onOpenAcademicCenter=\{openAcademicCenter\}[^>]*\/>/.test(app)
      && /const openAcademicCenter = \(focus = null\) =>/.test(app));
  ok("...which accepts 'grade' as a real kind",
    /focus\.kind === 'grade'/.test(app) && /typeof focus\.id === 'number'/.test(app),
    'the shape check is what tells a real request from a stray click event');

  ok("'grade' lands on Parent Setup, not the assignments list",
    /focus\?\.kind === 'grade' \? 'setup'/.test(home),
    'the rubric and his finished copy are on Parent Setup');
  ok('...and the id reaches that tab',
    /<AcademicParentSetupView focusAssignmentId=\{focus\?\.kind === 'grade' \? focus\.id : null\} \/>/.test(home));
  ok('...the setup view opens on the assignment\u2019s own quarter',
    /focused && quarters\.includes\(focused\.quarter\) && focused\.quarter/.test(setup),
    'a row she clicked in Q1 rendering under a Q2 tab is the same hunt the link removes');
  ok('...and scrolls the card into view',
    /cardRef\.current\.scrollIntoView/.test(setup) && /focused=\{assignment\.id === focusAssignmentId\}/.test(setup),
    'a page of twenty slots that happens to contain the right one is not a link');

  ok('his finished copy is readable without a format being picked',
    /function SubmittedWork/.test(picker)
      && /hasSavedWork\(assignment\) && \(\s*<div className="mt-3">\s*<SubmittedWork assignment=\{assignment\} format=\{chosen\} \/>/.test(picker),
    'it lived inside RubricScorer, which needs a format — a completed report with none showed nothing');
  // Oct 12, 2026. The parent, on an in-progress Math project: "I am unable to
  // find his work for this project." It only showed once the status was
  // 'completed', and a project with no format gave him no box to type in.
  ok('...and at EVERY status, not only once completed (she could not find an in-progress project\'s work)',
    /status === 'completed' && chosen \? \(\s*<RubricScorer/.test(picker) // the RUBRIC still waits for completion; reading does not
      && /function hasSavedWork\(a\)[\s\S]{0,160}notesText[\s\S]{0,40}photoUrl/.test(picker));
  ok('...and a type with no formats to pick still shows what he wrote on it',
    /options\.length === 0\) \{\s*return hasSavedWork\(assignment\)/.test(picker));
  ok('...and notes alone are shown rather than hidden',
    /His notes — he has not saved a draft yet/.test(picker));
  ok('...final first, and it says which it is showing',
    /assignment\.finalText[\s\S]{0,120}?'His finished copy'[\s\S]{0,220}?'His rough draft/.test(picker),
    'grading a rough draft believing it is the finished copy is worse than not showing it');
  ok('...and his notes are there too, under the report rather than beside it',
    /assignment\.notesText/.test(picker));
}

console.log('\n--- Parent Dashboard rows open the work they name (Oct 2 2026, fifth report) ---');
{
  const pd = read('src/components/Dashboard/ParentDashboard.jsx');
  const sched = read('src/lib/scheduler.js');
  ok('calendar items carry the id of the record they name (academic, planner, field trip)',
    (sched.match(/recordId: [aat]\.id/g) || []).length === 3,
    'a row with no id has nothing to open — the cause of the Sep 8 report');
  ok('Coming Up is handed the Academic Center opener',
    /<ComingUpSection[\s\S]{0,80}?onOpenAcademicCenter=\{onOpenAcademicCenter\}/.test(pd));
  ok('an academic row opens its own assignment as kind "grade"',
    /t\.kind === 'academic'[\s\S]{0,160}?onOpenAcademicCenter\(\{ kind: 'grade', id: t\.id \}\)/.test(pd));
  ok('planner, field-trip and mission rows open their own sections',
    /onGoTo\('planner'\)/.test(pd) && /onGoTo\('field-trips'\)/.test(pd) && /onGoTo\('mission-evaluations'\)/.test(pd));
  ok('both Coming Up row lists (overdue and upcoming) pass the opener',
    (pd.match(/<ComingUpRow [^>]*onOpen=\{openerFor\(item\)\}/g) || []).length === 2,
    'fixing one list and not the other is how this rule has been reported five times');
  ok('the row renders a button only when it has somewhere to go',
    /\{onOpen && \(\s*<button[\s\S]{0,200}?onClick=\{onOpen\}/.test(pd));
  ok('Academic Success Center completed rows open the assignment',
    /<AcademicSuccessCenterSection onOpenAcademicCenter=\{onOpenAcademicCenter\} \/>/.test(pd)
      && /onOpenAcademicCenter\(\{ kind: 'grade', id: row\.id \}\)/.test(pd));

  // ---- the second report, same day: rows that were still text ----
  const tgt = read('src/lib/itemTarget.js');
  const app = read('src/App.jsx');
  const mm = read('src/components/Morning/MorningMeeting.jsx');
  const feeds = read('src/lib/plannerFeeds.js');
  const cal = read('src/lib/plannerCalendar.js');
  ok('one shared answer to "what does this row open", for every kind of dated row',
    ['academic', 'planner', 'fieldTrip', 'promptId', 'openView', "mission::"].every((k) => tgt.includes(k)),
    'a rule written at each call site is how this was reported five times');
  ok('Writing Journal rows carry the prompt they are, so they can open it',
    /promptId: id/.test(feeds) && /findScheduledItem/.test(tgt));
  ok('project-step rows carry the assignment they belong to',
    /recordId: a\.id,\s*recordSource: source/.test(cal));
  ok('his "What today looks like" rows open their work (late, due today, next 7 days, rest of month)',
    (mm.match(/<ItemTitle item=\{i\} onOpenItem=\{onOpenItem\} \/>/g) || []).length === 4);
  ok('...and App hands the Morning Meeting a handler that reaches an assignment, a prompt and the garden',
    /onOpenItem=\{openPlannerItem\}/.test(app)
      && /openAcademicCenter\(\{ kind: 'assignment', id: t\.id \}\)/.test(app)
      && /setActivePrompt\(t\.prompt\)/.test(app)
      && /setView\(t\.view\)/.test(app));
  ok('the parent can reach his garden and the Journal review from Coming Up',
    /onOpenView=\{setView\}/.test(app) && /onGoTo\('writing-journal'\)/.test(pd) && /onOpenView\(t\.view\)/.test(pd));

  // ---- Oct 3: the box he types in, and the rows that sent her to a list ----
  const rr = read('src/lib/readingResponse.js');
  const view = read('src/components/Academic/AcademicAssignmentsView.jsx');
  const writer = read('src/components/Academic/AssignmentWriter.jsx');
  ok('a Reading Assignment has a writing box (it had no format, so it had none)',
    /type === 'Reading Assignment' \? READING_RESPONSE_FORMAT/.test(rr) && /writerFormatFor\(assignment, findFormat\)/.test(view));
  ok('...and it does not turn into "format not picked yet" on the card',
    !/Reading Assignment/.test(read('src/academies/lamar/data/academicSuccessCenter/reportFormats.js').match(/export function formatsForType[\s\S]*?\n}/)[0]));
  ok('the writing box is open when he arrives from a row that named that assignment',
    /defaultOpen=\{focused\}/.test(view) && /useState\(Boolean\(defaultOpen\)\)/.test(writer));
  ok('a garden build opens its write-up, not the garden',
    /promptId: build\.projectId/.test(feeds) && /item\.promptId[\s\S]{0,160}kind: 'prompt'[\s\S]{0,200}item\.openView\) return \{ kind: 'view'/.test(tgt));
  ok('the parent opens the prompt itself, not the list of entries',
    /onOpenPrompt\(t\.prompt\)/.test(pd) && /onOpenPrompt=\{setActivePrompt\}/.test(app));

  // ---- A project with no format picked still gives him a box. (Oct 12, 2026.) ----
  const { writerFormatFor, WORK_RESPONSE_FORMAT, READING_RESPONSE_FORMAT: RR } = await import('../src/lib/readingResponse.js');
  const pickerSrc = read('src/components/Academic/AssignmentFormatPicker.jsx');
  const noneFound = () => null;
  const pickedFormat = { id: 'applied-math', name: 'Applied maths project' };
  const onlyApplied = (type, id) => (id === 'applied-math' ? pickedFormat : null);
  ok('a Portfolio Entry with no format gets the plain "Explain your work" box',
    writerFormatFor({ type: 'Portfolio Entry', format: null }, noneFound) === WORK_RESPONSE_FORMAT);
  ok('...a Reading Assignment still gets the reading response',
    writerFormatFor({ type: 'Reading Assignment', format: null }, noneFound) === RR);
  ok('...and a format she picks replaces it at once',
    writerFormatFor({ type: 'Portfolio Entry', format: 'applied-math' }, onlyApplied) === pickedFormat);
  ok('...the fallback has sections and a checklist for the writer to use',
    WORK_RESPONSE_FORMAT.sections.length >= 3 && WORK_RESPONSE_FORMAT.checklist.length >= 3 && WORK_RESPONSE_FORMAT.rubricKind === 'written');
  ok('...and the picker no longer tells her he gets "a generic assignment"',
    !/he'll see a generic assignment/.test(pickerSrc) && /Explain your work/.test(pickerSrc));
}

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) {
  console.log(`\n${failures.length} CHECK(S) FAILED`);
  process.exitCode = 1;
} else {
  console.log('\nALL CHECKS PASSED');
}
