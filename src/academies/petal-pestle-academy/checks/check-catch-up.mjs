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
// Dec 4 2026, later: "There is 10 lessons in Lessons to Finish. Those
// couldn't all be from just this week, correct??" — they were ten lessons read
// Aug–Oct whose practice had not passed. Those now have their own list
// (lessonsToRedo): every one, oldest first, with the day she read it. They use
// up their course's slots this week (the lock opened them first), and a row
// opens the first owed lesson in COURSE order, redo before new.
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
      f: (s) => s.replace('let owed = sessions - doneThisWeek - redoInCourse;', 'let owed = 99;')
    },
    {
      name: "lessons she read this week no longer count against what was set",
      file: 'lib/catchUp.js',
      f: (s) => s.replace('let owed = sessions - doneThisWeek - redoInCourse;', 'let owed = sessions - redoInCourse;')
    },
    {
      name: "today's block counted as already missed",
      file: 'lib/catchUp.js',
      f: (s) => s.replace('if (day >= todayMidnight) break;', 'if (day > todayMidnight) break;')
    },
    {
      name: 'old unpassed lessons fill this week’s list again',
      file: 'lib/catchUp.js',
      f: (s) => s.replace('  const read = new Set(lessonReadRows.map((r) => r.lessonId));', '  const read = new Set(lessonReadRows.filter((r) => lessonCounts(r)).map((r) => r.lessonId));')
    },
    {
      name: 'redos counted twice against this week',
      file: 'lib/catchUp.js',
      f: (s) => s.replace('let owed = sessions - doneThisWeek - redoInCourse;', 'let owed = sessions - doneThisWeek;')
    },
    {
      name: 'passed lessons listed as redos',
      file: 'lib/catchUp.js',
      f: (s) => s.replace('weekOf.has(r.lessonId) && !lessonCounts(r))', 'weekOf.has(r.lessonId))')
    },
    {
      name: 'redos not oldest first',
      file: 'lib/catchUp.js',
      f: (s) => s.replace(".sort((a, b) => String(a.readAt || '').localeCompare(String(b.readAt || '')));", ';')
    },
    {
      name: 'a row opens a new lesson before the redo',
      file: 'lib/catchUp.js',
      f: (s) => s.replace('const owed = new Set([...redo, ...lessons].map((l) => l.lessonId));', 'const owed = new Set(lessons.map((l) => l.lessonId));')
    },
    {
      name: 'Friday has no redo list',
      file: 'components/Schedule/CatchUpView.jsx',
      f: (s) => s.replace('{(work.redo || []).length > 0 && (', '{false && (')
    },
    {
      name: 'Friday lists every redo again',
      file: 'components/Schedule/CatchUpView.jsx',
      f: (s) => s.replace('{work.redoNext.shown.map((l) => (', '{work.redo.map((l) => (')
    },
    {
      name: 'Friday lists every test again',
      file: 'components/Schedule/CatchUpView.jsx',
      f: (s) => s.replace('{work.testsNext.shown.map((t) => (', '{work.tests.map((t) => (')
    },
    {
      name: 'the shown redo is not the one the lock opens',
      file: 'lib/catchUp.js',
      f: (s) => s.replace('const firstRedo = firstOwedByCourse(redo, []);', 'const firstRedo = {}; for (const l of redo) firstRedo[l.course] ||= l.lessonId;')
    },
    {
      name: 'the rest are hidden, not counted',
      file: 'components/Schedule/CatchUpView.jsx',
      f: (s) => s.replace('<MoreAfter n={work.redoNext.more} what="lesson" />', '')
    },
    {
      name: 'a Catch-Up row opens the course index, not the lesson',
      file: 'components/Schedule/CatchUpView.jsx',
      f: (s) => s.split("onNavigate?.('lessons', l.course, firstDueByCourse[l.course])").join("onNavigate?.('lessons')")
    },
    {
      name: 'the store stops passing the timetable to Catch-Up',
      file: 'store/useAppStore.js',
      f: (s) => s.replace('sessionsByCourse: scheduledSessionsThisWeek(', 'sessionsByCourseX: scheduledSessionsThisWeek(')
    },
    {
      name: 'the Catch-Up card is Friday-only again',
      file: 'lib/catchUp.js',
      f: (s) => s.replace('  if (hasCatchUpBlock) return null;\n', '  if (hasCatchUpBlock || isoDay !== 5) return null;\n')
    },
    {
      name: 'the weekend has no Catch-Up card',
      file: 'lib/catchUp.js',
      f: (s) => s.replace('  if (isoDay === 6 || isoDay === 7) {', '  if (isoDay === 6 || isoDay === 7) return null;\n  if (false) {')
    },
    {
      name: 'Friday shows the card beside its own Catch-Up block',
      file: 'lib/catchUp.js',
      f: (s) => s.replace('  if (hasCatchUpBlock) return null;\n', '')
    },
    {
      name: 'Today never shows the card',
      file: 'components/Schedule/TodayView.jsx',
      f: (s) => s.replace('{catchUp && (', '{false && (')
    },
    {
      name: 'Today does not tell the card about the Catch-Up block',
      file: 'components/Schedule/TodayView.jsx',
      f: (s) => s.replace("ordered.some((b) => b.subject === 'catchup')", 'false')
    },
    {
      name: 'the weekend says a grown-up must add blocks',
      file: 'components/Schedule/TodayView.jsx',
      f: (s) => s.replace('{ordered.length === 0 && isoWeekdayOf(new Date()) <= 4 && !specialDayBlocks(new Date()) && (', '{ordered.length === 0 && isoWeekdayOf(new Date()) !== 5 && !specialDayBlocks(new Date()) && (')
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

// ---- lessons to redo ----
// Human Body: an October lesson (body[3]) and an older one (body[1]) whose
// practice did not pass. They are listed as redos, oldest first, never as this
// week's; and they use up the Human Body's two slots this week.
const failed = (id, iso) => ({ lessonId: id, firstReadAt: at(iso), practice: { passed: false, extraServed: 2, extraCorrect: 0 } });
const rowsR = [
  ...rows.filter((r) => r.lessonId !== body[1] && r.lessonId !== body[3] && r.lessonId !== hb[5]),
  failed(body[3], '2026-10-02T15:00:00'),
  failed(body[1], '2026-09-24T15:00:00'),
  // Herbalism: 4 blocks, 2 lessons done this week, and one old redo — so one
  // slot is left for a new lesson.
  failed(hb[5], '2026-10-05T15:00:00')
];
const readsR = rowsR.map((r) => r.lessonId);
const sessR = cu.scheduledSessionsThisWeek(S.DEFAULT_SCHEDULE, readsR, FRIDAY);
const resR = cu.catchUpList({ lessonsRead: readsR, lessonReadRows: rowsR, sessionsByCourse: sessR, today: FRIDAY });
const redoIds = (resR.redo || []).map((l) => l.lessonId);
const hbNew = resR.lessons.filter((l) => l.course === 'herbalism').map((l) => l.lessonId);
if (JSON.stringify(hbNew) !== JSON.stringify([hb[22]])) fails.push(`Herbalism should list one new lesson (${hb[22]}) — 4 set, 2 done, 1 slot taken by a redo — got ${hbNew.join(', ') || 'nothing'}`);
if (JSON.stringify(redoIds) !== JSON.stringify([body[1], body[3], hb[5]])) fails.push(`redos should be ${body[1]}, ${body[3]}, ${hb[5]} (oldest first), got ${redoIds.join(', ') || 'nothing'}`);
if (resR.lessons.some((l) => redoIds.includes(l.lessonId))) fails.push('a lesson to redo is also listed as this week’s');
if (resR.lessons.some((l) => l.course === 'humanbody')) fails.push('The Human Body lists new lessons although its redos took this week’s slots');
if ((resR.redo || []).some((l) => !l.readAt)) fails.push('a redo row does not say when she read it');
if (resR.firstOwed?.humanbody !== body[1]) fails.push(`a Human Body row should open ${body[1]} (first owed in course order), got ${resR.firstOwed?.humanbody}`);
if (resR.total !== resR.lessons.length + resR.redo.length + resR.tests.length + resR.projects.length) fails.push('redos are not counted in what is open');
// ---- next per course (Gigi, Dec 4 2026: "Show next per course") ----
// Human Body has two redos; only the first in COURSE order is shown — body[1]
// (read Sep 24) — and the other is counted. Herbalism's one redo is shown.
const shownIds = (resR.redoNext?.shown || []).map((l) => l.lessonId).sort();
if (JSON.stringify(shownIds) !== JSON.stringify([body[1], hb[5]].sort())) fails.push(`the next redo per course should be ${body[1]} and ${hb[5]}, got ${shownIds.join(', ')}`);
if (resR.redoNext?.more !== 1) fails.push(`one more redo should be counted after these (got ${resR.redoNext?.more})`);
// Course order, not read order: read the later lesson FIRST and it is still
// the earlier one in the course that is shown.
const swapped = rowsR.map((r) => (r.lessonId === body[3] ? { ...r, firstReadAt: at('2026-09-01T15:00:00') } : r));
const resS = cu.catchUpList({ lessonsRead: readsR, lessonReadRows: swapped, sessionsByCourse: sessR, today: FRIDAY });
if (!resS.redoNext.shown.some((l) => l.lessonId === body[1])) fails.push('the redo shown is the oldest read, not the first in course order (the lock opens the first in course order)');
const many = cu.nextPerCourse([{ course: 'a', id: 1 }, { course: 'a', id: 2 }, { course: 'b', id: 3 }, { course: 'a', id: 4 }]);
if (JSON.stringify(many.shown.map((x) => x.id)) !== '[1,3]' || many.more !== 2) fails.push('nextPerCourse does not keep the first per course and count the rest');
if (!(resR.tests || []).every((t) => t.course)) fails.push('a test row has no course, so it cannot open its course');

if (cu.lessonsToRedo(rows).length) fails.push('lessons with practice passed (or read before the gate) are listed as redos');

// Wiring: the store passes the timetable, the screen opens the lesson itself.
const store = readFileSync(join(root, 'store/useAppStore.js'), 'utf8');
if (!store.includes('sessionsByCourse: scheduledSessionsThisWeek(')) fails.push('the store no longer hands Catch-Up what the timetable set');
const view = readFileSync(join(root, 'components/Schedule/CatchUpView.jsx'), 'utf8');
if (!view.includes("onNavigate?.('lessons', l.course, firstDueByCourse[l.course])")) fails.push('a Catch-Up lesson row no longer opens that lesson');
if (!view.includes('{(work.redo || []).length > 0 && (')) fails.push('Friday shows no list of lessons to redo');
if (!view.includes('{work.redoNext.shown.map((l) => (')) fails.push('Friday lists every redo, not the next per course');
if (!view.includes('{work.testsNext.shown.map((t) => (')) fails.push('Friday lists every test, not the next per course');
if (!view.includes('{work.projectsNext.shown.map((p) => {')) fails.push('Friday lists every project, not the next one');
for (const m of ['<MoreAfter n={work.redoNext.more} what="lesson" />', '<MoreAfter n={work.testsNext.more} what="test" />', '<MoreAfter n={work.projectsNext.more} what="project" />']) {
  if (!view.includes(m)) fails.push(`the rest are not counted: missing ${m}`);
}
if (!view.includes('const firstDueByCourse = work.firstOwed || {};')) fails.push('a row does not open the first owed lesson across both lists');

// Dec 5 2026 — "The catchup card should be open daily. It is the weekend and its not open."
for (let day = 1; day <= 7; day++) {
  const card = cu.catchUpCard(day, false);
  if (!card || !card.title) fails.push(`there is no Catch-Up card on Today on day ${day} (1 = Monday, 7 = Sunday)`);
}
if (cu.catchUpCard(5, true) !== null) fails.push('Friday shows a Catch-Up card beside its own Catch-Up block — two doors to one screen');
if (!cu.catchUpCard(6)?.big || !cu.catchUpCard(7)?.big) fails.push('the weekend card is the small one — with no school blocks it should be the main thing');
if (cu.catchUpCard(2)?.big) fails.push('a school day gets the big card, crowding her timetable');
if (/grown-up|blocks/i.test(cu.catchUpCard(6)?.text || '')) fails.push('the weekend card talks about blocks or a grown-up, as if something were broken');
const today = readFileSync(join(root, 'components/Schedule/TodayView.jsx'), 'utf8');
if (!today.includes("const catchUp = catchUpCard(isoWeekdayOf(new Date()), ordered.some((b) => b.subject === 'catchup'));")) fails.push('Today does not work out the Catch-Up card from the day and its blocks');
if (!today.includes('{catchUp && (') || !today.includes("onClick={() => onNavigate?.('friday')}")) fails.push('Today does not show the Catch-Up card, or it does not open Catch-Up');
if (!today.includes('{ordered.length === 0 && isoWeekdayOf(new Date()) <= 4 && (') && !today.includes('{ordered.length === 0 && isoWeekdayOf(new Date()) <= 4 && !specialDayBlocks(new Date()) && (')) fails.push('the "a grown-up can add blocks" note shows on the weekend, when no blocks is normal');

if (fails.length) {
  console.log('FAIL\n- ' + fails.join('\n- '));
  process.exit(1);
}
console.log(
  'PASS: Friday lists only lessons a timetable block set this week and she has not read — the next unread ones, ' +
  'in course order; lessons done this week count; a course with every block done lists nothing; today is not ' +
  'counted as missed; lessons read but not passed are their own list, every one, oldest first, with the day she read ' +
  'it, and they use up their course’s slots; a row opens its course’s first owed lesson, redo before new; Today offers the ' +
  'Catch-Up card every day, Monday to Sunday (not twice on a Friday that has its own Catch-Up block).\nNOT TESTED HERE: how the screen looks.'
);
