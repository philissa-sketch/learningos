// Nov 1: no break after Maths, no Journal & Quiet Reading block, no gaps, and the
// promised minutes match.
// Nov 30: Science/Social/Body are Tue/Thu-only at 25 min; the Skills Block runs
// every day (30 min Mon/Wed, 15 min Tue/Thu); Garden & Herbalism Projects and
// Free Reading are Mon/Wed-only at 30 min each — checked on BOTH day shapes,
// not once on a day-blind list.
// Dec 4: the Skills Block is 80 min Mon/Wed (three parts) and 15 Tue/Thu;
// Garden & Herbalism Projects and Free Reading are gone; a 10-minute Stretch &
// Reset closes the Mon/Wed gap; Friday carries a Skills Check-In and Catch-Up.
// Every weekday is held to PROMISED_MINUTES_BY_DAY (335 / 345 / 135).
// Dec 20 2026 (owner, declutter audit): Skills Block back to 30 min Mon/Wed;
// the Mon/Wed Stretch & Reset goes; Journal (15 min) returns Mon/Wed/Fri;
// Spelling & Vocabulary returns to Friday; Friday promise 150, Mon/Wed 300.
// Run: node checks/check-timetable-trimmed.mjs        (self-test: --self-test)
import { readFileSync, cpSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';
const here = dirname(fileURLToPath(import.meta.url));
const arg = process.argv.find((a) => a.startsWith('--root='));
const root = arg ? arg.slice(7) : join(here, '..');

// A known Monday-Thursday run — only the weekday matters to anything this
// file reads, never the specific date.
const MONDAY = new Date('2026-11-30T00:00:00');
const TUESDAY = new Date('2026-12-01T00:00:00');
const WEDNESDAY = new Date('2026-12-02T00:00:00');
const THURSDAY = new Date('2026-12-03T00:00:00');
const FRIDAY = new Date('2026-12-04T00:00:00');

if (process.argv.includes('--self-test')) {
  const bugs = {
    'break after Maths put back': (s) => s.replace("id: 'blk-reading',", "id: 'blk-break1', label: 'Snack & Move', start: '10:15', minutes: 20, kind: 'break' },\n  { id: 'blk-reading',"),
    'journal block lost': (s) => s.replace("id: 'blk-journal',", "id: 'blk-journalX',"),
    'journal block leaking onto Tuesday': (s) => s.replace("    days: [1, 3, 5],\n    kind: 'signature',", "    days: [1, 2, 3, 5],\n    kind: 'signature',"),
    'Spelling & Vocabulary off Friday again': (s) => s.replace("days: [1, 2, 3, 4, 5],", "days: [1, 2, 3, 4],"),
    'gap after Maths': (s) => s.replace("start: '10:15',\n    minutes: 60", "start: '10:35',\n    minutes: 60"),
    'promised minutes stale': (s) => s.replace('PROMISED_MINUTES_BY_DAY = { 1: 300, 2: 345,', 'PROMISED_MINUTES_BY_DAY = { 1: 300, 2: 315,'),
    'Science Lab back to daily (days lost)': (s) => s.replace("    start: '14:05',\n    minutes: 25,\n    days: [2, 4],\n    kind: 'core',\n    // v3.5", "    start: '14:05',\n    minutes: 25,\n    kind: 'core',\n    // v3.5"),
    'Social Studies back to 30 minutes': (s) => s.replace("    start: '14:30',\n    minutes: 25,\n    days: [2, 4],", "    start: '14:30',\n    minutes: 30,\n    days: [2, 4],"),
    'Human Body lost its days restriction': (s) => s.replace("    start: '14:55',\n    minutes: 25,\n    days: [2, 4],", "    start: '14:55',\n    minutes: 25,"),
    'Skills Block minutesByDay stale on Thursday': (s) => s.replace('minutesByDay: { 1: 30, 2: 15, 3: 30, 4: 15 }', 'minutesByDay: { 1: 30, 2: 15, 3: 30, 4: 30 }'),
    'Skills Block back to 80 on Monday/Wednesday': (s) => s.replace('minutesByDay: { 1: 30, 2: 15, 3: 30, 4: 15 }', 'minutesByDay: { 1: 80, 2: 15, 3: 80, 4: 15 }'),
    'Garden & Herbalism Projects put back on Monday/Wednesday': (s) => s.replace("    id: 'blk-doing',", "    id: 'blk-garden', label: 'Garden & Herbalism Projects', start: '15:10', minutes: 30, days: [1, 3], kind: 'doing' },\n  {\n    id: 'blk-doing',"),
    'Friday Skills Check-In lost': (s) => s.replace("id: 'blk-skills-checkin',", "id: 'blk-skills-checkinX',"),
    'Catch-Up block no longer Friday-only': (s) => s.replace("    minutes: 100,\n    days: [5],", "    minutes: 100,\n    days: [4, 5],")
  };
  const rotBug = (s) => s.replace('    2: \'social\',\n    4: \'social\'', '    1: \'social\',\n    2: \'social\',\n    3: \'social\',\n    4: \'social\'');
  rotBug.file = 'lib/rotatingBlock.js';
  bugs['Social Studies back on Monday/Wednesday via the rotation map'] = rotBug;
  const noBody = (s) => s.replace("id: 'blk-body',", "id: 'blk-bodyX',");
  noBody.file = 'config/schedule.js';
  bugs['Human Body block lost'] = noBody;
  const noSkills = (s) => s.replace("id: 'blk-skills',", "id: 'blk-skillsX',");
  noSkills.file = 'config/schedule.js';
  bugs['Skills Block lost'] = noSkills;
  let ok = true;
  for (const [name, f] of Object.entries(bugs)) {
    const d = mkdtempSync(join(tmpdir(), 'tt-')); cpSync(join(here, '..'), d, { recursive: true });
    const p = join(d, f.file || 'config/schedule.js'); const a = readFileSync(p, 'utf8'); const b = f(a);
    if (a === b) { console.log('CANNOT apply:', name); ok = false; continue; }
    writeFileSync(p, b);
    const r = spawnSync('node', [join(d, 'checks/check-timetable-trimmed.mjs'), '--root=' + d], { encoding: 'utf8' });
    console.log((r.status !== 0 ? 'caught   ' : 'MISSED   ') + name); if (r.status === 0) ok = false;
  }
  process.exit(ok ? 0 : 1);
}

const m = await import(pathToFileURL(join(root, 'config/schedule.js')).href + '?t=' + Date.now());
const rot = await import(pathToFileURL(join(root, 'lib/rotatingBlock.js')).href + '?t=' + Date.now());
const fails = [];

function checkDay(dayName, date) {
  const blocks = m.orderedBlocksForDay(m.DEFAULT_SCHEDULE, date);
  if (blocks.some((b) => b.id === 'blk-break1')) fails.push(`${dayName}: the break after Maths is back`);
  const wantsJournal = [1, 3, 5].includes(date.getDay());
  const hasJournal = blocks.some((b) => b.id === 'blk-journal');
  if (wantsJournal && !hasJournal) fails.push(`${dayName}: the Journal block is missing (Mon/Wed/Fri since Dec 20 2026)`);
  if (!wantsJournal && hasJournal) fails.push(`${dayName}: the Journal block is showing (it is Mon/Wed/Fri only)`);
  for (let i = 1; i < blocks.length; i++) {
    const prevEnd = blocks[i - 1].endMin;
    const st = blocks[i].startMin;
    if (st !== prevEnd) fails.push(`${dayName}: ${blocks[i - 1].id} ends ${prevEnd} but ${blocks[i].id} starts ${st}`);
  }
  const total = m.instructionalMinutesForDay(m.DEFAULT_SCHEDULE, date);
  const promised = m.PROMISED_MINUTES_BY_DAY?.[date.getDay() === 0 ? 7 : date.getDay()];
  if (total !== promised) fails.push(`${dayName}: day teaches ${total} min, promise says ${promised}`);
  return blocks;
}

const monBlocks = checkDay('Monday', MONDAY);
const tueBlocks = checkDay('Tuesday', TUESDAY);
checkDay('Wednesday', WEDNESDAY);
checkDay('Thursday', THURSDAY);
const friBlocks = checkDay('Friday', FRIDAY);
if (m.PROMISED_INSTRUCTIONAL_MINUTES !== m.PROMISED_MINUTES_BY_DAY?.[2]) {
  fails.push('PROMISED_INSTRUCTIONAL_MINUTES no longer matches the Tuesday/Thursday promise');
}

// Friday: testing and catch-up, nothing else — the Skills Check-In then
// Catch-Up, and no block that teaches new material.
const friIds = friBlocks.map((b) => b.id);
if (JSON.stringify(friIds) !== JSON.stringify(['blk-skills-checkin', 'blk-catchup', 'blk-words', 'blk-journal'])) {
  fails.push(`Friday should be Skills Check-In, Friday Finish, Spelling & Vocabulary, Journal (got ${friIds.join(', ') || 'nothing'})`);
}
for (const d of [MONDAY, TUESDAY, WEDNESDAY, THURSDAY]) {
  const ids = m.orderedBlocksForDay(m.DEFAULT_SCHEDULE, d).map((b) => b.id);
  if (ids.includes('blk-skills-checkin') || ids.includes('blk-catchup')) fails.push('a Friday block is showing Monday-Thursday');
}

// Mon/Wed: the 80-minute Skills Block is followed by a 10-minute Stretch &
// Reset (a break — not instruction), then Singing & Movement.
// Dec 20 2026: that Stretch & Reset is gone with the 80-minute sitting.
if (m.DEFAULT_SCHEDULE.some((b) => b.id === 'blk-break3')) fails.push('the Mon/Wed Stretch & Reset after the old 80-minute Skills Block is back');

// Science/Social/Body: Tue/Thu only, 25 minutes, ABSENT Monday/Wednesday.
for (const id of ['blk-science', 'blk-social', 'blk-body']) {
  if (monBlocks.some((b) => b.id === id)) fails.push(`${id} is showing on Monday/Wednesday — it moved to Tuesday/Thursday-only`);
  const b = tueBlocks.find((x) => x.id === id);
  if (!b) fails.push(`${id} is missing from Tuesday/Thursday`);
  else if (b.minutes !== 25) fails.push(`${id} is not a 25-minute block on Tuesday/Thursday (got ${b.minutes})`);
}
const bodyRaw = m.DEFAULT_SCHEDULE.find((b) => b.id === 'blk-body');
if (!bodyRaw || bodyRaw.subject !== 'body') fails.push('The Human Body is not its own block with subject "body"');

// Skills Block: Mon-Thu, 80 min Mon/Wed, 15 min Tue/Thu, not counted toward
// grades (subject 'skills', which lib/skillsGrade.js must exclude from the
// gradebook — see check-skills-block.mjs for that half of the rule). Checked
// on each of the four weekdays individually, not just one representative per
// pair — minutesByDay is keyed per weekday, and a stale single day (Thursday
// only, say) would hide behind a Tuesday-only check.
const EXPECTED_SKILLS_MINUTES = { 1: 30, 2: 15, 3: 30, 4: 15 };
const WEEKDAY_NAMES = { 1: 'Monday', 2: 'Tuesday', 3: 'Wednesday', 4: 'Thursday' };
for (const [dow, date] of [[1, MONDAY], [2, TUESDAY], [3, WEDNESDAY], [4, THURSDAY]]) {
  const blocks = m.orderedBlocksForDay(m.DEFAULT_SCHEDULE, date);
  const skills = blocks.find((b) => b.id === 'blk-skills');
  if (!skills) fails.push(`Skills Block is missing on ${WEEKDAY_NAMES[dow]}`);
  else if (skills.minutes !== EXPECTED_SKILLS_MINUTES[dow]) {
    fails.push(`Skills Block should be ${EXPECTED_SKILLS_MINUTES[dow]} minutes on ${WEEKDAY_NAMES[dow]} (got ${skills.minutes})`);
  }
}

// Garden & Herbalism Projects / Free Reading: removed Dec 4 2026 to make room
// for the 80-minute Skills Block. Gone from every day, not just hidden.
for (const id of ['blk-garden', 'blk-freeread']) {
  if (m.DEFAULT_SCHEDULE.some((b) => b.id === id)) fails.push(`${id} is back in the schedule — it was removed Dec 4 2026`);
}

// The rotation map backing blk-social: Tue(2)/Thu(4) only, no Mon(1)/Wed(3)/Fri(5).
for (const d of [2, 4]) if (rot.BLOCK_ROTATION['blk-social']?.[d] !== 'social') fails.push('Social Studies is not taught on weekday ' + d);
for (const d of [1, 3, 5]) if (rot.BLOCK_ROTATION['blk-social']?.[d]) fails.push('Social Studies is scheduled on weekday ' + d + ' — it should be Tuesday/Thursday only');

if (fails.length) { console.log('FAIL\n- ' + fails.join('\n- ')); process.exit(1); }
console.log(
  'PASS: 2 breaks removed, Science/Social/Body Tue-Thu at 25 min, Skills Block Mon-Thu ' +
  '(30 Mon/Wed, 15 Tue/Thu), Garden & Free Reading gone, Journal Mon/Wed/Fri, ' +
  'Friday = Skills Check-In + Friday Finish + Spelling & Vocabulary + Journal, no gaps, instructional minutes ' +
  'Mon/Wed ' + m.PROMISED_MINUTES_BY_DAY[1] + ', Tue/Thu ' + m.PROMISED_MINUTES_BY_DAY[2] +
  ', Fri ' + m.PROMISED_MINUTES_BY_DAY[5] + '.\n' +
  'NOT TESTED HERE: how Today looks, or her bell on the Chromebook.'
);
