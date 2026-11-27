// ---------------------------------------------------------------------------
// A RESEARCH CLAIM CARRIES THE LINK IT CAME FROM.
// Run: node scripts/verify-assignment-sources.mjs
//
// A research report arrived naming three institutions in its prose and linking
// to none of them. One of the three described a kind of document that
// organisation does not publish. Every fact in the report was correct and not
// one of them could be checked.
//
// The record was part of the cause: the row held notes, a rough draft, a
// finished draft, feedback and a grade, and had nowhere to name a source. The
// assignment asked where the facts came from and the app gave no field in
// which to answer, which turns "show your sources" into an interrogation after
// the fact rather than a part of the work.
//
// ---- WHAT THIS GUARD WILL NOT LET DRIFT ----
//
// 1. A claim without a link, or a link without a claim, is not a source.
// 2. The merge between the two computers is a UNION. A page found on his
//    computer must never vanish because she opened the assignment on hers —
//    the same monotonic rule the rest of that merge is documented to follow.
// 3. Sources count as WORK in the keep-score. Without that, a row holding four
//    checked sources and no draft loses to a row holding a draft and nothing
//    else, and the research is deleted by a rescue rule meant to protect it.
// 4. Nothing here fetches the link. A tick beside an unread source is a false
//    assurance handed to the one person relying on it.
// ---------------------------------------------------------------------------
import fs from 'node:fs';
import {
  MAX_ASSIGNMENT_SOURCES, MIN_CLAIM_CHARS, claimText, sourceKey,
  normalizeAssignmentSource, normalizeAssignmentSources,
  mergeAssignmentSources, distinctSourceCount
} from '../src/lib/assignmentSources.js';

let pass = 0;
const fails = [];
const ok = (cond, label) => (cond ? (pass += 1) : fails.push(label));
const eq = (a, b, label) => ok(JSON.stringify(a) === JSON.stringify(b), `${label} (got ${JSON.stringify(a)})`);

const CLAIM = "Mars air is less than 1% as thick as Earth's";
const URL1 = 'https://www.jpl.nasa.gov/missions/ingenuity';
const URL2 = 'https://airandspace.si.edu/ingenuity';

// ---- 1. a source is a claim AND a link -----------------------------------
{
  ok(normalizeAssignmentSource({ claim: CLAIM, url: URL1 }).ok, 'a claim with a link is a source');
  ok(!normalizeAssignmentSource({ claim: CLAIM, url: '' }).ok, 'a claim with no link is not a source');
  ok(!normalizeAssignmentSource({ claim: '', url: URL1 }).ok, 'a link with no claim is not a source');
  ok(!normalizeAssignmentSource({ claim: 'thin air', url: URL1 }).ok,
    `a claim under ${MIN_CLAIM_CHARS} characters is a label, not something checkable`);
  ok(!normalizeAssignmentSource({ claim: CLAIM, url: 'javascript:alert(1)' }).ok,
    'only http and https links can be saved');
  ok(!normalizeAssignmentSource({ claim: CLAIM, url: 'not a link at all' }).ok, 'nonsense is refused');
  const bare = normalizeAssignmentSource({ claim: CLAIM, url: 'nasa.gov/mars' });
  ok(bare.ok && bare.source.url.startsWith('https://'),
    'a link copied without its protocol is assumed https rather than rejected');
  // every refusal says what to do
  for (const bad of [{ claim: CLAIM, url: '' }, { claim: '', url: URL1 }, { claim: 'x', url: URL1 }]) {
    const r = normalizeAssignmentSource(bad);
    ok(typeof r.error === 'string' && r.error.length > 10, `the refusal explains itself: ${r.error}`);
  }
}

