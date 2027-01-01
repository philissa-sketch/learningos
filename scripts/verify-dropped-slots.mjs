import './lib/academy-under-test.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

/**
 * A SLOT DROPPED FROM THE COURSE LEAVES THE LISTS, EVEN IF IT WAS STARTED.
 * (Jan 1, 2027.)
 *
 *   1. A dropped row is left out unless it was finished or graded; ticked
 *      steps and "in progress" do not keep it.
 *   2. Other rows are untouched.
 *   3. No dropped slot is still seeded from the school's placeholders.
 *   4. Every place the store sets or merges the books and assignments lists
 *      applies the filter.
 */

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const imp = (rel) => import(pathToFileURL(path.join(REPO, rel)).href);

let passed = 0;
const failures = [];
const ok = (label, cond, detail = '') => {
  if (cond) { passed += 1; console.log('PASS  ' + label); }
  else { failures.push(label); console.log('FAIL  ' + label + (detail ? `  ${detail}` : '')); }
};

const { withoutDroppedSlots } = await imp('src/lib/retiredSlots.js');
const rows = [
  { slotId: 'x::drop', status: 'in-progress', milestones: [{ completedAt: '2026-12-08' }] },
  { slotId: 'x::drop', status: 'done', completedAt: '2026-12-10', grade: 'B' },
  { slotId: 'x::keep', status: 'not-started' }
];
const kept = withoutDroppedSlots(rows, ['x::drop']);
ok('a started but unfinished dropped row is left out', !kept.includes(rows[0]));
ok('a finished or graded dropped row stays', kept.includes(rows[1]));
ok('other rows are untouched', kept.includes(rows[2]));
ok('no dropped list leaves the rows as they are', withoutDroppedSlots(rows, []) === rows);

const { DROPPED_SLOTS = [] } = await imp('src/academies/lamar/data/migrations/assignmentMigrations.js');
const { quarterlyAcademicPlaceholders, subjectBookPlaceholders } = await imp('src/academies/lamar/data/academicSuccessCenter/placeholders.js');
const seeded = new Set();
for (const byQuarter of Object.values(quarterlyAcademicPlaceholders || {})) for (const slots of Object.values(byQuarter)) for (const s of slots) seeded.add(s.slotId);
for (const slots of Object.values(subjectBookPlaceholders || {})) for (const s of slots) seeded.add(s.slotId);
ok('the school has dropped slots', DROPPED_SLOTS.length > 0);
for (const id of DROPPED_SLOTS) ok(`${id} is no longer seeded`, !seeded.has(id));

const store = fs.readFileSync(path.join(REPO, 'src/store/useAppStore.js'), 'utf8');
const count = (store.match(/withoutDroppedSlots\(/g) || []).length;
ok('the store filters books and assignments on load, merge and refresh', count >= 8, `${count} calls`);

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) { console.log(`${failures.length} CHECK(S) FAILED`); process.exit(1); }
console.log('ALL CHECKS PASSED');
