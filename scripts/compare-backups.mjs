#!/usr/bin/env node
// ---------------------------------------------------------------------------
// compare-backups.mjs — did anything go missing between two backups?
// (Dec 20, 2026.)
//
// Reads every learningos-migration-*.json in a backup folder, oldest first,
// and reports each table whose row count went DOWN from one backup to the
// next, then names the exact rows that disappeared, and says whether each
// one carried work (a grade, completed, feedback…) using the same rule as
// the guard in src/lib/protectedWork.js.
//
// A row that carried work and disappeared is the thing to worry about. A row
// with no work in it is usually a planned clean-up (a retired course, a
// duplicate), and the recycle bin file shows what removed it.
//
//   node scripts/compare-backups.mjs "C:\Users\you\Documents\LearningOS Backups"
//   COMPARE-BACKUPS.bat   (asks for nothing; uses Documents\LearningOS Backups)
//
// Read-only. Writes one report file, backup-compare-<date>.txt, beside the
// backups, and prints the same report.
//
// This file must never be named verify-*.mjs: it needs the family's backup
// folder, which the build gate does not have.
// ---------------------------------------------------------------------------
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { homedir } from 'node:os';
import { workFieldsOf } from '../src/lib/protectedWork.js';

const folder = process.argv[2] || join(homedir(), 'Documents', 'LearningOS Backups');
if (!existsSync(folder)) {
  console.error(`No folder at: ${folder}\nGive the backup folder as the first argument.`);
  process.exit(2);
}

// Platform files (learningos-migration-…) form one series; each school that keeps
// its own database (learningos-school-<database>-…) forms its own series.
const all = readdirSync(folder)
  .filter((n) => /^learningos-(migration|school)-.*\.json$/.test(n) && !n.includes('-latest'))
  .map((name) => {
    try {
      const d = JSON.parse(readFileSync(join(folder, name), 'utf8'));
      const group = d.kind === 'learningos-own-school-database' ? d.database : 'platform';
      const tables = group === 'platform'
        ? d.tables
        : Object.fromEntries(Object.entries(d.tables || {}).map(([k, v]) => [`${d.database}::${k}`, v]));
      return { name, group, at: d.exportedAt || '', d: { tables } };
    } catch {
      return null;
    }
  })
  .filter((f) => f && f.d?.tables)
  .sort((a, b) => a.at.localeCompare(b.at));
const series = new Map();
for (const f of all) {
  if (!series.has(f.group)) series.set(f.group, []);
  series.get(f.group).push(f);
}

const out = [];
const say = (s = '') => out.push(s);
const nameOf = (r) => r.skillTitle || r.title || r.name || r.promptId || r.slotId || r.date || '';

say(`LearningOS backup comparison — ${new Date().toLocaleString()}`);
say(`Folder: ${folder}`);
for (const [group, list] of series) {
  say(`${group === 'platform' ? 'Platform backups' : `School "${group}"`}: ${list.length} files (${list[0].at.slice(0, 10)} to ${list[list.length - 1].at.slice(0, 10)})`);
}
say('');

let workLost = 0;
let planned = 0;
for (const list of series.values()) for (let i = 1; i < list.length; i++) {
  const a = list[i - 1];
  const b = list[i];
  for (const [table, rowsA] of Object.entries(a.d.tables)) {
    const rowsB = b.d.tables[table] || [];
    if (!Array.isArray(rowsA)) continue;
    const idsB = new Set(rowsB.map((r) => JSON.stringify(r?.id ?? r?.key ?? r?.lessonId ?? r?.date)));
    const gone = rowsA.filter((r) => !idsB.has(JSON.stringify(r?.id ?? r?.key ?? r?.lessonId ?? r?.date)));
    if (gone.length === 0) continue;
    say(`${table}: ${rowsA.length} -> ${rowsB.length} rows between ${a.at.slice(0, 16)} and ${b.at.slice(0, 16)}`);
    for (const r of gone) {
      const fields = workFieldsOf(r);
      if (fields.length) workLost += 1;
      else planned += 1;
      say(`   ${fields.length ? 'WORK LOST ' : 'no work   '} ${String(nameOf(r)).slice(0, 60)}${fields.length ? `  [${fields.join(', ')}]` : ''}`);
    }
    say('');
  }
}

say('Summary');
say(`  Rows that carried work and disappeared: ${workLost}`);
say(`  Rows with no work in them that were removed: ${planned}`);
say(workLost ? '  ACTION: restore from the backup dated just before the drop (Import -> From a file), or send this report.' : '  Nothing a learner did has gone missing in this period.');

const text = out.join('\n');
console.log(text);
const now = new Date();
const stamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
try {
  writeFileSync(join(folder, `backup-compare-${stamp}.txt`), text);
} catch { /* printing is enough */ }
process.exit(workLost ? 1 : 0);
