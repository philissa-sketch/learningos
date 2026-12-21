// ---------------------------------------------------------------------------
// PLANNER PAUSE. Run: node scripts/verify-planner-pause.mjs
//
// The parent (Dec 21, 2026): hide Planner items on his Today page and in
// Morning Meeting until Dec 28. Only rows from her Planner
// tab are hidden, only inside the window, and her own tab is untouched.
// ---------------------------------------------------------------------------
import './lib/academy-under-test.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const moduleUrl = (rel) => pathToFileURL(path.join(REPO, rel)).href;
const read = (rel) => fs.readFileSync(path.join(REPO, rel), 'utf8');
const academyUnderTest = process.env.ACADEMY || 'lamar';

let passed = 0;
const failures = [];
function ok(cond, label) {
  if (cond) { passed += 1; console.log('PASS  ' + label); }
  else { failures.push(label); console.log('FAIL  ' + label); }
}

const { installAcademyContent } = await import(moduleUrl('src/content/academyContent.js'));
installAcademyContent(await import(moduleUrl(`src/academies/${academyUnderTest}/content.js`)), academyUnderTest);
const { withoutPausedPlanner, plannerPausedOn } = await import(moduleUrl('src/lib/plannerFeeds.js'));

const items = [{ source: 'planner', title: 'p' }, { source: 'academic', title: 'a' }, { source: 'garden', title: 'g' }];
const mm = read('src/components/Morning/MorningMeeting.jsx');
ok((mm.match(/withoutPausedPlanner\(buildPlannerItems\(/g) || []).length === 2, 'Morning Meeting filters both of its planner lists');
ok(/withoutPausedPlanner\(\[/.test(read('src/components/Dashboard/AcademicCenterCard.jsx')), 'the card on his Today page filters its rows');
ok(/\{!plannerPausedOn\(today\) && \(\s*<div>\s*<p[^>]*>\s*Today\s*<\/p>/.test(read('src/components/Dashboard/MissionControlDashboard.jsx')), 'the daily Today list is hidden while paused');
ok(!/withoutPausedPlanner/.test(read('src/components/Dashboard/ParentDashboard.jsx')), 'her own Planner tab is never filtered');

if (academyUnderTest === 'lamar') {
  ok(plannerPausedOn('2026-12-21') && plannerPausedOn('2026-12-27'), 'paused Dec 21 through Dec 27');
  ok(!plannerPausedOn('2026-12-20') && !plannerPausedOn('2026-12-28'), 'not paused before, and back on Dec 28');
  const mid = withoutPausedPlanner(items, '2026-12-22');
  ok(mid.length === 2 && !mid.some((i) => i.source === 'planner'), 'inside the window only Planner rows go');
  ok(withoutPausedPlanner(items, '2026-12-28').length === 3, 'after it, everything shows again');
} else {
  ok(withoutPausedPlanner(items, '2026-12-22').length === 3, 'a school with no pause hides nothing');
}

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) { console.log('\n1 CHECK(S) FAILED'); process.exit(1); }
console.log('\nALL CHECKS PASSED');
