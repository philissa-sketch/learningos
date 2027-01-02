import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

/**
 * =============================================================================
 * THE KHAN CSV IMPORT MAY ONLY FILL EMPTY GRADES.  (Dec 20, 2026)
 * =============================================================================
 *
 * src/lib/khanImport.js reads the Khan teacher CSV and plans what to change.
 * This check holds the rules:
 *   1. The CSV parser handles quotes, commas inside quotes, CRLF and a BOM.
 *   2. Columns are found by name (student, title, score).
 *   3. An ungraded unit with a unit-test score is filled.
 *   4. A unit already graded by hand with a different score is LEFT ALONE.
 *   5. A unit already graded with the same score is reported as matching.
 *   6. Quiz/practice scores never become a grade.
 *   7. A Khan title with no unit is listed, never created.
 *   8. Only the chosen student's rows are used.
 *   9. The import writes through setKhanAcademyAssignmentPercent and backs up
 *      before writing (source checks on the store and the panel).
 */

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const mod = (p) => pathToFileURL(path.join(ROOT, p)).href;
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const fails = [];
const ok = (cond, msg) => {
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${msg}`);
  if (!cond) fails.push(msg);
};

const k = await import(mod('src/lib/khanImport.js'));

const csv = '\uFEFFStudent name,Assignment,Score,Status\r\n'
  + 'MarsCorn2052,"Unit test: Decimal place value",64%,Completed\r\n'
  + 'MarsCorn2052,"Unit test: Add decimals",90%,Completed\r\n'
  + 'MarsCorn2052,"Unit test: Subtract decimals",80%,Completed\r\n'
  + 'MarsCorn2052,"Multiply fractions: Quiz 1",50%,Completed\r\n'
  + 'MarsCorn2052,"Unit test: Photosynthesis, plants and you",77%,Completed\r\n'
  + 'MarsCorn2052,"Unit test: Divide fractions",,Not started\r\n'
  + 'Someone Else,"Unit test: Volume",100%,Completed\r\n';

const { headers, records } = k.parseCsv(csv);
ok(headers[0] === 'Student name' && records.length === 7, 'parses header (BOM stripped) and 7 records');
ok(records[4].Assignment === 'Unit test: Photosynthesis, plants and you', 'comma inside quotes stays in one field');

const cols = k.detectColumns(headers);
ok(cols.student === 'Student name' && cols.title === 'Assignment' && cols.score === 'Score', 'detects student, title, score columns');
ok(JSON.stringify(k.studentsIn(records, cols)) === JSON.stringify(['MarsCorn2052', 'Someone Else']), 'lists students, most rows first');

const units = [
  { id: 1, subject: 'math', skillTitle: 'Decimal Place Value', grade: null, gradePercent: null },
  { id: 2, subject: 'math', skillTitle: 'Add decimals', grade: 'B', gradePercent: 85 },
  { id: 3, subject: 'math', skillTitle: 'Subtract decimals', grade: 'B-', gradePercent: 80 },
  { id: 4, subject: 'math', skillTitle: 'Multiply Fractions', grade: null, gradePercent: null },
  { id: 5, subject: 'math', skillTitle: 'Divide Fractions', grade: null, gradePercent: null },
  { id: 6, subject: 'math', skillTitle: 'Volume', grade: null, gradePercent: null }
];

const plan = k.planKhanImport({ records, cols, units, student: 'MarsCorn2052' });
ok(plan.fill.length === 1 && plan.fill[0].unit.id === 1 && plan.fill[0].percent === 64, 'fills only the empty grade (Decimal place value 64%)');
ok(plan.different.length === 1 && plan.different[0].unit.id === 2, 'hand grade 85% vs Khan 90% is left alone and reported');
ok(plan.same.length === 1 && plan.same[0].unit.id === 3, 'same score is reported as matching');
ok(plan.practice.length === 1 && plan.practice[0].unit.id === 4, 'quiz score is a signal, not a grade');
ok(plan.unmatched.length === 1 && /Photosynthesis/.test(plan.unmatched[0].khanTitle), 'unknown title is listed, not created');
ok(plan.unscored.length === 1, 'not-started row is counted as unscored');
ok(!plan.fill.some((f) => f.unit.id === 6), "another student's score is not used");

const low = k.lowScoresBySubject(plan);
ok(low.math && low.math.length === 2, 'low-score signal includes the 64% test and the 50% quiz');

// Best attempt wins; course challenge beats unit test.
const two = k.parseCsv('Student,Assignment,Score\nA,Unit test: Volume,60\nA,Unit test: Volume,88\n');
const p2 = k.planKhanImport({ records: two.records, cols: k.detectColumns(two.headers), units, student: 'A' });
ok(p2.fill.length === 1 && p2.fill[0].percent === 88, 'two attempts on one unit test: the higher score is used');

// Fractions from correct/total columns.
const frac = k.parseCsv('Student,Assignment,Correct,Total\nA,Unit test: Volume,9,11\n');
const p3 = k.planKhanImport({ records: frac.records, cols: k.detectColumns(frac.headers), units, student: 'A' });
ok(p3.fill.length === 1 && p3.fill[0].percent === 82 && p3.fill[0].raw === '9/11', 'correct/total columns become 82% (9/11)');

// A one-word title must not grab a unit by accident.
ok(k.matchUnit('Unit test: Volume of cones', [{ id: 9, skillTitle: 'Volume' }, { id: 10, skillTitle: 'Volume of cones' }])?.id === 10, 'more specific unit wins over a one-word title');

// ---- The REAL Khan export (Class Settings / Reports > Assignments > Download CSV, Dec 2026) ----
const realHeaderText = read('scripts/fixtures/khan-assignments-headers-2026-12.csv');
const real = k.parseCsv(realHeaderText);
const rc = k.detectColumns(real.headers);
ok(rc.title === 'Assignment Name' && rc.student === 'Student Name', 'real export: title and student columns found');
ok(rc.correct === 'Highest Number Of Questions Correct Ever' && rc.total === 'Total Number Of Questions', 'real export: best-attempt correct / total used for the score');
ok(rc.url === 'Assignment URL' && rc.type === 'Assignment Type' && rc.date === 'Most Recent Completion Date', 'real export: URL, type and completion date found');

const realRows = realHeaderText.trim() + '\n'
  + '"Ratios: Unit test",MarsCorn2052,,7,12,2,2026-12-18,2026-12-15,2026-12-19,https://www.khanacademy.org/math/cc-sixth-grade-math/cc-6th-ratios-prop-topic/test/cc-6th-ratios-prop-unit-test,Unit test\n'
  + '"Ratios: Quiz 1",MarsCorn2052,,3,4,1,2026-12-16,2026-12-15,2026-12-19,https://www.khanacademy.org/math/cc-sixth-grade-math/cc-6th-ratios-prop-topic/quiz/cc-6th-ratios-prop-quiz-1,Quiz\n';
const rp = k.parseCsv(realRows);
const realUnits = [{ id: 20, subject: 'math', skillTitle: 'Ratios and rates', khanAcademyUrl: 'https://www.khanacademy.org/math/cc-sixth-grade-math/cc-6th-ratios-prop-topic', grade: null, gradePercent: null }];
const rplan = k.planKhanImport({ records: rp.records, cols: k.detectColumns(rp.headers), units: realUnits, student: 'MarsCorn2052' });
ok(rplan.fill.length === 1 && rplan.fill[0].unit.id === 20 && rplan.fill[0].percent === 58 && rplan.fill[0].raw === '7/12', 'real export: unit test matched by its link, 7/12 = 58%');
ok(rplan.practice.length === 1 && rplan.practice[0].kind === 'quiz', 'real export: quiz (by Assignment Type) is a signal, not a grade');

// Source checks: write path and backup-first.
const store = read('src/store/useAppStore.js');
const body = store.slice(store.indexOf('async importKhanScores('), store.indexOf('// ---- Gamification: coins'));
ok(/setKhanAcademyAssignmentPercent\(/.test(body), 'import writes through setKhanAcademyAssignmentPercent');
ok(!/delete[A-Za-z]*\(/.test(body), 'import never calls a delete function');
ok(/\(graded && !awaitingRetake\(now\)\)\)\s*\{\s*skipped\+\+/.test(body), 'import re-checks and skips a unit graded since the preview (unless it is waiting for a retake)');
const panel = read('src/components/Dashboard/KhanImportPanel.jsx');
const onImport = panel.slice(panel.indexOf('async function onImport'));
ok(onImport.indexOf('backUpFirst()') > -1 && onImport.indexOf('backUpFirst()') < onImport.indexOf('importKhanScores('), 'panel backs up before importing');
const onAct = panel.slice(panel.indexOf('async function onImportActivity'));
ok(onAct.indexOf('backUpFirst()') > -1 && onAct.indexOf('backUpFirst()') < onAct.indexOf('importKhanActivity('), 'panel backs up before importing activity');
ok(!/delete|clear\(/i.test(panel.replace(/deleted|deletes/gi, '')), 'panel never deletes or clears anything');
ok(/if \(!backedUp\)[\s\S]*?return;/.test(onImport), 'panel refuses to import when no backup could be made');

if (fails.length) {
  console.error(`\n${fails.length} failed`);
  process.exit(1);
}
console.log('\nAll Khan import checks passed.');
