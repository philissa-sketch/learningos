// ---------------------------------------------------------------------------
// check-reset-keeps-copy.mjs — "Reset everything" keeps a copy first (Dec 20 2026).
//
// The audit: the Grown-Up Corner's reset permanently clears her diagnostic
// answers, sittings, strand states, coin ledger and requests. Until Dec 20 her
// school was in no backup at all, so a reset pressed by mistake was final.
//
// This holds: resetEverything() puts ONE snapshot of everything it is about to
// clear into the recycle bin (src/lib/recycleBin.js) BEFORE the transaction
// that clears it, and a failure to save the snapshot never blocks the reset
// silently in the other direction (it is caught, and the auto-backup's kept
// copy is the second net).
//
// Run: node checks/check-reset-keeps-copy.mjs
// ---------------------------------------------------------------------------
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const src = readFileSync(join(here, '..', 'db', 'db.js'), 'utf8');
const fails = [];
const ok = (c, m) => { console.log(`${c ? 'PASS' : 'FAIL'}  ${m}`); if (!c) fails.push(m); };

ok(/import \{ addToRecycleBin \} from '\.\.\/\.\.\/\.\.\/lib\/recycleBin\.js';/.test(src), 'db.js imports the recycle bin');
const start = src.indexOf('export async function resetEverything()');
ok(start > -1, 'resetEverything is found');
const body = src.slice(start, src.indexOf('\n}\n', start));
const snap = body.indexOf('addToRecycleBin(');
const clear = body.indexOf('db.transaction(');
ok(snap > -1 && clear > -1 && snap < clear, 'the snapshot is saved BEFORE anything is cleared');
for (const t of ['strandStates', 'answers', 'sittings', 'ledger', 'requests']) {
  ok(new RegExp(`db\\.${t}\\.toArray\\(\\)`).test(body.slice(0, clear)) && new RegExp(`db\\.${t}\\.clear\\(\\)`).test(body), `every table it clears is in the snapshot: ${t}`);
}
ok(/catch\s*\{/.test(body.slice(snap, clear)), 'a failed snapshot is caught rather than crashing the reset halfway');

process.exit(fails.length ? 1 : 0);
