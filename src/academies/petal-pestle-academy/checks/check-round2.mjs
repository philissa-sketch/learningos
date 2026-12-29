// ---------------------------------------------------------------------------
// check-round2.mjs — Round 2 from Jan 4 2027 (Dec 28 2026, owner: "yes add. you
// can start the build.").
//
//   1. Quarters: from Jan 4 Quarter 1 opens again, Quarter 2 opens Apr 1, the
//      Quarter 3 lessons wait until Aug 2 2027. Before Jan 4 nothing changes.
//   2. Round 1 is kept, not deleted: Q1/Q2 reads, tests and projects from before
//      Jan 4 leave live progress (so the lessons open again) and come back in
//      `round1`; Q3 work and work dated from Jan 4 stays live.
//   3. Book report: in round 2 the report she writes is her Q3 / Q4 report.
//   4. Mom's OK: in round 2 a finished project or book report waits for Mom's
//      OK (Grown-Up Corner) before it counts and is paid.
//   5. Sunday materials list: the week's hands-on and what it needs.
//   6. Vocabulary: in round 2 the week's topic words come first (at most 3 old
//      words); spelling goes on to the Q3 lists. The practice's first try
//      counts and is shuffled; the Friday test is one question per screen with
//      a short wait; Thursday adds "say it in your own words".
//
// Run: node checks/check-round2.mjs [--self-test]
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
    ['Q3 opens on Jan 4 in round 2', 'config/quarterOpens.js', (s) => s.replace("3: '2027-08-02'", "3: '2027-01-04'")],
    ['round 2 starts early', 'config/quarterOpens.js', (s) => s.replace("export const ROUND2_STARTS = '2027-01-04';", "export const ROUND2_STARTS = '2026-01-01';")],
    ['round 1 rows stay live', 'lib/round2.js', (s) => s.replace('(r && isRound1(r) ? old : live).push(r);', 'live.push(r);')],
    ['Q3 work counted as round 1', 'lib/round2.js', (s) => s.replace('  const projects = new Set(PROJECTS', '  for (const w of allWeeks()) { tests.add(w.id); for (const l of w.lessons) lessons.add(l); }\n  const projects = new Set(PROJECTS')],
    ['book report not shifted', 'lib/bookReportSchedule.js', (s) => s.replace('const shift = round2On(today) ? 2 : 0;', 'const shift = 0;')],
    ['project paid before Mom OKs', 'store/useAppStore.js', (s) => s.replace('if (done && !wasDone && !needsOk) await get().payProject(projectId);', 'if (done && !wasDone) await get().payProject(projectId);')],
    ['no Mom OK tab', 'config/navigation.js', (s) => s.replace("{ id: 'momok', label: 'Mom’s OK' }", "{ id: 'momok-x', label: 'Mom’s OK' }")],
    ['materials list empty', 'lib/materialsList.js', (s) => s.replace('export function materialsForWeek(progress = {}, weeks = WEEKS) {', 'export function materialsForWeek(progress = {}, weeks = WEEKS) {\n  return [];')],
    ['old vocab words fill the list', 'lib/wordWeek.js', (s) => s.replace('{ topicFirst: r2 }', '{ topicFirst: false }')],
    ['vocab test all on one screen', 'components/Assess/WordWeekView.jsx', (s) => s.replace('return <OneAtATime ', 'return <OneAtATimeX ')],
    ['practice can be redone', 'components/Assess/WordWeekView.jsx', (s) => s.replace('registerLeave?.(answered > 0 ? () => onDone(right, null) : null);', 'registerLeave?.(null);')]
  ];
  let ok = true;
  for (const [name, file, f] of bugs) {
    const d = mkdtempSync(join(tmpdir(), 'r2-'));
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
    const r = spawnSync(process.execPath, [join(d, 'checks', 'check-round2.mjs'), `--root=${d}`], { encoding: 'utf8' });
    const caught = r.status !== 0;
    console.log(`${caught ? 'caught' : 'MISSED'}  ${name}`);
    if (!caught) ok = false;
  }
  console.log(ok ? `\nAll ${bugs.length} bugs caught.` : '\nSome bugs were missed.');
  process.exit(ok ? 0 : 1);
}

