// ---------------------------------------------------------------------------
// THE LESSON ROSTER CAN BE SEARCHED.
// Run: node scripts/verify-lesson-search.mjs
//
// Her words, Nov 26 2026: "There is too much for him to search through."
//
// This guard runs against the REAL lesson catalogue, not fixtures, because the
// only question that matters is whether a twelve-year-old sent to find a named
// lesson actually finds it. The three lessons she sent him back to retry that
// night are asserted by name.
// ---------------------------------------------------------------------------
import fs from 'node:fs';
import { lessonMatchesQuery, lessonSearchHaystack } from '../src/lib/lessonSearch.js';
import { allLessons } from '../src/academies/lamar/data/lessons/index.js';

let pass = 0;
const fails = [];
const ok = (cond, label) => (cond ? (pass += 1) : fails.push(label));

const find = (q) => allLessons.filter((l) => lessonMatchesQuery(l, q));

// ---- 1. the catalogue is real and big enough to need this ----------------
ok(allLessons.length > 100, `the real catalogue loaded (${allLessons.length} lessons) — big enough that scrolling was the problem`);

// ---- 2. an empty query changes nothing -----------------------------------
ok(find('').length === allLessons.length, 'an empty search shows every lesson');
ok(find('   ').length === allLessons.length, 'whitespace shows every lesson');

// ---- 3. the three lessons she sent him back to, by name ------------------
for (const [term, expect] of [['drag', /drag/i], ['genealogy', /genealogy/i], ['reclassification', /reclassification/i]]) {
  const hits = find(term);
  ok(hits.length > 0, `"${term}" finds something`);
  ok(hits.every((l) => expect.test(lessonSearchHaystack(l, []))), `every "${term}" hit really is one`);
  ok(hits.length < allLessons.length, `"${term}" actually narrows the list`);
}

// ---- 4. every term must match — narrowing, not widening ------------------
{
  const one = find('drag');
  const two = find('drag ii');
  ok(two.length <= one.length, '"drag ii" is a subset of "drag" — terms narrow');
  const nonsense = find('drag zzzzqqq');
  ok(nonsense.length === 0, 'a term that matches nothing kills the whole result, rather than widening it');
}

// ---- 5. case and partial words -------------------------------------------
ok(find('DRAG').length === find('drag').length, 'search is case-insensitive');
ok(find('Drag').length === find('drag').length, '...however he capitalises it');
ok(find('reclass').length > 0, 'a partial word finds the lesson — he will not type it all');

// ---- 6. quarter search ----------------------------------------------------
{
  const q2 = find('Q2');
  ok(q2.length > 0, '"Q2" finds lessons');
  ok(q2.every((l) => /q2/i.test(l.quarter || '')), 'every "Q2" hit is genuinely a Q2 lesson');
  ok(q2.length < allLessons.length, '"Q2" is not everything');
  // "Q2" alone proves nothing: it appears in exam TITLES and in themes too,
  // so dropping the quarter field entirely would leave this green. The only
  // unmaskable test for a field is a term that lives in nothing else — the
  // school year sits in the quarter string and nowhere near a title.
  ok(find('2026-2027').length > 0, 'the school year, found only in the quarter field, is searchable');
}

// ---- 7. subject labels are searchable, via the labels passed in ----------
{
  // The roster passes the subject's labels; this proves the mechanism works
  // without this module having to know which Academy is open.
  const l = allLessons[0];
  // Same trap — "aerospace" is all over the titles and themes. A synthetic
  // lesson whose only matchable field is the subject is the real test.
  ok(lessonMatchesQuery({ title: 'x', theme: 'y', quarter: 'z', subject: 'zzzsubj' }, 'zzzsubj'),
    'a lesson is findable by its subject id alone');
  ok(!lessonMatchesQuery(l, 'zzzsubject'), 'a label not supplied does not match');
  ok(lessonMatchesQuery(l, 'zzzsubject', ['ZZZSubject Studies']), 'a supplied label does match');
}

// ---- 8. nothing matches nonsense ------------------------------------------
ok(find('qqqzzzxxx').length === 0, 'nonsense finds nothing — the empty state has something to render for');

// ---- 9. THE REAL SCREEN, not just the rule --------------------------------
const src = fs.readFileSync('src/components/Lesson/LessonRoster.jsx', 'utf8');
ok(/lessonMatchesQuery\(/.test(src), 'the roster searches with the shared rule, not a second copy');
ok(/type="search"/.test(src), 'there is a real search input on the screen');
ok(/aria-label="Search lessons/.test(src), '...and it is labelled for a screen reader');
// the hook must sit above the early return, or React throws on the day school has not started
const hookAt = src.indexOf('const [query, setQuery] = useState');
const returnAt = src.indexOf('if (!hasSchoolStarted())');
ok(hookAt > -1 && returnAt > -1 && hookAt < returnAt,
  'useState is declared ABOVE the hasSchoolStarted early return — below it, React throws on a changed hook order');
// Two distinct things, and a mutation to either must bite: the line that
// reports the count, and the block that renders when there are none.
ok(/matchCount === 0\s*\n?\s*\? 'No lessons match/.test(src), 'the count line says when nothing matched');
ok(/searching && matchCount === 0 && \(/.test(src), 'a dedicated empty state renders rather than a blank page');
// Two ways out of an empty search — the Clear button and "Show every lesson".
ok((src.match(/setQuery\(''\)/g) || []).length >= 2, 'both the Clear button and the empty-state button reset the search');
ok(/!searching && journalFor/.test(src), 'subject furniture is hidden while searching, so results are results');

// ---------------------------------------------------------------------------
for (const f of fails) console.log('FAIL  ' + f);
console.log(`\n${pass} passed / ${fails.length} failed`);
process.exit(fails.length ? 1 : 0);
