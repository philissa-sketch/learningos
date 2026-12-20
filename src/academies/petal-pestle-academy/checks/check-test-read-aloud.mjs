// ---------------------------------------------------------------------------
// check-test-read-aloud.mjs — course tests read themselves aloud (Dec 20 2026).
//
// Holds: TEST_READ_ALOUD exists in config/assessment.js and covers weekly and
// quarter tests; TestView imports it and speaks the question when it changes;
// the Reading course's own tests (ReadingLessonView) do not use it, because
// they measure independent reading on purpose.
//
// Run: node checks/check-test-read-aloud.mjs
// ---------------------------------------------------------------------------
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const read = (p) => readFileSync(join(here, '..', p), 'utf8');
const cfg = read('config/assessment.js');
const view = read('components/Assess/TestView.jsx');
const reading = read('components/Assess/ReadingLessonView.jsx');
const fails = [];
const ok = (c, m) => { console.log(`${c ? 'PASS' : 'FAIL'}  ${m}`); if (!c) fails.push(m); };

const block = cfg.slice(cfg.indexOf('export const TEST_READ_ALOUD'), cfg.indexOf('};', cfg.indexOf('export const TEST_READ_ALOUD')));
ok(block.length > 0, 'TEST_READ_ALOUD is exported from config/assessment.js');
ok(/autoRead:\s*(true|false)/.test(block), 'it has an autoRead on/off switch');
ok(/'weekly'/.test(block) && /'quarter'/.test(block), 'it covers weekly and quarter course tests');
ok(/import \{[^}]*TEST_READ_ALOUD[^}]*\} from '\.\.\/\.\.\/config\/assessment\.js'/.test(view), 'TestView imports it');
const effect = view.slice(view.indexOf('const autoRead'), view.indexOf('}, [index, phase, autoRead]'));
ok(effect.length > 0 && /speakChunks\(chunksForItem\(current\)/.test(effect), 'TestView speaks the question when it changes');
ok(/phase === 'taking'/.test(effect), 'it only speaks while she is taking the test');
ok(!/TEST_READ_ALOUD/.test(reading), 'the Reading course tests are left alone');

process.exit(fails.length ? 1 : 0);
