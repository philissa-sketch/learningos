// ---------------------------------------------------------------------------
// check-winter-week.mjs — winter week Dec 21–27 2026 (owner, Dec 21).
//
// Holds: on every date Dec 21–27 her day has NO timetable blocks (the normal
// week is hidden); Today still shows its cards (book report, project,
// keep-watching, Finish Up) and a break-day note instead of the empty-day
// message; Dec 28 is a normal day again.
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

const { orderedBlocksForDay, DEFAULT_SCHEDULE } = await import(pathToFileURL(join(root, 'config/schedule.js')));
for (let d = 21; d <= 27; d++) {
  ok(orderedBlocksForDay(DEFAULT_SCHEDULE, new Date(2026, 11, d, 10)).length === 0, `Dec ${d}: no timetable blocks`);
}
ok(orderedBlocksForDay(DEFAULT_SCHEDULE, new Date(2026, 11, 28, 10)).some((b) => b.id === 'blk-math'), 'Dec 28: her normal Monday is back');

const tv = readFileSync(join(root, 'components/Schedule/TodayView.jsx'), 'utf8');
ok(!/cardsOn/.test(tv), 'Today does not hide its cards');
// Dec 28 2026 (owner): the cards moved inside her day — the book report step in
// the writing block, the project step in Herbalism, the watch in the first
// block — and Finish Up became "Still to do this week" at the bottom of Today.
for (const x of ["bookStep.state === 'open'", '{b.id === projectBlockId && projectStep}', '{b.id === ordered[0]?.id && watchLine}', '<CatchUpView onNavigate={onNavigate} />']) ok(tv.includes(x), `Today still shows: ${x}`);
ok(/specialDayBlocks\(new Date\(\)\) && \(/.test(tv) && tv.includes('{BREAK_DAY_NOTE}'), 'a break day shows the winter-week note');
const ww = readFileSync(join(root, 'config/winterWeek.js'), 'utf8');
ok(!/\bbehind\b|catch[ -]?up/i.test(ww.match(/BREAK_DAY_NOTE = '([^']*)'/)[1]), 'the note she reads has no "behind"/"catch up"');

process.exit(fails.length ? 1 : 0);
