// ---------------------------------------------------------------------------
// check-catch-up.mjs — Friday's "Finish the week" lesson list (Dec 4 2026).
//
// Reported: "In Finish this week there's just random lessons. Not lessons
// that were due." The list used to show the rest of every curriculum week she
// had started — lessons no block on her timetable had ever set. Now a lesson
// is due only when a block set it this week (Monday–Thursday, days already
// past) and she has not read it. This holds the list to that rule, against
// the real DEFAULT_SCHEDULE and the real course order.
//
// Run: node checks/check-catch-up.mjs        (self-test: --self-test)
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
    {
      name: 'back to listing the rest of every started curriculum week',
      file: 'lib/catchUp.js',
      f: (s) => s.replace('let owed = sessions - doneThisWeek;', 'let owed = 99;')
    },
    {
      name: "lessons she read this week no longer count against what was set",
      file: 'lib/catchUp.js',
      f: (s) => s.replace('let owed = sessions - doneThisWeek;', 'let owed = sessions;')
    },
    {
      name: "today's block counted as already missed",
      file: 'lib/catchUp.js',
      f: (s) => s.replace('if (day >= todayMidnight) break;', 'if (day > todayMidnight) break;')
    },
    {
      name: 'a Catch-Up row opens the course index, not the lesson',
      file: 'components/Schedule/CatchUpView.jsx',
      f: (s) => s.replace("onNavigate?.('lessons', l.course, firstDueByCourse[l.course])", "onNavigate?.('lessons')")
    },
    {
      name: 'the store stops passing the timetable to Catch-Up',
      file: 'store/useAppStore.js',
      f: (s) => s.replace('sessionsByCourse: scheduledSessionsThisWeek(', 'sessionsByCourseX: scheduledSessionsThisWeek(')
    }
  ];
  let ok = true;
  for (const bug of bugs) {
    const d = mkdtempSync(join(tmpdir(), 'ccu-'));
    cpSync(join(here, '..'), d, { recursive: true });
    const p = join(d, bug.file);
    const a = readFileSync(p, 'utf8');
    const b = bug.f(a);
    if (a === b) {
      console.log('CANNOT apply:', bug.name);
      ok = false;
      continue;
    }
    writeFileSync(p, b);
    const r = spawnSync('node', [join(d, 'checks/check-catch-up.mjs'), '--root=' + d], { encoding: 'utf8' });
    console.log((r.status !== 0 ? 'caught   ' : 'MISSED   ') + bug.name);
    if (r.status === 0) ok = false;
  }
  process.exit(ok ? 0 : 1);
}

const cu = await import(pathToFileURL(join(root, 'lib/catchUp.js')).href + '?t=' + Date.now());
const S = await import(pathToFileURL(join(root, 'config/schedule.js')).href + '?t=' + Date.now());
const R = await import(pathToFileURL(join(root, 'lib/rotatingBlock.js')).href + '?t=' + Date.now());
const fails = [];

// The week of Mon Nov 30 – Fri Dec 4 2026, on the default timetable.
const FRIDAY = new Date('2026-12-04T15:00:00');
const WEDNESDAY = new Date('2026-12-02T10:00:00');
const MON = '2026-11-30T15:00:00';
const at = (iso) => new Date(iso).toISOString();

// She is mid-course in Herbalism (first 20 read before this week) and in The
// Human Body (first 10 read before this week).
const hb = R.courseLessonOrder('herbalism');
const body = R.courseLessonOrder('humanbody');
const before = [
  ...hb.slice(0, 20).map((id) => ({ lessonId: id, firstReadAt: at('2026-11-20T15:00:00') })),
  ...body.slice(0, 10).map((id) => ({ lessonId: id, firstReadAt: at('2026-11-19T15:00:00') }))
];
// This week: 2 Herbalism lessons (of 4 Herbalism blocks Mon–Thu), and both
// Human Body lessons its two Tue/Thu blocks set.
const thisWeek = [
  { lessonId: hb[20], firstReadAt: at(MON) },
  { lessonId: hb[21], firstReadAt: at('2026-12-01T15:00:00') },
  { lessonId: body[10], firstReadAt: at('2026-12-01T15:00:00') },
  { lessonId: body[11], firstReadAt: at('2026-12-03T15:00:00') }
];
const rows = [...before, ...thisWeek];
const reads = rows.map((r) => r.lessonId);

const sessions = cu.scheduledSessionsThisWeek(S.DEFAULT_SCHEDULE, reads, FRIDAY);
if (sessions.herbalism !== 4) fails.push(`Herbalism should have 4 sessions Mon–Thu (got ${sessions.herbalism})`);
if (sessions.humanbody !== 2) fails.push(`The Human Body should have 2 sessions (Tue/Thu) (got ${sessions.humanbody})`);

const res = cu.catchUpList({ lessonsRead: reads, lessonReadRows: rows, sessionsByCourse: sessions, today: FRIDAY });
const ids = res.lessons.map((l) => l.lessonId);
// Herbalism: 4 set, 2 read → exactly the next 2 unread, in order.
if (JSON.stringify(ids.filter((id) => hb.includes(id))) !== JSON.stringify([hb[22], hb[23]])) {
  fails.push(`Herbalism owed should be ${hb[22]}, ${hb[23]} (got ${ids.filter((id) => hb.includes(id)).join(', ') || 'nothing'})`);
}
// The Human Body: 2 set, 2 read → nothing, even though its curriculum week has more lessons.
if (ids.some((id) => body.includes(id))) fails.push('The Human Body lists lessons although she did both its blocks this week');
// No course she never had a block for this week.
if (res.lessons.some((l) => !sessions[l.course])) fails.push('a lesson is listed for a course no block set this week');
if (res.lessons.some((l) => !l.course)) fails.push('a listed lesson has no course, so its row cannot open it');

// Midweek, today's block is not yet missed: Wednesday counts Mon + Tue only.
const wed = cu.scheduledSessionsThisWeek(S.DEFAULT_SCHEDULE, reads, WEDNESDAY);
if (wed.herbalism !== 2) fails.push(`on Wednesday only Monday and Tuesday count (Herbalism got ${wed.herbalism})`);

// mondayOf is local Monday midnight, for every day of the week.
for (const iso of ['2026-11-30T09:00:00', '2026-12-03T23:30:00', '2026-12-06T12:00:00']) {
  const m = cu.mondayOf(new Date(iso));
  if (m.getDay() !== 1 || m.getDate() !== 30 || m.getHours() !== 0) fails.push(`mondayOf(${iso}) is not Mon Nov 30, midnight`);
}

// Wiring: the store passes the timetable, the screen opens the lesson itself.
const store = readFileSync(join(root, 'store/useAppStore.js'), 'utf8');
if (!store.includes('sessionsByCourse: scheduledSessionsThisWeek(')) fails.push('the store no longer hands Catch-Up what the timetable set');
const view = readFileSync(join(root, 'components/Schedule/CatchUpView.jsx'), 'utf8');
if (!view.includes("onNavigate?.('lessons', l.course, firstDueByCourse[l.course])")) fails.push('a Catch-Up lesson row no longer opens that lesson');

if (fails.length) {
  console.log('FAIL\n- ' + fails.join('\n- '));
  process.exit(1);
}
console.log(
  'PASS: Friday lists only lessons a timetable block set this week and she has not read — the next unread ones, ' +
  'in course order; lessons done this week count; a course with every block done lists nothing; today is not ' +
  'counted as missed; a row opens its course’s first owed lesson, so order is kept.\nNOT TESTED HERE: how the screen looks.'
);
