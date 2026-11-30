// ---------------------------------------------------------------------------
// The Technology Q1 checkpoint exam: where it sits, what gates it, what it
// weighs, and that adding it did not quietly gut the cumulative exam.
//
// Built Nov 30, 2026 alongside the checkpoint itself.
//
// The weight assertion does NOT grep for the word "coversLessons". A regex
// over source survives the mutation that matters - someone leaving the field
// in place while the arithmetic stops reading it. So this check locates the
// real examWeight function in useAppStore.js, slices it out by its own source
// offsets, and RUNS it. If the arithmetic stops honouring coversLessons, the
// returned number changes and this check goes red.
// ---------------------------------------------------------------------------
import { readFileSync } from 'node:fs';
import { parse } from '@babel/parser';

let passed = 0;
const failures = [];
const ok = (label, cond, detail = '') => {
  if (cond) { passed += 1; console.log('PASS  ' + label); }
  else { failures.push(label); console.log('FAIL  ' + label + (detail ? `\n      ${detail}` : '')); }
};

const COVERS = [
  'tech7-typing','tech7-typing-2','tech7-digital-citizenship','tech7-digital-citizenship-2',
  'tech7-google-workspace','tech7-google-workspace-2','tech7-microsoft-office','tech7-microsoft-office-2',
  'tech7-internet-research','tech7-internet-research-2'
];

console.log('--- 1. it sits where the gap was ---');
const { allLessons } = await import('../src/academies/lamar/data/lessons/index.js');
const tech = allLessons.filter((l) => l.subject === 'technology');
const at = tech.findIndex((l) => l.id === 'exam-technology-q1-checkpoint-2026-2027');
ok('the checkpoint is in the technology sequence', at !== -1);
ok('it sits at position 11, straight after Internet Research II', at === 10,
  `found at position ${at + 1}; lesson before it is "${tech[at - 1]?.id ?? '(none)'}"`);
ok('the lesson before it is tech7-internet-research-2', tech[at - 1]?.id === 'tech7-internet-research-2');

console.log('\n--- 2. he cannot sit it early ---');
const cp = tech[at];
ok('it is gated at all (unlocksAfter is a list)', Array.isArray(cp?.unlocksAfter));
ok('gated on exactly the 10 lessons it covers',
  JSON.stringify([...(cp.unlocksAfter || [])].sort()) === JSON.stringify([...COVERS].sort()));
ok('it declares coversLessons, which is what gives it its weight',
  JSON.stringify([...(cp.coversLessons || [])].sort()) === JSON.stringify([...COVERS].sort()));
ok('it is flagged as an exam, so the roster gates it and offers a study guide',
  cp.isQuarterlyExam === true);

console.log('\n--- 3. the cumulative exam was not gutted ---');
const { technologyQ1Exam: q1 } = await import('../src/academies/lamar/data/exams/technologyQ1Exam.js');
ok('the Q1 exam still carries all 32 items', (q1.questions || []).length === 32,
  `it has ${(q1.questions || []).length}`);
ok('the Q1 exam still gates on all 22 of its quarter lessons', (q1.unlocksAfter || []).length === 22);
ok('the Q1 exam does NOT declare coversLessons, so it still weighs its whole quarter',
  q1.coversLessons === undefined);

console.log('\n--- 4. the checkpoint only tests what he has been taught ---');
const LATER_TOPICS = /\b(scratch|blockly|python|html|css|javascript|neural|phishing|cad|3d model|automat)/i;
const strays = (cp.questions || []).filter((q) => LATER_TOPICS.test(q.prompt));
ok('no item tests a lesson that comes after it', strays.length === 0,
  strays.map((q) => q.prompt.slice(0, 60)).join(' | '));
ok('it carries 15 items', (cp.questions || []).length === 15);
const q1Prompts = new Set((q1.questions || []).map((q) => q.prompt));
ok('every item was copied from the cumulative exam, not invented',
  (cp.questions || []).every((q) => q1Prompts.has(q.prompt)));

console.log('\n--- 5. the weight arithmetic, executed ---');
const storeSrc = readFileSync(new URL('../src/store/useAppStore.js', import.meta.url), 'utf8');
const ast = parse(storeSrc, { sourceType: 'module', plugins: ['jsx'] });
let fnSrc = null;
(function walk(node) {
  if (!node || typeof node !== 'object') return;
  if (node.type === 'VariableDeclarator' && node.id?.name === 'examWeight' && node.init) {
    fnSrc = storeSrc.slice(node.init.start, node.init.end);
  }
  for (const k of Object.keys(node)) {
    const v = node[k];
    if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v.type === 'string') walk(v);
  }
})(ast);
ok('examWeight was found in the store and could be read', typeof fnSrc === 'string');

if (fnSrc) {
  const build = new Function('attemptedIds', 'lessonsSatInQuarter', `return (${fnSrc});`);
  const satAll = new Set([...COVERS, ...Array.from({ length: 12 }, (_, i) => `later-${i}`)]);
  const quarterCounts = new Map([['Q1 2026-2027', 22]]);
  const weigh = build(satAll, quarterCounts);

  ok('the checkpoint weighs 10 - the lessons it covers, not the 22 in the quarter',
    weigh(cp) === 10, `it returned ${weigh(cp)}`);
  ok('the cumulative exam still weighs its whole quarter, 22',
    weigh(q1) === 22, `it returned ${weigh(q1)}`);
  ok('a lesson he has not sat does not count toward the checkpoint weight',
    build(new Set(COVERS.slice(0, 6)), quarterCounts)(cp) === 6);
  ok('weight never drops below 1, even with nothing sat',
    build(new Set(), new Map())(cp) === 1 && build(new Set(), new Map())(q1) === 1);

  const share = (w, total) => Math.round((w / total) * 1000) / 10;
  const total = 22 + 10 + 22;
  console.log(`      (Technology Q1: lessons 22 + checkpoint 10 + exam 22 = ${total} — ` +
    `checkpoint ${share(10, total)}%, exam ${share(22, total)}%)`);
}

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) { console.log('\n1 CHECK(S) FAILED'); process.exit(1); }
console.log('\nALL CHECKS PASSED');
