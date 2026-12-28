// ---------------------------------------------------------------------------
// A JOURNAL NOTE REACHES THE LEARNER. (Dec 28, 2026.)
// Run: node scripts/verify-writing-notes.mjs
//
// The import carried a journal grade's letter and date and dropped the note,
// the four scores and the percentage, and no learner screen showed them. This
// runs the real import against a real (in-memory) database and holds:
//   1. a new grade arrives with its note, scores and percentage
//   2. a note an older import dropped is filled in, once
//   3. an older file never overwrites a newer grading
//   4. the grown-up's private review is never added to the learner's row
//   5. the journal screen shows the note and never reads `review`
// ---------------------------------------------------------------------------
import 'fake-indexeddb/auto';
import './lib/academy-under-test.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const moduleUrl = (rel) => pathToFileURL(path.join(REPO, rel)).href;
const code = (rel) => fs.readFileSync(path.join(REPO, rel), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

const fails = [];
const ok = (c, m) => { console.log((c ? 'PASS  ' : 'FAIL  ') + m); if (!c) fails.push(m); };

const { useAppStore } = await import(moduleUrl('src/store/useAppStore.js'));
const database = await import(moduleUrl('src/db/db.js'));

database.openAcademy('notes-check', 'NotesCheck_test');

const T1 = '2026-10-01T12:00:00.000Z';
const T2 = '2026-10-09T12:00:00.000Z';
const scores = { structure: 3, clarity: 4, detail: 3, mechanics: 2 };
const row = (n, extra) => ({
  promptId: `check-${n}`, text: `entry ${n}`, wordCount: 2,
  completedAt: `2026-09-0${n}T12:00:00.000Z`, grade: null, gradedAt: null, ...extra
});

const here = [
  row(1),
  row(2, { grade: 'B+', gradedAt: T1, gradePercent: 88 }),
  row(3, { grade: 'A', gradedAt: T2, gradePercent: 95, gradeNote: 'newer', rubric: scores }),
  row(4, { grade: 'C', gradedAt: T1, gradePercent: 75, gradeNote: 'old note', rubric: scores })
];
const file = {
  exportVersion: 3,
  writingEntries: [
    row(1, { grade: 'B', gradedAt: T1, gradePercent: 85, gradeNote: 'A note to read.', rubric: scores, review: { comment: 'private' } }),
    row(2, { grade: 'B+', gradedAt: T1, gradePercent: 87, gradeNote: 'Dropped before.', rubric: scores }),
    row(3, { grade: 'D', gradedAt: T1, gradePercent: 65, gradeNote: 'older' }),
    row(4, { grade: 'A', gradedAt: T2 })
  ]
};

const ids = await database.db.writingEntries.bulkAdd(here, { allKeys: true });
useAppStore.setState({ writingEntries: here.map((r, i) => ({ ...r, id: ids[i] })) });
await useAppStore.getState().importProgressData(structuredClone(file));

const load = async () => Object.fromEntries((await database.db.writingEntries.toArray()).map((r) => [r.promptId, r]));
const saved = await load();
const one = saved['check-1'];
ok(one.grade === 'B' && one.gradeNote === 'A note to read.' && one.gradePercent === 85 && one.rubric?.clarity === 4,
  'a new grade arrives with its note, scores and percentage');
ok(!('review' in one), "the grown-up's private review is not added to the learner's row");
const two = saved['check-2'];
ok(two.gradeNote === 'Dropped before.' && two.rubric?.detail === 3 && two.gradePercent === 87 && two.grade === 'B+',
  'a note an older import dropped is filled in');
ok(saved['check-3'].grade === 'A' && saved['check-3'].gradeNote === 'newer', 'an older file never overwrites a newer grading');
const four = saved['check-4'];
ok(four.grade === 'A' && four.gradeNote === null && four.rubric === null && Number.isFinite(four.gradePercent),
  'a newer letter does not keep the old note and scores under it');
const shown = useAppStore.getState().writingEntries.find((e) => e.promptId === 'check-1');
ok(shown?.gradeNote === 'A note to read.', 'the note is on screen without a reload');

const again = await useAppStore.getState().importProgressData(structuredClone(file));
ok(again.gradesReceived === 0 && Object.keys(await load()).length === 4, 'loading the same file twice changes nothing');

const card = code('src/components/Writing/WritingFeedbackCard.jsx');
ok(/\{e\.gradeNote\}/.test(card) && /<WritingFeedbackCard\b/.test(code('src/components/Writing/WritingJournal.jsx')),
  'the journal screen shows the note');
ok(!/\breview\b/.test(card), 'the journal screen never reads the private review');

console.log(fails.length ? `\n${fails.length} CHECK(S) FAILED` : '\nALL CHECKS PASSED');
process.exit(fails.length ? 1 : 0);
