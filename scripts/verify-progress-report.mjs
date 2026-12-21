// ---------------------------------------------------------------------------
// PROGRESS REPORT FOR THE LEARNER. Run: node scripts/verify-progress-report.mjs
//
// The parent (Dec 21, 2026): "can the progress report be on the app for him
// to see as well." A report file is imported with the grading-review button,
// saved as a parent message carrying the report (messages already travel
// between computers), and shown on the Progress page.
// ---------------------------------------------------------------------------
import './lib/academy-under-test.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const moduleUrl = (rel) => pathToFileURL(path.join(REPO, rel)).href;
const read = (rel) => fs.readFileSync(path.join(REPO, rel), 'utf8');

let passed = 0;
const failures = [];
function ok(cond, label) {
  if (cond) { passed += 1; console.log('PASS  ' + label); }
  else { failures.push(label); console.log('FAIL  ' + label); }
}

const R = await import(moduleUrl('src/lib/progressReport.js'));
const file = {
  kind: R.REPORT_KIND, id: 'r1', title: 'Mid-year check', date: '2026-12-21', headline: 'Good work.',
  subjects: [{ subject: 'Science', score: '17/20', strong: 'Earth', next: 'Variables' }, { nope: 1 }],
  sections: [{ heading: 'Next', items: ['a', '', 'b'] }, { heading: 'bad' }],
  retest: '2027-03-22'
};
ok(R.isProgressReportFile(file), 'a report file is recognised');
ok(!R.isProgressReportFile({ kind: 'learningos-grading-review', items: [] }), 'a grading review is not a report');
ok(!R.isProgressReportFile({ ...file, date: 'Dec 21' }), 'a report needs a real date');
const c = R.cleanReport(file);
ok(c.subjects.length === 1 && c.sections.length === 1 && c.sections[0].items.length === 2, 'malformed rows are dropped');
ok(c.retest === '2027-03-22' && c.id === 'r1', 'id and re-test date are kept');
const msgs = [
  { kind: 'report', report: { ...c, date: '2026-12-21', title: 'new' } },
  { kind: 'report', report: { ...c, date: '2026-09-01', title: 'old' } },
  { body: 'hi' }
];
ok(R.latestReport(msgs).title === 'new', 'the newest report is the one shown');
ok(R.latestReport([{ body: 'hi' }]) === null, 'no report, no card');

const store = read('src/store/useAppStore.js');
ok(/async sendProgressReport\(data\)/.test(store) && /kind: 'report',\s*report,/.test(store), 'the report is saved as a parent message carrying it');
ok(/m\.kind === 'report' && m\.report\?\.id === report\.id\) \) return 'already'|m\.kind === 'report' && m\.report\?\.id === report\.id\)\) return 'already'/.test(store), 'the same report twice is one message');
ok(/isProgressReportFile\(data\)/.test(read('src/components/Dashboard/GradingReviewImport.jsx')), 'the grading-review button takes a report file');
ok(/<ProgressReportCard \/>/.test(read('src/components/Dashboard/ProgressView.jsx')), 'the Progress page shows it');
ok(/if \(!report\) return null;/.test(read('src/components/Dashboard/ProgressReportCard.jsx')), 'the card is hidden until a report is sent');

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) { console.log('\n1 CHECK(S) FAILED'); process.exit(1); }
console.log('\nALL CHECKS PASSED');