// ---- 2. a whole list, and what comes back about the unfinished rows -------
{
  const r = normalizeAssignmentSources([
    { claim: CLAIM, url: URL1 },
    { claim: 'too short', url: URL1 },
    { claim: CLAIM, url: URL1 },            // exact duplicate
    { claim: CLAIM, url: URL2 },            // same claim, second page — kept
    { claim: '', url: '' },                 // an empty line on a form
    { claim: 'Ingenuity flew 72 times on Mars', url: '' }
  ]);
  eq(r.sources.length, 2, 'the duplicate collapses and both real pages are kept');
  ok(r.sources[0].url === URL1 && r.sources[1].url === URL2,
    'a claim confirmed on two pages is better evidence, not a mistake');
  eq(r.errors.map((e) => e.index), [1, 5], 'the unfinished rows are reported BY INDEX so the screen can keep them');
  ok(r.errors.every((e) => e.error), 'and each one says what is missing');
  // a wholly blank row is not an error worth shouting about
  eq(normalizeAssignmentSources([{ claim: '', url: '' }]), { sources: [], errors: [] },
    'an untouched blank row is silent');
}
{
  const many = Array.from({ length: 30 }, (_, i) => ({ claim: `${CLAIM} number ${i}`, url: `${URL1}?p=${i}` }));
  eq(normalizeAssignmentSources(many).sources.length, MAX_ASSIGNMENT_SOURCES,
    'a malformed paste cannot write a thousand rows into a file that is hand-carried between two computers');
  eq(normalizeAssignmentSources(null), { sources: [], errors: [] }, 'a missing list is an empty list, not a crash');
  eq(normalizeAssignmentSources('nonsense'), { sources: [], errors: [] }, 'and so is a non-list');
}
{
  const r = normalizeAssignmentSource({ claim: `  ${CLAIM}\n  spread over lines  `, url: URL1 });
  ok(r.ok && !/\n/.test(r.source.claim) && !/ {2}/.test(r.source.claim),
    'whitespace is collapsed, so the same claim typed twice compares equal');
  const kept = normalizeAssignmentSource({ claim: CLAIM, url: URL1, addedAt: '2026-11-01T00:00:00.000Z' });
  eq(kept.source.addedAt, '2026-11-01T00:00:00.000Z',
    'addedAt is kept, so a row that merely moved up the list does not look newly added to the other machine');
}

// ---- 3. identity is the claim and the page, never the position -----------
{
  ok(sourceKey({ claim: CLAIM, url: URL1 }) === sourceKey({ claim: CLAIM.toUpperCase(), url: URL1.toUpperCase() }),
    'identity ignores case, so the same source typed on both machines is one source');
  ok(sourceKey({ claim: CLAIM, url: URL1 }) !== sourceKey({ claim: CLAIM, url: URL2 }),
    'the same claim on a different page is a different source');
  ok(!/id|index|position/i.test(String(sourceKey)), 'identity is not built from an id or a position');
}

// ---- 4. the merge is a union and never subtracts -------------------------
{
  const his = [{ claim: `${CLAIM} one`, url: URL1 }, { claim: `${CLAIM} two`, url: URL2 }];
  const hers = [{ claim: `${CLAIM} two`, url: URL2 }, { claim: `${CLAIM} three`, url: `${URL1}?x=3` }];
  const merged = mergeAssignmentSources(hers, his);
  eq(merged.length, 3, 'the union holds everything both machines had');
  ok(merged.every((m) => m.claim && m.url), 'and every row in it is a real source');
  // monotonic in both directions
  for (const [a, b, label] of [[his, [], 'his list merged with an empty one keeps all of his'],
                               [[], his, 'an empty list merged with his gains all of his']]) {
    eq(mergeAssignmentSources(a, b).length, his.length, label);
  }
  ok(mergeAssignmentSources(hers, his)[0].url === hers[0].url,
    'the local list leads, so her screen does not reshuffle after an import');
  eq(mergeAssignmentSources(null, null), [], 'two missing lists merge to none, not a crash');
  const flood = Array.from({ length: 20 }, (_, i) => ({ claim: `${CLAIM} ${i}`, url: `${URL1}?q=${i}` }));
  eq(mergeAssignmentSources(flood, flood).length, MAX_ASSIGNMENT_SOURCES, 'the union is capped too');
  // a junk row on one machine cannot poison the other machine's list
  eq(mergeAssignmentSources(his, [{ claim: 'x', url: 'nope' }]).length, 2,
    'an unsaveable row on the other machine is dropped, not merged');
}

// ---- 5. the count answers "did he look in more than one place" -----------
{
  const oneArticle = [
    { claim: `${CLAIM} a`, url: URL1 },
    { claim: `${CLAIM} b`, url: URL1 },
    { claim: `${CLAIM} c`, url: URL1 }
  ];
  eq(distinctSourceCount(normalizeAssignmentSources(oneArticle).sources), 1,
    'three claims from one article is one page, and the count must not say three');
  eq(distinctSourceCount([{ claim: CLAIM, url: URL1 }, { claim: CLAIM, url: URL2 }]), 2, 'two pages is two');
  eq(distinctSourceCount([]), 0, 'none is none');
  eq(distinctSourceCount(null), 0, 'a missing list counts zero rather than crashing');
}

