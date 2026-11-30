// ---------------------------------------------------------------------------
// NINE NIGHTS OF READING THAT REACHED NO BOOK.
// Run: ACADEMY=lamar node scripts/verify-reading-log-join.mjs
//
// The Nov 29-30 audit computed this from her current export: readingLog held
// nine rows, academicBooks held twenty real books, and matchReadingLogToBooks
// joined EXACTLY NONE of them. The library said "0 being read now" while six
// nights of Hatchet sat in the log.
//
// The cause was not the join, it was the normalizer. A reading-log row is
// written from the title of the thing he ticked, and the thing he ticks is a
// Reading Assignment:
//
//   log:     "A Long Walk to Water - weekly chapter pacing"   (spaced em dash)
//   library: "A Long Walk to Water"
//
// Trim-and-lowercase can never put those together. There were also TWO copies
// of the rule -- lib/academicPortfolio.js and a local `norm` inside
// useAppStore.logBookReading -- so the promotion to "being read now" failed for
// the same reason and had to be fixed in the same breath.
//
// ---- THIS GUARD RUNS THE REAL FUNCTION ----
//
// It imports normalizeBookTitle and matchReadingLogToBooks from the shipping
// module and executes them. It asserts what the join must DO, in both
// directions: the suffixed rows must land on their book, and the rows that
// genuinely have no book must stay in `unmatched` where the Library already
// shows them. A join that swallowed everything would pass a looser check and
// file his reading under the wrong book.
// ---------------------------------------------------------------------------
import { normalizeBookTitle, matchReadingLogToBooks } from '../src/lib/academicPortfolio.js';

let pass = 0;
const fails = [];
const ok = (cond, label) => (cond ? (pass += 1) : fails.push(label));

const EM = '—';
const EN = '–';

// ---- 1. the normalizer ---------------------------------------------------
ok(normalizeBookTitle('A Long Walk to Water') === 'a long walk to water',
  'a plain title normalizes to itself');
ok(normalizeBookTitle(`A Long Walk to Water ${EM} weekly chapter pacing`) === 'a long walk to water',
  'a pacing suffix is cut');
ok(normalizeBookTitle(`Chasing Space: Young Readers' Edition ${EM} Leland Melvin ${EM} weekly pacing`)
  === "chasing space: young readers' edition",
  'TWO suffixes cut at the FIRST separator, not the last');
ok(normalizeBookTitle(`Hatchet ${EN} Gary Paulsen`) === 'hatchet',
  'a spaced en dash is a separator too');
ok(normalizeBookTitle('  Ghost  ') === 'ghost', 'surrounding space is trimmed');
ok(normalizeBookTitle(null) === '' && normalizeBookTitle(undefined) === '',
  'a missing title is empty, never a crash');

// ---- 2. real titles must survive intact ---------------------------------
// Every one of these is a title actually in her library. A separator rule that
// ate part of one of them would be worse than the bug it replaced.
const REAL = [
  'Red-Tail Angels: The Story of the Tuskegee Airmen of World War II',
  'Reaching for the Moon: The Autobiography of NASA Mathematician Katherine Johnson',
  'Hidden Figures: Young Readers\' Edition',
  'Tristan Strong Punches a Hole in the Sky',
  'Just Write: Here\'s How!',
  'The Immortal Life of Henrietta Lacks: The Young Reader’s Edition',
  'Janice VanCleave\'s A+ Science Fair Projects',
  'Python for Kids, 2nd Edition: A Playful Introduction to Programming',
  'Great Minds of Science (Black Lives #1): A Nonfiction Graphic Novel',
  'African American Inventors (Black Stars)',
  'National Geographic Kids Guide to Genealogy'
];
for (const t of REAL) {
  ok(normalizeBookTitle(t) === t.trim().toLowerCase(),
    `a hyphen or colon inside a real title is NOT a separator: ${t.slice(0, 40)}`);
}

// ---- 3. the join, on the shape her export actually holds ----------------
const books = [
  { id: 1, subject: 'socialStudies', title: 'A Long Walk to Water', status: 'completed' },
  { id: 2, subject: 'reading', title: 'Ghost', status: 'not-started' },
  { id: 3, subject: 'aerospace', title: "Chasing Space: Young Readers' Edition", status: 'not-started' }
];
const log = [
  { id: 11, title: `A Long Walk to Water ${EM} weekly chapter pacing`, date: '2026-08-18' },
  { id: 12, title: `A Long Walk to Water ${EM} weekly chapter pacing`, date: '2026-08-19' },
  { id: 13, title: 'Ghost', date: '2026-11-02' },
  { id: 14, title: `Chasing Space: Young Readers' Edition ${EM} Leland Melvin ${EM} weekly pacing`, date: '2026-11-03' },
  { id: 15, title: `Hatchet ${EM} Gary Paulsen`, date: '2026-10-06' },
  { id: 16, title: `Hatchet ${EM} Gary Paulsen`, date: '2026-10-07' }
];
const { logByBookId, unmatched } = matchReadingLogToBooks(books, log);

ok((logByBookId.get(1) || []).length === 2, 'both suffixed nights land on the book they were read from');
ok((logByBookId.get(2) || []).length === 1, 'an exactly-titled row still joins (no regression)');
ok((logByBookId.get(3) || []).length === 1, 'a double-suffixed row joins its book');
ok(unmatched.length === 2 && unmatched.every((e) => /Hatchet/.test(e.title)),
  'a row whose book is NOT in the library stays unmatched, and is not guessed onto a neighbour');
ok(unmatched.every((e) => log.includes(e)), 'unmatched rows are returned whole, so the Library can show them');

// ---- 4. the join must not become a free-for-all -------------------------
// The audit's warning in code form: a normalizer that stripped at a colon, or
// matched on a prefix, would put these three on each other.
const nearMiss = matchReadingLogToBooks(
  [{ id: 20, title: 'Hidden Figures: Young Readers\' Edition', status: 'not-started' }],
  [{ id: 21, title: 'Hidden Figures', date: '2026-11-10' }]
);
ok(nearMiss.logByBookId.size === 0 && nearMiss.unmatched.length === 1,
  'a SHORTENED title is not fuzzily joined -- that book is hers to rename, not ours to guess');

// ---- 5. one copy of the rule, not two ----------------------------------
// Structural, and said so: the store's promotion path needs the whole store and
// IndexedDB to drive behaviourally. What is checked here is that it no longer
// carries its own private normalizer for this join.
const { readFileSync } = await import('node:fs');
const store = readFileSync(new URL('../src/store/useAppStore.js', import.meta.url), 'utf8');
const promo = store.slice(store.indexOf('AND THE LIBRARY LEARNS HE HAS OPENED IT'));
const promoBlock = promo.slice(0, promo.indexOf("setAcademicBookStatus(book.id, 'in-progress')"));
ok(/normalizeBookTitle\(/.test(promoBlock),
  'the "library learns he opened it" promotion uses the shared normalizer');
ok(!/const norm = \(t\) =>/.test(promoBlock),
  'the promotion no longer keeps its own trim-and-lowercase copy of the join');
ok(/import \{ normalizeBookTitle \} from '\.\.\/lib\/academicPortfolio\.js';/.test(store),
  'the store imports the shared normalizer rather than redefining it');

// ---- report ------------------------------------------------------------
if (fails.length) {
  console.log(`\n${pass} passed, ${fails.length} failed`);
  fails.forEach((f) => console.log(`  FAIL: ${f}`));
  console.log(`\n${fails.length} CHECK(S) FAILED`);
  process.exit(1);
}
console.log(`verify-reading-log-join: ${pass} checks passed`);
