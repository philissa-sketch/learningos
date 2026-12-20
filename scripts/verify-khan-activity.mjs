import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

/**
 * KHAN ACTIVITY FILE → STUCK SKILLS.  (Dec 20, 2026)
 * Holds src/lib/khanActivity.js: the weekly activity file Claude writes is
 * read correctly, re-imports are no-ops (stable keys), and the stuck-skill
 * rule flags real struggle without flagging a normal learning curve.
 */
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const mod = (p) => pathToFileURL(path.join(ROOT, p)).href;
const fails = [];
const ok = (cond, msg) => {
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${msg}`);
  if (!cond) fails.push(msg);
};

const a = await import(mod('src/lib/khanActivity.js'));
const db = await import(mod('src/db/db.js')).catch(() => null);

const file = [
  a.ACTIVITY_HEADERS.join(','),
  '2026-12-17 09:13,6th grade math,Order of operations with fractions and exponents,exercise,-,0,2/4',
  '2026-12-17 09:30,6th grade math,Order of operations with fractions and exponents,exercise,Proficient,0,4/4',
  '2026-12-16 10:00,6th grade math,Divide fractions word problems,exercise,-,3,1/4',
  '2026-12-16 10:10,6th grade math,Ratio tables,exercise,-,2,3/4',
  '2026-12-16 10:20,6th grade math,Ratio tables,exercise,-,2,3/4',
  '2026-12-16 10:30,6th grade math,Ratio tables,exercise,Familiar,2,3/4',
  '2026-12-16 13:43,Middle school chemistry,Heat capacity,video,-,0,-',
  '2026-10-01 09:00,6th grade math,Old struggle,exercise,-,1,0/4',
  '"2026-12-15 08:00","World history","Rome, the republic",quiz,-,5,2/5'
].join('\n');

const parsed = a.parseActivityFile(file);
ok(parsed.ok && parsed.rows.length === 9, 'reads all 9 lines');
ok(parsed.rows[0].percent === 50 && parsed.rows[0].correct === 2 && parsed.rows[0].total === 4, '2/4 becomes 50%');
ok(parsed.rows[6].percent === null && parsed.rows[6].mastery === null, 'a dash means no score and no mastery');
ok(parsed.rows[8].activity === 'Rome, the republic', 'comma inside quotes is kept');
ok(new Set(parsed.rows.map((r) => r.key)).size === 9, 'every line gets its own key');
ok(a.parseActivityFile(file).rows.every((r, i) => r.key === parsed.rows[i].key), 're-reading the same file gives the same keys (re-import is a no-op)');
ok(!a.parseActivityFile('Assignment Name,Student Name\nx,y').ok, 'the assignment CSV is not mistaken for an activity file');

const stuck = a.stuckSkills(parsed.rows, { today: new Date(2026, 11, 20) });
const names = stuck.map((s) => s.activity);
ok(!names.includes('Order of operations with fractions and exponents'), '2/4 then Proficient is a learning curve, not stuck');
ok(names.includes('Divide fractions word problems'), 'one try at 25% with no Proficient is stuck');
ok(names.includes('Ratio tables'), 'three tries without Proficient is stuck');
ok(names.includes('Rome, the republic'), 'a 40% quiz is stuck');
ok(!names.includes('Heat capacity'), 'videos are never flagged');
ok(!names.includes('Old struggle'), 'lines older than 4 weeks are left out');
ok(stuck[0].activity === 'Ratio tables', 'most attempts listed first');

if (db) {
  ok(typeof db.loadAllKhanActivity === 'function' && typeof db.bulkPutKhanActivity === 'function', 'db exposes load and bulk-put for khanActivity');
  ok(!('deleteKhanActivity' in db), 'db has no delete function for khanActivity');
}

if (fails.length) {
  console.error(`\n${fails.length} failed`);
  process.exit(1);
}
console.log('\nAll Khan activity checks passed.');
