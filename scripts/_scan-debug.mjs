import fs from 'node:fs';
import path from 'node:path';
import { parse } from '../node_modules/@babel/parser/lib/index.js';
const REPO = process.cwd();
function walk(dir, out=[]) {
  for (const e of fs.readdirSync(dir, {withFileTypes:true})) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name==='node_modules'||e.name.startsWith('.')) continue; walk(full,out); }
    else if (/\.(jsx?|mjs)$/.test(e.name)) out.push(full);
  }
  return out;
}
const files = walk(REPO);
const log = fs.openSync('/tmp/scan-progress.log', 'w');
fs.writeSync(log, 'files: ' + files.length + '\n');
let i=0;
for (const f of files) {
  i++;
  fs.writeSync(log, i + ' ' + path.relative(REPO,f) + '\n');
  try { parse(fs.readFileSync(f,'utf8'), {sourceType:'module', plugins:['jsx'], errorRecovery:true}); }
  catch(e){}
}
fs.writeSync(log, 'DONE ' + i + '\n');