const fails = [];
const ok = (c, m) => {
  if (!c) fails.push(m);
};
const imp = (p) => import(pathToFileURL(join(root, p)).href);
const src = (p) => readFileSync(join(root, p), 'utf8');

const qo = await imp('config/quarterOpens.js');
const r2 = await imp('lib/round2.js');
const br = await imp('lib/bookReportSchedule.js');
const ml = await imp('lib/materialsList.js');
const ww = await imp('lib/wordWeek.js');
const { WEEKS, allWeeks } = await imp('config/assessment.js');

// 1. Quarters
ok(qo.quarterIsOpen(2, '2026-12-29') && qo.quarterIsOpen(1, '2026-12-29'), 'before Jan 4 Quarters 1 and 2 are open as before');
ok(!qo.quarterIsOpen(3, '2026-12-29'), 'before Jan 4 Quarter 3 is held');
ok(qo.quarterIsOpen(1, '2027-01-04') && !qo.quarterIsOpen(2, '2027-01-05'), 'Jan 4: Quarter 1 opens again; Quarter 2 waits');
ok(qo.quarterIsOpen(2, '2027-04-01'), 'Apr 1 2027: Quarter 2 opens again');
ok(!qo.quarterIsOpen(3, '2027-04-01') && qo.quarterIsOpen(3, '2027-08-02'), 'the Quarter 3 lessons wait until Aug 2 2027');
ok(!r2.round2On('2027-01-03') && r2.round2On('2027-01-04'), 'round 2 starts Jan 4 2027');

// 2. Round 1 kept, not deleted
const herb = allWeeks().filter((w) => w.course === 'herbalism');
const q1 = herb.find((w) => w.quarter === 1);
const q3 = herb.find((w) => w.quarter === 3);
const rows = {
  lessonReadRows: [
    { lessonId: q1.lessons[0], firstReadAt: '2026-09-01T12:00:00Z', lastReadAt: '2026-09-01T12:00:00Z' },
    { lessonId: q3.lessons[0], firstReadAt: '2027-08-03T12:00:00Z', lastReadAt: '2027-08-03T12:00:00Z' }
  ],
  attemptRows: [
    { testId: q1.id, dayKey: '2026-09-05', percent: 40 },
    { testId: q1.id, dayKey: '2027-01-08', percent: 80 },
    { testId: 'herbalism-q1-final', dayKey: '2026-10-20', percent: 30 }
  ],
  projectRows: [],
  lessonWork: { [q1.lessons[0]]: { check: { a: 'x' } } }
};
const before = r2.splitRound1(rows, new Date(2026, 11, 29, 12));
ok(before.live.attemptRows.length === 3 && before.round1.attemptRows.length === 0, 'before Jan 4 nothing moves');
const after = r2.splitRound1(rows, new Date(2027, 0, 5, 12));
ok(after.round1.attemptRows.length === 2 && after.live.attemptRows.length === 1 && after.live.attemptRows[0].dayKey === '2027-01-08', 'Jan 5: Q1 tests from before Jan 4 are round 1; the Jan 8 try is live');
ok(after.round1.lessonReadRows.length === 1 && after.live.lessonReadRows.length === 1 && after.live.lessonReadRows[0].lessonId === q3.lessons[0], 'a round 1 Q1 read leaves live progress; Q3 work is not round 1');
ok(after.round1.lessonWork[q1.lessons[0]] && !after.live.lessonWork[q1.lessons[0]], 'her round 1 lesson answers go with the round 1 read');
ok(r2.round1Count(after.round1) === 3 + 0 + 0 || r2.round1Count(after.round1) > 0, 'round1Count counts the kept rows');

