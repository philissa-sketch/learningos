// ---------------------------------------------------------------------------
// check-retakes-paused.mjs — no re-takes before round 2 (Dec 28 2026, owner:
// "it doesn't make any sense to have her retake this work now if we are
// adding them to qtr 3 and 4").
//
// Until Jan 4 2027: the re-take garden and lessons-to-redo list are hidden on
// Today, a Today block that would open a re-take goes to the learning games,
// and My Lessons shows "No re-takes this week" instead of a re-take button.
// From Jan 4 all of it is back (round 2 re-takes are real). Nothing deleted.
//
// Run: node checks/check-retakes-paused.mjs [--self-test]
// ---------------------------------------------------------------------------
import { readFileSync, mkdtempSync, cpSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const arg = process.argv.find((a) => a.startsWith('--root='));
const root = arg ? arg.slice(7) : join(here, '..');

if (process.argv.includes('--self-test')) {
  const bugs = [
    ['garden still shown', 'components/Schedule/CatchUpView.jsx', (s) => s.replace('const garden = beforeRound2 ? (', 'const garden = false ? (')],
    ['redo list still shown', 'components/Schedule/CatchUpView.jsx', (s) => s.replace('{!beforeRound2 && (work.redo || []).length > 0 && (', '{(work.redo || []).length > 0 && (')],
    ['Today block opens the re-take', 'lib/blockLinks.js', (s) => s.replace("if (step?.kind === 'test' && step.attempts > 0 && retakesPaused()) {", "if (false) {")],
    ['paused forever', 'lib/blockLinks.js', (s) => s.replace('return !round2On(day);', 'return true;')],
    ['My Lessons re-take button', 'components/Lessons/LessonsView.jsx', (s) => s.replace(') : wAttempts.length > 0 && retakesPaused() ? (', ') : false ? (')]
  ];
  let ok = true;
  for (const [name, file, f] of bugs) {
    const d = mkdtempSync(join(tmpdir(), 'rp-'));
    cpSync(join(here, '..'), d, { recursive: true });
    const p = join(d, file);
    const a = readFileSync(p, 'utf8');
    const b = f(a);
    if (a === b) { console.log('CANNOT apply:', name); ok = false; continue; }
    writeFileSync(p, b);
    const r = spawnSync(process.execPath, [join(d, 'checks', 'check-retakes-paused.mjs'), `--root=${d}`], { encoding: 'utf8' });
    const caught = r.status !== 0;
    console.log(`${caught ? 'caught' : 'MISSED'}  ${name}`);
    if (!caught) ok = false;
  }
  console.log(ok ? `\nAll ${bugs.length} bugs caught.` : '\nSome bugs were missed.');
  process.exit(ok ? 0 : 1);
}

const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); };
const src = (p) => readFileSync(join(root, p), 'utf8');
const bl = await import(pathToFileURL(join(root, 'lib/blockLinks.js')).href);

ok(bl.retakesPaused(new Date(2026, 11, 29, 12)) && !bl.retakesPaused(new Date(2027, 0, 4, 12)), 're-takes are paused Dec 29 and back on Jan 4');
const cu = src('components/Schedule/CatchUpView.jsx');
ok(/const beforeRound2 = !round2On\(new Date\(\)\);/.test(cu) && /const garden = beforeRound2 \? \(/.test(cu) && /data-retakes-paused/.test(cu), 'Still to do hides the re-take garden before Jan 4');
ok(/\{!beforeRound2 && \(work\.redo \|\| \[\]\)\.length > 0 && \(/.test(cu), 'Still to do hides lessons to redo before Jan 4');
const blSrc = src('lib/blockLinks.js');
ok(/if \(step\?\.kind === 'test' && step\.attempts > 0 && retakesPaused\(\)\) \{\s*return \{\s*kind: 'view',\s*label: 'No re-take this week: play a learning game',\s*view: 'games'/.test(blSrc), 'a Today block that would open a re-take goes to the games');
const lv = src('components/Lessons/LessonsView.jsx');
ok(/if \(step\.kind === 'test' && step\.attempts > 0 && retakesPaused\(\)\) \{/.test(lv) && /\) : wAttempts\.length > 0 && retakesPaused\(\) \? \(/.test(lv), 'My Lessons shows no re-take button before Jan 4');

if (fails.length) { for (const f of fails) console.log('FAIL ', f); process.exit(1); }
console.log('PASS: no re-takes before Jan 4 (garden, redo list, Today blocks, My Lessons); back from Jan 4.');
