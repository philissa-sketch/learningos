// ---------------------------------------------------------------------------
// check-winter-week.mjs — the Dec 21–24 2026 winter week shows in her day.
//
// Holds: on each winter-week date orderedBlocksForDay() returns the special
// list (not her timetable); on a normal day it returns her timetable; every
// `link` names a screen her school can open; no block a child reads says
// "behind" or "catch up"; nothing reads aloud automatically.
//
// Run: node checks/check-winter-week.mjs
// ---------------------------------------------------------------------------
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const fails = [];
const ok = (c, m) => { console.log(`${c ? 'PASS' : 'FAIL'}  ${m}`); if (!c) fails.push(m); };

const { SPECIAL_DAYS } = await import(pathToFileURL(join(root, 'config/winterWeek.js')));
const { orderedBlocksForDay, DEFAULT_SCHEDULE } = await import(pathToFileURL(join(root, 'config/schedule.js')));
const { resolveBlockTarget } = await import(pathToFileURL(join(root, 'lib/blockLinks.js'))).catch(() => ({}));
const herSchool = readFileSync(join(root, 'screens/HerSchool/HerSchool.jsx'), 'utf8');

for (const key of ['2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24']) {
  const [y, m, d] = key.split('-').map(Number);
  const day = orderedBlocksForDay(DEFAULT_SCHEDULE, new Date(y, m - 1, d, 10));
  ok(day.length === SPECIAL_DAYS[key].length && day.every((b) => SPECIAL_DAYS[key].some((s) => s.id === b.id)), `${key} shows the winter-week day`);
  const ids = day.map((b) => b.id);
  ok(new Set(ids).size === ids.length, `${key} block ids are unique`);
}
const normal = orderedBlocksForDay(DEFAULT_SCHEDULE, new Date(2027, 0, 5, 10));
ok(normal.some((b) => b.id === 'blk-math'), 'a normal January day still shows her timetable');

for (const [key, blocks] of Object.entries(SPECIAL_DAYS)) {
  for (const b of blocks) {
    if (b.link) ok(herSchool.includes(`view === '${b.link.view}'`), `${key} ${b.id}: link opens a real screen (${b.link.view})`);
    const words = `${b.label} ${b.note || ''} ${b.link?.label || ''}`.toLowerCase();
    ok(!/\bbehind\b|catch[ -]?up/.test(words), `${key} ${b.id}: no "behind"/"catch up" in what she reads`);
  }
}
if (resolveBlockTarget) {
  const t = resolveBlockTarget(SPECIAL_DAYS['2026-12-21'][1]);
  ok(t && t.view === 'diagnostic', 'a block with a link resolves to that screen');
} else {
  ok(/block\?\.link\?\.view/.test(readFileSync(join(root, 'lib/blockLinks.js'), 'utf8')), 'blockLinks reads block.link first');
}
ok(!/autoRead|speakChunks/.test(readFileSync(join(root, 'config/winterWeek.js'), 'utf8')), 'nothing reads aloud automatically');

const ww = await import(pathToFileURL(join(root, 'config/winterWeek.js')));
ok(ww.todayCardsHidden(new Date(2026, 11, 21, 9)) && ww.todayCardsHidden(new Date(2026, 11, 27, 20)), 'extra Today cards hidden Dec 21-27');
ok(!ww.todayCardsHidden(new Date(2026, 11, 28, 8)), 'and back on Monday Dec 28');
const tv = readFileSync(join(root, 'components/Schedule/TodayView.jsx'), 'utf8');
ok(['cardsOn && bookNow', 'cardsOn && projectNow', 'cardsOn && monitorNow', 'cardsOn && catchUp'].every((x) => tv.includes(x)), 'Today hides the 4 extra cards while hidden');

process.exit(fails.length ? 1 : 0);
