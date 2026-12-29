// ---------------------------------------------------------------------------
// check-declutter.mjs — the Dec 20 2026 declutter decisions hold.
//
//   1. Auto-tick: workDoneToday() sees saved work for each auto subject,
//      returns null for blocks the app cannot see, and TodayView uses it and
//      turns the hand tick off for auto blocks.
//   2. Finish Up can no longer finish a project (it opens the project).
//   3. Her bar: no Check-In tab; My Learning shows 5 items; hidden screens
//      still have one home; "Catch-Up" is not a label she reads.
//   4. Grown-Up Corner: Goals, Annual report, Strand detail, Answer history
//      live under More.
//
// Run: node checks/check-declutter.mjs
// ---------------------------------------------------------------------------
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const read = (p) => readFileSync(join(root, p), 'utf8');
const fails = [];
const ok = (c, m) => { console.log(`${c ? 'PASS' : 'FAIL'}  ${m}`); if (!c) fails.push(m); };

const { workDoneToday } = await import(pathToFileURL(join(root, 'lib/autoTick.js')));
const day = '2026-12-22';
const noon = new Date(2026, 11, 22, 12).toISOString();
const state = {
  skillsBlockState: { lastSkillsDay: day },
  journal: [{ at: noon }],
  spellingResults: [{ dayKey: day }],
  attempts: [{ kind: 'reading-lesson', dayKey: day }, { testId: 'sciencelab-q2-w3', dayKey: day }],
  lessonReads: { 'hb-m3-01': { lessonId: 'hb-m3-01', lastReadAt: noon } }
};
for (const subject of ['skills', 'journal', 'words', 'reading', 'herbalism', 'science']) {
  ok(workDoneToday({ subject }, state, day) === true, `${subject}: saved work today ticks it`);
  ok(workDoneToday({ subject }, state, '2026-12-23') === false, `${subject}: no work that day, no tick`);
}
ok(workDoneToday({ subject: 'social' }, state, day) === false, 'social: herbalism work does not tick Social Studies');
for (const subject of ['math', 'writing', 'catchup', undefined]) {
  ok(workDoneToday({ subject }, state, day) === null, `${subject || 'no subject'}: app cannot see it, hand tick stays`);
}
const today = read('components/Schedule/TodayView.jsx');
ok(/workDoneToday\(b, autoState, day\)/.test(today), 'TodayView asks workDoneToday for each block');
ok(/disabled=\{auto !== null\}/.test(today), 'TodayView switches the hand tick off for auto blocks');
ok(/markScheduleBlocksDone\(/.test(today) && /async markScheduleBlocksDone\(/.test(read('store/useAppStore.js')), 'auto ticks are written to the day record in one write');

const catchUpView = read('components/Schedule/CatchUpView.jsx');
ok(!/setProjectDone/.test(catchUpView), 'Finish Up cannot finish a project');
ok(/onNavigate\?\.\('projects'\)/.test(catchUpView), 'Finish Up opens the project instead');

const nav = await import(pathToFileURL(join(root, 'config/navigation.js')));
ok(!nav.NAV.some((t) => t.id === 'checkin'), 'no Check-In tab on her bar');
const learning = nav.NAV.find((t) => t.id === 'learning');
const shown = learning.sections.filter((s) => !s.hidden).map((s) => s.id);
ok(JSON.stringify(shown) === JSON.stringify(['lessons', 'herbs', 'words', 'movement', 'levels']), `My Learning shows 5 items (got ${shown.join(', ')})`);
for (const v of ['diagnostic', 'plan', 'year', 'reading', 'levels']) ok(nav.tabForView(v) !== null, `${v} still has one home`);
ok(nav.sectionsFor('lessons').every((s) => !s.hidden), 'hidden screens are not on her second row');
const herLabels = JSON.stringify(nav.NAV) + read('config/schedule.js').match(/label: '[^']*'/g).join(' ');
ok(!/Catch-Up/.test(herLabels), 'no "Catch-Up" label she reads');
// Dec 28 2026 (owner): the More tab is gone. Strand detail, Goals (kept) and the
// Annual report live under Report; the Answer history screen was removed.
ok(!nav.PARENT_NAV.some((t) => t.id === 'more'), 'there is no More tab');
const report = nav.PARENT_NAV.find((t) => t.id === 'report');
ok(report && ['strands', 'goals', 'annual'].every((id) => report.sections.some((s) => s.id === id)), 'Strand detail, Goals and the Annual report are under Report');
ok(!nav.ALL_PARENT_VIEWS.includes('history'), 'the Answer history screen is gone');

process.exit(fails.length ? 1 : 0);
