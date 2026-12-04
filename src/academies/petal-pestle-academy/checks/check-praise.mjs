// ---------------------------------------------------------------------------
// check-praise.mjs — Dr. Marigold on a right answer (Dec 4 2026).
//
// Asked for: "Correct-answer feedback, voiced as Dr. Marigold … in weekly
// tests, reading tests and lessons. Rotate at least 8 varied lines with no
// repeats."
//
//   1. At least 8 lines, all different.
//   2. The deck: no line twice in a row — including across a reshuffle — and
//      every line used once before any comes back.
//   3. No line talks about petals, seeds, scores or being smart (being right is
//      never paid, and praise is for the thinking — see lib/praise.js).
//   4. A results screen's line for a question stays the same on re-render.
//   5. All three screens show it: the weekly test, the reading screen, and the
//      lesson's Quick check and extra round. A lesson speaks it only for an
//      answer just given.
//
// Run: node checks/check-praise.mjs        (self-test: --self-test)
// ---------------------------------------------------------------------------
import { readFileSync, cpSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';

const here = dirname(fileURLToPath(import.meta.url));
const arg = process.argv.find((a) => a.startsWith('--root='));
const root = arg ? arg.slice(7) : join(here, '..');

if (process.argv.includes('--self-test')) {
  const bugs = [
    ['too few lines', 'lib/praise.js', (s) => s.replace(/  'Correct\. I’d write[^\n]*\n  'Yes! You[^\n]*\n  'Well spotted[^\n]*\n  'Just right[^\n]*\n  'You’ve got it[^\n]*\n/, '')],
    ['a repeated line', 'lib/praise.js', (s) => s.replace("'Beautifully done. You knew why, not only what.'", "'Exactly right. That is how a good herbalist pays attention.'")],
    ['a reshuffle can repeat the last line', 'lib/praise.js', (s) => s.replace('if (lines.length > 1 && pile[0] === last) pile.push(pile.shift());', '')],
    ['lines drawn at random, not dealt', 'lib/praise.js', (s) => s.replace('      last = pile.shift();', '      last = lines[Math.floor(rand() * lines.length)];')],
    ['praise mentions being paid', 'lib/praise.js', (s) => s.replace("'Spot on. You remembered the part that matters.'", "'Spot on — that earns you petals.'")],
    ['a line changes on every render', 'lib/praise.js', (s) => s.replace('      if (!given.has(key)) given.set(key, deck.next());\n      return given.get(key);', '      return deck.next();')],
    ['weekly test has no praise', 'components/Assess/TestView.jsx', (s) => s.replace('{row.correct && <MarigoldPraise line={praise.lineFor(row.questionId)} />}', '')],
    ['reading test has no praise', 'components/Assess/ReadingLessonView.jsx', (s) => s.replace('{!wrong && <MarigoldPraise line={praise.lineFor(q.id)} />}', '')],
    ['lesson Quick check has no praise', 'components/Lessons/LessonReader.jsx', (s) => s.replace('<MarigoldPraise line={praise.lineFor(`check:${c.prompt}`)}', '<span line={praise.lineFor(`check:${c.prompt}`)}')],
    ['a lesson reads restored answers aloud', 'components/Lessons/LessonReader.jsx', (s) => s.replace('speak={justRight.has(`check:${c.prompt}`)}', 'speak')],
    ['praise is not spoken at all', 'components/Mentor/MarigoldPraise.jsx', (s) => s.replace('if (speak && line) sayMessage([line]);', '')]
  ];
  let ok = true;
  for (const [name, file, f] of bugs) {
    const d = mkdtempSync(join(tmpdir(), 'cpr-'));
    cpSync(join(here, '..'), d, { recursive: true });
    const p = join(d, file);
    const a = readFileSync(p, 'utf8');
    const b = f(a);
    if (a === b) {
      console.log('CANNOT apply:', name);
      ok = false;
      continue;
    }
    writeFileSync(p, b);
    const r = spawnSync('node', [join(d, 'checks/check-praise.mjs'), '--root=' + d], { encoding: 'utf8' });
    console.log((r.status !== 0 ? 'caught   ' : 'MISSED   ') + name);
    if (r.status === 0) ok = false;
  }
  process.exit(ok ? 0 : 1);
}

const P = await import(pathToFileURL(join(root, 'lib/praise.js')).href + '?t=' + Date.now());
const fails = [];

// ---- 1 ----
const lines = P.PRAISE_LINES;
if (lines.length < 8) fails.push(`only ${lines.length} praise lines (at least 8 asked for)`);
if (new Set(lines).size !== lines.length) fails.push('two praise lines are the same');

// ---- 3 ----
for (const l of lines) {
  if (/petal|seed|score|point|smart|clever|genius|prize|reward/i.test(l)) fails.push(`a praise line talks about being paid or being clever: "${l}"`);
}

// ---- 2: many seeds, many rounds ----
for (let seed = 1; seed <= 40; seed++) {
  let x = seed;
  const rand = () => ((x = (x * 9301 + 49297) % 233280) / 233280);
  const deck = P.makePraiseDeck(lines, rand);
  const drawn = Array.from({ length: lines.length * 4 }, () => deck.next());
  for (let i = 1; i < drawn.length; i++) {
    if (drawn[i] === drawn[i - 1]) {
      fails.push(`seed ${seed}: the same line twice in a row at draw ${i + 1}`);
      break;
    }
  }
  for (let r = 0; r < 4; r++) {
    const round = drawn.slice(r * lines.length, (r + 1) * lines.length);
    if (new Set(round).size !== lines.length) {
      fails.push(`seed ${seed}: round ${r + 1} repeats a line before all ${lines.length} were used`);
      break;
    }
  }
  if (fails.length > 5) break;
}

// ---- 4 ----
const book = P.makePraiseBook(P.makePraiseDeck(lines));
const a1 = book.lineFor('q1');
book.lineFor('q2');
if (book.lineFor('q1') !== a1) fails.push('the line under a question changes when the screen re-renders');
if (book.lineFor('q2') === a1) fails.push('two questions on one screen get the same line');

// ---- 5: wiring ----
const txt = (p) => readFileSync(join(root, p), 'utf8');
if (!txt('components/Assess/TestView.jsx').includes('{row.correct && <MarigoldPraise line={praise.lineFor(row.questionId)} />}')) {
  fails.push('the weekly test results give a right answer no praise');
}
if (!txt('components/Assess/ReadingLessonView.jsx').includes('{!wrong && <MarigoldPraise line={praise.lineFor(q.id)} />}')) {
  fails.push('the reading screen gives a right answer no praise');
}
const reader = txt('components/Lessons/LessonReader.jsx');
if (!reader.includes('<MarigoldPraise line={praise.lineFor(`check:${c.prompt}`)} speak={justRight.has(`check:${c.prompt}`)} />')) {
  fails.push('a right Quick check answer gets no praise, or it is read aloud for answers she gave on an earlier day');
}
if (!reader.includes('<MarigoldPraise line={praise.lineFor(`extra:${q.id}`)} speak={justRight.has(`extra:${q.id}`)} />')) {
  fails.push('a right extra-round answer gets no praise');
}
const comp = txt('components/Mentor/MarigoldPraise.jsx');
if (!comp.includes('if (speak && line) sayMessage([line]);')) fails.push('the praise is never said in Dr. Marigold’s voice');
if (!comp.includes('MARIGOLD.name')) fails.push('the praise is not signed by Dr. Marigold');

if (fails.length) {
  console.log('FAIL\n- ' + fails.join('\n- '));
  process.exit(1);
}
console.log(
  `PASS: ${lines.length} different praise lines, dealt so none repeats until all are used and none comes twice in a row ` +
  '(40 shuffles, 4 rounds each); none mentions petals, seeds, scores or being clever; a line stays with its question; ' +
  'weekly tests, reading tests and lessons all show it, spoken in Dr. Marigold’s voice only for an answer just given.\n' +
  'NOT TESTED HERE: how it looks, or the voice itself.'
);
