// ---------------------------------------------------------------------------
// AEROSPACE RUNS IN THE MORNING, AND HER OWN TIMES SURVIVE IT.
//
// Nov 30, 2026. Aerospace sat at 2:00pm and was not getting done — 0.50
// lessons a week against a daily block, with Technology (2:30) at 0.38 and
// Robotics (3:00) at zero, while Social Studies at 9:45 ran 1.25 and the
// midday writing blocks 2.38. The rate fell away with the clock, and his
// recorded active time was a median of 80 minutes against a day timetabled
// 8:30 to 3:45. So it trades hours with Science, which is Khan-taught and
// survives a late slot.
//
// Two things need guarding, and the second is the dangerous one:
//
//   1. the shipped default really does put it in the morning;
//   2. the migration that carries that to an EXISTING saved schedule fires
//      only when both blocks are still where they shipped. Every saved
//      schedule in this family is parent-owned config. A migration that
//      overwrites a time she chose is not an improvement, it is data loss.
//
// The fixtures are whole schedules on purpose. An early two-block fixture
// produced a 14:00-10:45 block — a negative duration — because an unrelated
// migration carves Typing out of block-5 and the stub had no Typing in it.
// The bug was in the fixture, but the real one is the same shape, and this
// file is where it would be caught.
// ---------------------------------------------------------------------------
import './lib/academy-under-test.mjs';

const { installAcademyContent } = await import('../src/content/academyContent.js');
installAcademyContent(await import('../src/academies/lamar/content.js'), 'lamar');
const { migrateSavedSchedule } = await import('../src/store/useAppStore.js');
const { defaultSchedule } = await import('../src/academies/lamar/data/schedule/defaultSchedule.js');

let passed = 0;
const failures = [];
const ok = (label, cond, detail = '') => {
  if (cond) { passed += 1; console.log('PASS  ' + label); }
  else { failures.push(label); console.log('FAIL  ' + label + (detail ? `\n      ${detail}` : '')); }
};

const OLD_MORNING = { startTime: '10:15', endTime: '10:45' };
const OLD_LATE = { startTime: '14:00', endTime: '14:30' };
const base = () => defaultSchedule.map((b) => ({ ...b }));
const set = (arr, id, t) => { const b = arr.find((x) => x.id === id); Object.assign(b, t); return arr; };
const at = (out, id) => { const b = out.find((x) => x.id === id); return `${b.startTime}-${b.endTime}`; };
const toMin = (t) => { const [h, m] = String(t).split(':').map(Number); return h * 60 + m; };

console.log('--- 1. the shipped default ---');
const shipped9 = defaultSchedule.find((b) => b.id === 'block-9');
const shipped5 = defaultSchedule.find((b) => b.id === 'block-5');
ok('block-9 still carries Aerospace — the id did not move, only the hour',
  /aerospace/i.test(shipped9.label), `label is "${shipped9.label}"`);
ok('block-5 still carries Science', /science/i.test(shipped5.label));
ok('Aerospace runs in the morning', shipped9.startTime === OLD_MORNING.startTime,
  `it is at ${shipped9.startTime}`);
ok('Science has taken the afternoon slot', shipped5.startTime === OLD_LATE.startTime);
ok('Aerospace comes before lunch', toMin(shipped9.startTime) < toMin(
  defaultSchedule.find((b) => /lunch/i.test(b.label)).startTime));

console.log('\n--- 2. no block is left inside out ---');
const migratedDefault = migrateSavedSchedule(base());
const negatives = migratedDefault.filter((b) => toMin(b.endTime) - toMin(b.startTime) <= 0);
ok('migrating the shipped default leaves no zero or negative block',
  negatives.length === 0, negatives.map((b) => `${b.id} ${b.startTime}-${b.endTime}`).join(', '));

console.log('\n--- 3. the migration reaches a saved schedule ---');
const hisOld = set(set(base(), 'block-5', OLD_MORNING), 'block-9', OLD_LATE);
const migrated = migrateSavedSchedule(hisOld);
ok('a schedule saved at the old shipped times gets the swap',
  at(migrated, 'block-9') === '10:15-10:45' && at(migrated, 'block-5') === '14:00-14:30',
  `got block-9 ${at(migrated, 'block-9')}, block-5 ${at(migrated, 'block-5')}`);

console.log('\n--- 4. her times are hers ---');
const sheMovedScience = migrateSavedSchedule(
  set(set(base(), 'block-5', { startTime: '11:00', endTime: '11:30' }), 'block-9', OLD_LATE));
ok('she moved Science herself, so nothing is swapped',
  at(sheMovedScience, 'block-5') === '11:00-11:30' && at(sheMovedScience, 'block-9') === '14:00-14:30',
  `got block-5 ${at(sheMovedScience, 'block-5')}, block-9 ${at(sheMovedScience, 'block-9')}`);

const sheMovedAero = migrateSavedSchedule(
  set(set(base(), 'block-5', OLD_MORNING), 'block-9', { startTime: '13:00', endTime: '13:30' }));
ok('she moved Aerospace herself, so nothing is swapped',
  at(sheMovedAero, 'block-9') === '13:00-13:30' && at(sheMovedAero, 'block-5') === '10:15-10:45',
  `got block-9 ${at(sheMovedAero, 'block-9')}, block-5 ${at(sheMovedAero, 'block-5')}`);

console.log('\n--- 5. it only happens once ---');
const twice = migrateSavedSchedule(migrateSavedSchedule(base()));
ok('migrating an already-migrated schedule does not swap it back',
  at(twice, 'block-9') === '10:15-10:45' && at(twice, 'block-5') === '14:00-14:30',
  `got block-9 ${at(twice, 'block-9')}, block-5 ${at(twice, 'block-5')}`);

console.log('\n--- 6. nothing else moved ---');
// DEC 20, 2026: the cleanup step that runs after the swap (the parent chose
// it) re-times the Morning Meeting and the end of the day and adds the
// Review block. Those blocks are its, and are checked in verify-cleanup-dec20.
const CLEANUP_IDS = ['block-1', 'block-9c', 'block-10', 'block-11', 'block-11b'];
const untouchedIds = defaultSchedule.filter((b) => !['block-5', 'block-9', ...CLEANUP_IDS].includes(b.id));
const drifted = untouchedIds.filter((b) => at(migrated, b.id) !== `${b.startTime}-${b.endTime}`);
ok('the swap moves exactly two blocks and no others',
  drifted.length === 0, drifted.map((b) => b.id).join(', '));
ok('no block was dropped, and the only one added is Review',
  migrated.length === defaultSchedule.length + 1 && migrated.some((b) => b.id === 'block-1r'));

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) { console.log('\n1 CHECK(S) FAILED'); process.exit(1); }
console.log('\nALL CHECKS PASSED');
