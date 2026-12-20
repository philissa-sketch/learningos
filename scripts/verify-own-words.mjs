// ---------------------------------------------------------------------------
// HIS OWN WORDS. Run: node scripts/verify-own-words.mjs
//
// Dec 20, 2026: four journal entries were pasted from an AI search page and
// about ten more read like AI text. The parent chose: block pasting in his
// writing boxes, keep it in research notes. This holds:
//   - the AI-leftover flags catch real copied text and leave his writing alone
//   - the typing clock ignores breaks
//   - paste is refused in the journal, the draft, the final copy, the lesson
//     explanation and short answers, and NOT in research notes
//   - typing time and refused pastes are saved and reach her grading screens
// ---------------------------------------------------------------------------
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => fs.readFileSync(path.join(REPO, rel), 'utf8');
const O = await import(pathToFileURL(path.join(REPO, 'src/lib/ownWords.js')).href);

let passed = 0;
const failures = [];
function ok(cond, label) {
  if (cond) { passed += 1; console.log('PASS  ' + label); }
  else { failures.push(label); console.log('FAIL  ' + label); }
}

// Made-up samples in the shape of what was found (no real entries in a public repo).
const copied = 'AI Mode\nAll\nImages\nYou said: how do rockets work\nRockets work by **thrust**. AI responses may include mistakes.';
ok(O.aiTells(copied).length >= 3, 'text copied from an AI page is flagged');
ok(O.aiTells('Certainly! Here is an essay. Would you like me to add more?').length >= 2, 'chatbot wording is flagged');
const his = 'i built the rocket with a straw and tape. it went about 12 feet the first time but it curved left because one fin was bent so i fixed it.';
ok(O.aiTells(his).length === 0, "a 7th grader's own sentence is not flagged");
ok(O.aiTells('').length === 0, 'empty text is not flagged');

let c = O.addTypingTime(null, 1000);
c = O.addTypingTime(c, 3000);
c = O.addTypingTime(c, 3000 + 10 * 60 * 1000); // a ten-minute break
c = O.addTypingTime(c, 3000 + 10 * 60 * 1000 + 500);
ok(c.ms === 2500, 'the typing clock counts keystrokes and skips a break');

const fast = O.ownWordsFacts({ text: 'word '.repeat(300), typingMs: 2 * 60000 });
ok(fast.tooFast === true, '300 words in 2 minutes is flagged');
const steady = O.ownWordsFacts({ text: 'word '.repeat(200), typingMs: 20 * 60000 });
ok(steady.tooFast === false && steady.wpm === 10, '200 words in 20 minutes is normal');
ok(O.ownWordsFacts({ text: 'word '.repeat(100), typingMs: 0 }).tooFast === true, '100 words with no typing at all is flagged');
ok(O.ownWordsFacts({ text: 'word '.repeat(100), typingMs: null }).minutes === null, 'old entries with no clock say nothing');

const boxes = {
  'src/components/Writing/WritingPromptEngine.jsx': 'journal',
  'src/engine/LessonEngine.jsx': 'lesson explanation',
  'src/components/Lesson/QuestionCard.jsx': 'short answers'
};
for (const [file, label] of Object.entries(boxes)) {
  ok(/\{\.\.\.own\w*\.boxProps\}/.test(read(file)), `paste is refused in the ${label}`);
}
const writer = read('src/components/Academic/AssignmentWriter.jsx');
ok(/\{\.\.\.ownDraft\.boxProps\}/.test(writer) && /\{\.\.\.ownFinal\.boxProps\}/.test(writer), 'paste is refused in the draft and the final copy');
const notesBox = writer.slice(writer.indexOf('value={notes}') - 200, writer.indexOf('value={notes}') + 200);
ok(!/boxProps/.test(notesBox), 'research notes still allow paste');
const hook = read('src/components/Writing/useOwnWords.js');
ok(/onPaste: refuse/.test(hook) && /onDrop: refuse/.test(hook) && /preventDefault\(\)/.test(hook), 'paste and drag-in are both refused');

const store = read('src/store/useAppStore.js');
ok(/typingMs: Number\.isFinite\(typingMs\) \? typingMs : null/.test(store), 'journal entries save typing time');
ok(/pasteBlocked: Number\.isFinite\(pasteBlocked\)/.test(store), 'journal entries save refused pastes');
ok(/\[key \+ 'TypingMs'\]: typingMs/.test(store), 'assignment drafts save typing time');
ok(/changes\[key \+ 'TypingMs'\] = incoming\[key \+ 'TypingMs'\]/.test(store), 'typing time travels with his writing on import');
ok(/<OwnWordsFacts/.test(read('src/components/Dashboard/ParentDashboard.jsx')), 'her journal grading shows the facts');
ok(/<OwnWordsFacts/.test(read('src/components/Academic/AssignmentFormatPicker.jsx')), 'her assignment grading shows the facts');

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) process.exit(1);
