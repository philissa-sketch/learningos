// ---------------------------------------------------------------------------
// THE OUTLINE HELPS AND NEVER TAKES. Run: node scripts/verify-writing-outline.mjs
//
// Dec 20, 2026 audit: structured technical writing was the weakest writing
// (9 of 32 below 80%). Lessons flagged `outline: true` get a "Start with the
// outline" button (EMPTY box only) and a live, advisory section checklist.
// This holds the rules:
//   - the five technical forms carry the flag; the free forms do not
//   - the outline is exactly the lesson's part names, in order
//   - the checklist reads headings however he types them, and counts words
//   - the editor only offers the button on an empty box, never blocks saving
// ---------------------------------------------------------------------------
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const moduleUrl = (rel) => pathToFileURL(path.join(REPO, rel)).href;

const { PROMPT_LESSONS } = await import(moduleUrl('src/academies/lamar/data/writing/promptLessons.js'));
const { outlineText, outlineStatus, SECTION_MIN_WORDS } = await import(moduleUrl('src/lib/writingOutline.js'));

let passed = 0;
const failures = [];
function ok(label, cond, detail = '') {
  if (cond) { passed += 1; console.log('PASS  ' + label); }
  else { failures.push(label); console.log('FAIL  ' + label + (detail ? `  ${detail}` : '')); }
}

const TECHNICAL = ['w7-mission-report', 'w7-scientific-observation', 'w7-lab-report', 'w7-research-paper', 'w7-design-documentation'];
for (const id of TECHNICAL) {
  ok(`${id} has outline: true`, PROMPT_LESSONS[id]?.outline === true);
}
ok('free forms (short story) do not get an outline', !PROMPT_LESSONS['w7-creative-writing']?.outline);

const lab = PROMPT_LESSONS['w7-lab-report'];
const outline = outlineText(lab.parts);
const lines = outline.split('\n').filter(Boolean);
ok('outline is one heading per part, in order', lines.join('|') === lab.parts.map((p) => `${p.name}:`).join('|'), lines.join('|'));

const empty = outlineStatus(outline, lab.parts);
ok('fresh outline: every part present, none done', empty.every((s) => s.present && !s.done));

const filled = [
  'question and prediction: does nose shape change how far a paper plane glides',
  '1. Method',
  'Fold three planes from identical sheets and launch each five times.',
  '# Results: pointed 4.1 m, blunt 4.9 m, rounded 4.4 m on average.',
].join('\n');
const st = outlineStatus(filled, lab.parts);
ok('heading matched case-insensitively with text on the same line', st[0].present && st[0].done, JSON.stringify(st[0]));
ok('heading matched after a "1." marker', st[1].present && st[1].done, JSON.stringify(st[1]));
ok('heading matched after a "#" marker', st[2].present && st[2].done, JSON.stringify(st[2]));
ok('missing part reported missing', !st[3].present && !st[3].done);
ok('a few words are not a written section', outlineStatus('Method:\nI folded planes', lab.parts)[1].done === false);
ok('threshold is a real sentence, not one word', SECTION_MIN_WORDS >= 5);
ok('a word that merely starts with a part name is not its heading',
  outlineStatus('Methodical work went well.', lab.parts)[1].present === false);

const engine = fs.readFileSync(path.join(REPO, 'src/components/Writing/WritingPromptEngine.jsx'), 'utf8');
ok('editor offers the outline only on an empty box', /useOutline && text\.trim\(\) === ''/.test(engine));
ok('editor gates the feature on the lesson flag', /structure\?\.outline/.test(engine));
ok('checklist does not gate the submit button', !/outlineStatus\([^)]*\)[^;]*disabled/.test(engine));

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) process.exit(1);
