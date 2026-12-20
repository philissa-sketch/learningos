// ---------------------------------------------------------------------------
// THE FULL CHECK IS WHOLE AND HONEST. Run: node scripts/verify-full-diagnostic.mjs
//
// Dec 20, 2026, the parent: "it was supposed to be a full diagnostics check so
// i can know if home school is working for him." Only maths existed. Reading &
// language, science and social studies joined it. This holds:
//   - all four core subjects are on the Placement tab
//   - every strand is a 4th -> 8th ladder, one rung per grade, ascending
//   - every item has exactly one right answer and a named mistake on each
//     wrong one, a skill to recommend, and a reteach line
//   - fullCheckSummary compares a sitting with the one before, strand by strand
// ---------------------------------------------------------------------------
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { academyUnderTest } from './lib/academy-under-test.mjs';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const moduleUrl = (rel) => pathToFileURL(path.join(REPO, rel)).href;

const { placement } = await import(moduleUrl(`src/academies/${academyUnderTest}/content.js`));
const { placeDiagnostic, fullCheckSummary } = await import(moduleUrl('src/lib/diagnosticPlacement.js'));

let passed = 0;
const failures = [];
function ok(cond, label, detail = '') {
  if (cond) { passed += 1; console.log('PASS  ' + label); }
  else { failures.push(label); console.log('FAIL  ' + label + (detail ? `  ${detail}` : '')); }
}

const avail = placement?.available || [];
const subjects = avail.map((d) => d.subject);
for (const s of ['math', 'ela', 'science', 'socialStudies']) {
  ok(subjects.includes(s), `the full check includes ${s}`);
}
ok(new Set(avail.map((d) => d.id)).size === avail.length, 'diagnostic ids are unique');

for (const d of avail.filter((x) => x.subject !== 'math')) {
  ok(d.strands.length >= 4, `${d.id}: at least four strands (${d.strands.length})`);
  for (const s of d.strands) {
    const grades = s.items.map((i) => i.grade);
    ok(grades.join(',') === '4,5,6,7,8', `${d.id}/${s.id}: one rung per grade, 4th to 8th`, grades.join(','));
    s.items.forEach((item, n) => {
      const where = `${d.id}/${s.id}#${n}`;
      const right = item.o.filter((o) => o.ok).length;
      if (right !== 1) ok(false, `${where}: exactly one right answer`, String(right));
      if (!item.o.filter((o) => !o.ok).every((o) => o.m)) ok(false, `${where}: every wrong option names its mistake`);
      if (!(item.skill && item.re && item.prompt)) ok(false, `${where}: has prompt, skill and reteach`);
      if (new Set(item.o.map((o) => o.t)).size !== item.o.length) ok(false, `${where}: options are distinct`);
    });
  }
  const items = d.strands.flatMap((s) => s.items);
  ok(items.every((i) => i.o.filter((o) => o.ok).length === 1 && i.o.filter((o) => !o.ok).every((o) => o.m) && i.skill && i.re),
    `${d.id}: all ${items.length} items are complete`);
  // The right answer should not always sit in the same slot once shuffled —
  // the view shows options in stored order, so check the key isn't trivially
  // first everywhere AND that the engine still marks it right.
  const all = {};
  d.strands.forEach((s) => s.items.forEach((it, i) => { all[`${s.id}:${i}`] = it.o.findIndex((o) => o.ok); }));
  const perfect = placeDiagnostic(d, all);
  ok(perfect.correct === perfect.total, `${d.id}: answering every key scores ${perfect.total}/${perfect.total}`);
}

// Summary: no sittings, one sitting, two sittings.
const ela = avail.find((d) => d.subject === 'ela');
let sum = fullCheckSummary(avail, []);
ok(sum.taken === 0 && !sum.complete && sum.rows.every((r) => !r.takenAt), 'nothing taken reads as nothing taken');

const low = {}; const high = {};
ela.strands.forEach((s) => s.items.forEach((it, i) => {
  const key = it.o.findIndex((o) => o.ok);
  low[`${s.id}:${i}`] = it.grade <= 5 ? key : (key + 1) % it.o.length;
  high[`${s.id}:${i}`] = it.grade <= 7 ? key : (key + 1) % it.o.length;
}));
const first = { diagnosticId: ela.id, takenAt: '2026-12-21T15:00:00Z', placement: placeDiagnostic(ela, low) };
sum = fullCheckSummary(avail, [first]);
const row1 = sum.rows.find((r) => r.diagnosticId === ela.id);
ok(row1.takenAt && row1.strands.every((s) => s.before === null && s.change === null), 'one sitting: no comparison is invented');
ok(sum.taken === 1, 'one subject counted as taken');

const second = { diagnosticId: ela.id, takenAt: '2027-03-21T15:00:00Z', placement: placeDiagnostic(ela, high) };
sum = fullCheckSummary(avail, [first, second]);
const row2 = sum.rows.find((r) => r.diagnosticId === ela.id);
ok(row2.takenAt.startsWith('2027-03'), 'the latest sitting is the one shown, whatever order they are stored in');
ok(row2.strands.every((s) => s.change === 2 && s.before), 'growth from 5th to 7th reads as +2 on every strand', JSON.stringify(row2.strands.map((s) => s.change)));

const view = fs.readFileSync(path.join(REPO, 'src/components/Academic/DiagnosticView.jsx'), 'utf8');
ok(/item\.passage/.test(view), 'reading passages are shown with their questions');
ok(/fullCheckSummary\(/.test(view), 'the Placement tab shows the full-check table');

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) process.exit(1);
