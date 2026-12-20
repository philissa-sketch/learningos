// ---------------------------------------------------------------------------
// A SUGGESTED GRADE SHE CONFIRMS. Run: node scripts/verify-suggested-grade.mjs
//
// Dec 20, 2026: the parent worried she grades too easily (on his own work
// she runs about one letter high). The journal grading screen now shows a
// rule-based suggestion for each rubric row, with its reason. This holds:
//   - thin, careless work is suggested low; solid work is suggested high
//   - copied-looking text is suggested 1s, with the reason
//   - the drill's required parts drive Structure
//   - the arithmetic matches what the store saves
//   - it only suggests: her Save button is the only thing that grades
// ---------------------------------------------------------------------------
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => fs.readFileSync(path.join(REPO, rel), 'utf8');
const G = await import(pathToFileURL(path.join(REPO, 'src/lib/suggestedGrade.js')).href);

let passed = 0;
const failures = [];
function ok(cond, label) {
  if (cond) { passed += 1; console.log('PASS  ' + label); }
  else { failures.push(label); console.log('FAIL  ' + label); }
}

// Made-up samples (no real entries in a public repo).
const thin = G.suggestJournalRubric('my rocket was good. it flew a lot and was fun i liked it', { minWords: 100 });
ok(thin.percent <= 69, `14 careless words of 100 is suggested a D (got ${thin.letter})`);
const solid = G.suggestJournalRubric(
  'On Saturday I built a balloon rocket with a straw, tape and 12 feet of string.\n\nThe first launch went 9 feet. The second went the full 12 feet after I taped the straw straighter. Dad timed it at 2 seconds.\n\nNext time I want to try a longer balloon. I think it will go farther because it holds more air. My sister Maya will help.',
  { minWords: 60 }
);
ok(solid.percent >= 90, `careful, specific work is suggested an A (got ${solid.letter})`);
const copied = G.suggestJournalRubric('AI Mode\nYou said: rockets\nRockets use **thrust** to move. AI responses may include mistakes.', { minWords: 20 });
ok(copied.copied === true && G.RUBRIC_KEYS.every((k) => copied.scores[k] === 1), 'copied-looking text is suggested 1s');
ok(/earns no credit/.test(copied.why.structure), '...and says why');
const fast = G.suggestJournalRubric('word '.repeat(200), { typingMs: 60000 });
ok(fast.copied === true, '200 words in one minute is treated as not typed');

const req = [{ phrase: 'because', min: 2 }];
const missed = G.suggestJournalRubric('I like rockets. They fly high. I built one. It went far.', { requirements: req });
const met = G.suggestJournalRubric('I like rockets because they fly. I built one because it was assigned. It went far.', { requirements: req });
ok(met.scores.structure > missed.scores.structure, "doing the drill's required part raises Structure");

ok(G.rubricPercent({ structure: 1, clarity: 1, detail: 1, mechanics: 1 }) === 60, 'all 1s = 60%, as the store saves');
ok(G.rubricPercent({ structure: 4, clarity: 4, detail: 4, mechanics: 4 }) === 100, 'all 4s = 100%');
const store = read('src/store/useAppStore.js');
ok(/Math\.round\(60 \+ \(\(avg - 1\) \/ 3\) \* 40\)/.test(store), 'the store still uses the same arithmetic');
ok(G.aboveSuggestion({ structure: 4, clarity: 4, detail: 4, mechanics: 4 }, thin) > 20, 'grading far above the suggestion is measured');
for (const s of [thin, solid, copied]) ok(G.RUBRIC_KEYS.every((k) => typeof s.why[k] === 'string' && s.why[k]), 'every score has a reason');

const dash = read('src/components/Dashboard/ParentDashboard.jsx');
ok(/suggestJournalRubric\(/.test(dash) && /Use these/.test(dash), 'journal grading shows the suggestion and a Use these button');
ok(/onClick=\{\(\) => setScores\(\{ \.\.\.suggestion\.scores \}\)\}/.test(dash), 'Use these only fills the scores; Save is still hers');
ok(/points above the suggestion/.test(dash), 'she is told when her scores run well above it');
ok(/suggested \$\{/.test(read('src/components/Dashboard/MissionControlBoard.jsx')), 'the Sunday board shows the suggested letter');

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) process.exit(1);
