// ---------------------------------------------------------------------------
// LINE PLOT LAB. Run: node scripts/verify-line-plot.mjs
//
// Mission Control audit fix 6 (Dec 22, 2026): line-plot practice built from
// the learner's own weekly records. Every answer must come from the same
// counts the plot draws, and the set must not disturb the grammar drill that
// shares its table.
// ---------------------------------------------------------------------------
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

const L = await import(moduleUrl('src/lib/linePlot.js'));
const G = await import(moduleUrl('src/lib/grammarDrill.js'));

ok(L.weekStart('2026-12-24') === '2026-12-21' && L.weekStart('2026-12-21') === '2026-12-21' && L.weekStart('2026-12-27') === '2026-12-21', 'weeks start on Monday');
const counts = L.weeklyCounts(['2026-12-14', '2026-12-15', '2026-12-16', '2026-12-08', '2026-11-02', '2026-12-22'], '2026-12-22', 4);
ok(JSON.stringify(counts.map((c) => c.count)) === JSON.stringify([0, 0, 1, 3]), 'counts are per full week before this one, empty weeks are 0, this week is left out');
const values = [0, 2, 2, 3, 1, 2, 0, 4];
const qs = L.linePlotQuestions(values, 'workouts');
const by = Object.fromEntries(qs.map((q) => [q.id, q.answer]));
ok(qs.length === 5, 'five questions');
ok(by.weeks === 8 && by.range === 4 && by.total === 14 && by.mode === 2, 'answers are computed from the plotted numbers');
ok(by['at-least'] === values.filter((v) => v >= 2).length, 'the "at least" count matches');
const tie = L.linePlotQuestions([1, 1, 2, 2], 'x');
ok(!tie.some((q) => q.id === 'mode') && tie.length === 5, 'no mode question when two values tie');
ok(L.checkAnswer({ answer: 3 }, ' 3 ') && !L.checkAnswer({ answer: 3 }, '') && !L.checkAnswer({ answer: 0 }, ''), 'a blank is never right, even when the answer is 0');
ok(JSON.stringify(L.tally([0, 2, 2]).map((t) => t.times)) === JSON.stringify([1, 0, 2]), 'the plot shows every number from 0 up, even with no X');

const log = [{ date: '2027-01-08', kind: 'line-plot', results: [{ itemId: 'weeks', correct: true }], correct: 5, total: 5, createdAt: '2027-01-08T15:00:00Z' }];
ok(G.currentSkill({ perDay: 6, passScore: 5, passDays: 2, skills: [{ id: 's', items: [] }] }, log)?.id === 's' && G.sittingOn(log, '2027-01-08') === null, 'a line-plot set never counts as a grammar sitting');
const store = read('src/store/useAppStore.js');
ok(/r\.date === date && r\.kind === 'sitting'/.test(store), 'a line-plot set does not take the grammar drill\'s daily XP');
ok(/kind: 'line-plot'/.test(store), 'sets are saved with their own kind');
const dash = read('src/components/Dashboard/MissionControlDashboard.jsx');
ok(/WEEKLY_PRACTICE\.map/.test(dash) && /r\.correct >= p\.passScore/.test(dash), 'the Today row stops once the set is passed enough times');

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) { console.log('\n' + failures.length + ' CHECK(S) FAILED'); process.exit(1); }
console.log('\nALL CHECKS PASSED');