// ---- 6. the store action, run for real -----------------------------------
const src = fs.readFileSync('src/store/useAppStore.js', 'utf8');
{
  const start = src.indexOf('  async saveAssignmentSources(');
  ok(start > -1, 'the save action was found in the store');
  let depth = 0, end = -1;
  for (let i = src.indexOf('{', start); i < src.length; i += 1) {
    if (src[i] === '{') depth += 1;
    else if (src[i] === '}') { depth -= 1; if (depth === 0) { end = i + 1; break; } }
  }
  const body = src.slice(start, end);

  async function run(rows, list) {
    const writes = [];
    const store = {};
    Object.assign(store, { academicAssignments: rows });
    const deps = {
      get: () => store,
      set: (patch) => Object.assign(store, patch),
      updateAcademicAssignmentRecord: async (id, changes) => { writes.push({ id, changes }); },
      normalizeAssignmentSources
    };
    Object.assign(store, new Function(...Object.keys(deps), `return { ${body} };`)(...Object.values(deps)));
    const res = await store.saveAssignmentSources(1, list);
    return { res, row: store.academicAssignments[0], writes };
  }

  const row = () => [{ id: 1, subject: 'aerospace', title: 'Short research report', slotId: 's1' }];
  {
    const { res, row: r, writes } = await run(row(), [{ claim: CLAIM, url: URL1 }, { claim: 'short', url: URL1 }]);
    ok(res.ok === true, 'the save succeeds');
    eq(res.saved, 1, 'and reports what it stored');
    eq(res.errors.map((e) => e.index), [1], 'alongside the row still to finish — reporting only failure would lose the good one');
    eq(r.sources.length, 1, 'the good source is on the record');
    ok(typeof r.sourcesUpdatedAt === 'string', 'and stamped');
    eq(writes.length, 1, 'written to the database once');
  }
  {
    const { res } = await run([], [{ claim: CLAIM, url: URL1 }]);
    ok(res.ok === false, 'an assignment that is not in the record is refused');
  }
  {
    const { row: r } = await run(row(), []);
    eq(r.sources, [], 'clearing the list clears it');
    eq(r.sourcesUpdatedAt, null, 'and drops the stamp rather than leaving a time with nothing behind it');
  }
}

// ---- 7. sources travel, and count as work -------------------------------
{
  const wf = src.slice(src.indexOf('const WORK_FIELDS = ['), src.indexOf('const WORK_FIELDS = [') + 600);
  ok(/'sources'/.test(wf), "'sources' is listed as work the merge must prefer");
  ok(/'sourcesUpdatedAt'/.test(wf), 'and so is its stamp');
  ok(/n \+= \(Array\.isArray\(row\.sources\) \? row\.sources\.length : 0\) \* 8;/.test(src),
    'the keep-score counts each source as work — without this a researched row loses to a drafted one and the research is deleted');
  ok(/const unionedSources = mergeAssignmentSources\(local\.sources, incoming\.sources\);/.test(src),
    'the merge unions the two lists');
  ok(/if \(unionedSources\.length > \(local\.sources \|\| \[\]\)\.length\)/.test(src),
    'and writes only when the union actually grew, so an unchanged list costs no write every import');
  ok(!/changes\.sources = incoming\.sources/.test(src),
    'the merge never REPLACES one machine\'s list with the other\'s');
}

// ---- 8. nothing fetches the link ----------------------------------------
{
  const mod = fs.readFileSync('src/lib/assignmentSources.js', 'utf8');
  ok(!/\bfetch\s*\(|XMLHttpRequest|axios|https?\.get/.test(mod),
    'the module never fetches a link — it cannot know whether the page says what the claim says');
  ok(!/verified|checkedOut|isValidSource\s*=.*true/.test(mod),
    'and it claims no verification it has not done');
}

// ---- 9. the screen actually offers it -----------------------------------
{
  const ui = fs.readFileSync('src/components/Academic/AssignmentWriter.jsx', 'utf8');
  ok(/Where each fact came from/.test(ui), 'the box is on the screen');
  ok(/onSaveSources/.test(ui), 'and wired to the save');
  ok(/aria-label=\{`Remove source \$\{i \+ 1\}`\}/.test(ui), 'the remove control is reachable without sight of it');
  ok(/sourceErrors\[i\]/.test(ui), 'an unfinished row shows its own reason rather than one message for the list');
  ok(/sourceRows\.length < MAX_ASSIGNMENT_SOURCES/.test(ui), 'and the cap is respected by the screen too');
  const view = fs.readFileSync('src/components/Academic/AcademicAssignmentsView.jsx', 'utf8');
  ok(/onSaveSources=\{saveAssignmentSources\}/.test(view), 'the store action reaches the row');
}

if (fails.length) {
  console.error(`\nverify-assignment-sources: ${pass} passed, ${fails.length} FAILED\n`);
  for (const f of fails) console.error(`  ✗ ${f}`);
  process.exit(1);
}
console.log(`verify-assignment-sources: ${pass} checks passed`);
