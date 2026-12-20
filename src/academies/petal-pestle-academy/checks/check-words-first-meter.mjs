// check-words-first-meter.mjs — Dec 20 2026: key words come before the lesson,
// and the Grown-Up Corner has a just-right meter.
// Run: node checks/check-words-first-meter.mjs
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const read = (p) => readFileSync(join(root, p), 'utf8');
const fails = [];
const ok = (c, m) => { console.log(`${c ? 'PASS' : 'FAIL'}  ${m}`); if (!c) fails.push(m); };

const reader = read('components/Lessons/LessonReader.jsx');
const hook = reader.indexOf('{lesson.hook.question}');
const words = reader.indexOf('<WordsFirst glossary={lesson.glossary}');
const video = reader.indexOf('THE VIDEO — IT SITS ABOVE THE PROSE');
ok(hook > -1 && words > hook && words < video, 'Words First sits after the hook and before the video and lesson text');
ok(!/<dl className="mt-3 space-y-2">\s*\{lesson\.glossary\.map/.test(reader), 'the old after-the-lesson glossary is gone (no duplicate)');
const wf = read('components/Lessons/WordsFirst.jsx');
ok(!/useAppStore|record|addLedgerEntry|speakChunks/.test(wf), 'the word check saves nothing, pays nothing, reads nothing aloud');

const { buildWordCheck } = await import(pathToFileURL(join(root, 'lib/wordCheck.js')).href);
{
  const g = [{ word: 'seed coat', plain: 'a' }, { word: 'embryo', plain: 'b' }, { word: 'endosperm', plain: 'c' }, { word: 'dormant', plain: 'd' }];
  const items = buildWordCheck(g, 'hb-m1-01');
  ok(items.length === 4 && items.every((it) => it.choices.includes(it.word) && it.choices.length === 3 && new Set(it.choices).size === 3), 'every meaning offers the right word and 2 others');
  ok(JSON.stringify(buildWordCheck(g, 'hb-m1-01')) === JSON.stringify(items), 'choices are stable between renders');
}

const { justRightRows, band } = await import(pathToFileURL(join(root, 'lib/justRight.js')));
ok(band(48).id === 'hard' && band(65).id === 'bit-hard' && band(70).id === 'right' && band(85).id === 'right' && band(90).id === 'easy' && band(null).id === 'none', 'bands: <60 too hard, 60–69 a bit hard, 70–85 just right, >85 ready for more');
const rows = justRightRows(
  [
    { testId: 'herbalism-q1-w1', percent: 50, at: '2026-12-01' },
    { testId: 'herbalism-q1-w2', percent: 90, at: '2026-12-02' },
    { testId: 'social-q1-w1', percent: 20, at: '2026-12-02' }
  ],
  { 'hb-m1-01': { lessonId: 'hb-m1-01', lastReadAt: '2026-12-01', practice: { asked: 4, correct: 3 } } }
);
const hb = rows.find((r) => r.id === 'herbalism');
ok(hb.testPct === 70 && hb.practicePct === 75 && hb.band.id === 'right', 'herbalism: tests and practice averaged per course');
ok(rows.find((r) => r.id === 'social').testPct === 20, 'courses do not mix');
const dash = read('components/Parent/ParentDashboard.jsx');
ok(/tab === 'report' && <JustRightPanel \/>/.test(dash), 'the meter shows on the One-page report');

process.exit(fails.length ? 1 : 0);