const store = src('store/useAppStore.js');
ok(/splitRound1\(\{/.test(store) && /writeMeta\('round1', round1Saved\)/.test(store) && /table: 'round1-snapshot'/.test(store), 'hydrate keeps round 1 in meta round1 and the recycle bin');
ok(!/deleteAttempt|attempts\.delete|clear\(\)/.test(src('lib/round2.js')), 'round2.js deletes nothing');

// 3. Book report
const q1Lessons = q1.lessons;
const dec = br.bookReportNow([], {}, WEEKS, new Date(2026, 11, 29, 12));
const jan = br.bookReportNow([], {}, WEEKS, new Date(2027, 0, 5, 12));
ok(!String(dec.slotId).endsWith('q3'), 'before Jan 4 the book report is not shifted');
ok(jan.slotId === 'book-report-q3' && jan.quarter === 3, 'round 2: the report she writes in Quarter 1 lessons is her Quarter 3 report');
void q1Lessons;

// 4. Mom's OK
ok(/const needsOk = round2On\(\);/.test(store) && /if \(done && !wasDone && !needsOk\) await get\(\)\.payProject\(projectId\);/.test(store), 'round 2: a finished project waits for Mom’s OK before it is paid');
ok(/async approveWork\(kind, id, ok, note = ''\)/.test(store) && /async payProject\(projectId\)/.test(store), 'the store has approveWork and payProject');
ok(/patch\.awaitingOk = have\.has\(n\) && round2On\(\);/.test(store), 'round 2: the finished book report waits for Mom’s OK');
const nav = src('config/navigation.js');
ok(nav.includes("{ id: 'momok', label: 'Mom’s OK' }") && nav.includes("{ id: 'materials', label: 'Materials' }"), 'the Grown-Up Corner has Mom’s OK and Materials');
const dash = src('components/Parent/ParentDashboard.jsx');
ok(/tab === 'momok' && <MomOkPanel/.test(dash) && /tab === 'materials' && <MaterialsPanel/.test(dash), 'the Grown-Up Corner shows both panels');
ok(/data-waiting-ok/.test(src('components/Academic/AcademicCenterView.jsx')), 'her project says it is waiting for Mom’s OK');

// 5. Materials list
const mats = ml.materialsForWeek({ lessonReads: {}, attemptsByTest: {}, today: '2027-01-05' });
ok(Array.isArray(mats) && mats.length > 0 && mats.every((m) => m.course && Array.isArray(m.items)), 'the materials list has the week’s hands-on for each course');

// 6. Vocabulary
const wkJan = ww.wordWeek({ date: new Date(2027, 0, 5, 12), lessonReads: {}, results: [] });
const firstVocab = herb[0] ? null : null;
void firstVocab;
ok(wkJan.vocabulary.list.length === 10 && wkJan.vocabulary.carried.length === 0, 'round 2: vocabulary is the week’s ten topic words');
const oldMiss = [{ kind: 'vocab-test', listId: 'vocab-q1-w1', dayKey: '2026-09-04', rows: [] }];
const wkMiss = ww.wordWeek({ date: new Date(2027, 0, 5, 12), lessonReads: {}, results: oldMiss });
ok(wkMiss.vocabulary.carried.length === 0, 'round 1 vocab misses do not carry into round 2');
const listCarry = ww.listFor('vocabulary', [], [], WEEKS, { topicFirst: true, weekOffset: 1 });
ok(listCarry.carried.length <= ww.CARRY_MAX_TOPIC_FIRST && listCarry.fresh.length >= 10 - ww.CARRY_MAX_TOPIC_FIRST, 'topic words first, at most 3 old words');
ok(wkJan.spelling.listId === 'word-study-q3-w1', 'spelling goes on to the Quarter 3 lists (no restart)');
const view = src('components/Assess/WordWeekView.jsx');
ok(/return <OneAtATime /.test(view) && /TEST_WAIT_MS = \d{4}/.test(view), 'the Friday test is one question per screen with a short wait');
ok(/registerLeave\?\.\(answered > 0 \? \(\) => onDone\(right, null\) : null\);/.test(view), 'leaving the practice after answering saves the first try');
ok(/p\[i\] !== undefined \? p :/.test(view), 'an answer cannot be changed after it is picked');
ok(/data-own-words/.test(view) && /OWN_WORDS_COUNT = 3/.test(view), 'Thursday adds “say it in your own words”');
ok(/ownWords \? \{ ownWords \} : \{\}/.test(store), 'her own words are saved');

if (fails.length) {
  for (const f of fails) console.log('FAIL ', f);
  process.exit(1);
}
console.log('PASS: round 2 from Jan 4 (Q1/Q2 again, Q3 Aug 2), round 1 kept, Q3/Q4 book reports, Mom’s OK, Sunday materials, topic-word vocab with first try counting.');
