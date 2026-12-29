// ---------------------------------------------------------------------------
// check-greenhouse-more.mjs — more for the greenhouse (Dec 28 2026, owner: "add
// more to the greenhouse? clothing hair styles etc for the avatar, give the
// avatar the ability to move around the greenhouse").
//
//   1. Every hair and clothing item in the Market is actually drawn on her
//      (a renderer branch in HerbalistAvatar.jsx), so nothing she buys is
//      invisible.
//   2. Every place in the Market has a drawing (PlaceScene.jsx).
//   3. She can walk: the room is wrapped in WalkStage, where she stands is
//      saved, kept inside the scene, and she can only go to places she owns.
//
// Run: node checks/check-greenhouse-more.mjs [--self-test]
// ---------------------------------------------------------------------------
import { readFileSync, mkdtempSync, cpSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const arg = process.argv.find((a) => a.startsWith('--root='));
const root = arg ? arg.slice(7) : join(here, '..');

if (process.argv.includes('--self-test')) {
  const bugs = [
    ['a hair style is not drawn', 'components/Rewards/HerbalistAvatar.jsx', (s) => s.replace("if (item === 'av-locs') {", "if (item === 'av-locs-x') {")],
    ['an outfit is not drawn', 'components/Rewards/HerbalistAvatar.jsx', (s) => s.replace("if (item === 'av-hoodie') {", "if (item === 'av-hoodie-x') {")],
    ['a place has no drawing', 'components/Rewards/PlaceScene.jsx', (s) => s.replace("  'pl-forest': Forest,\n", '')],
    ['no walking in the room', 'components/Rewards/GreenhouseView.jsx', (s) => s.replace('<WalkStage>', '<div>').replace('</WalkStage>', '</div>')],
    ['walk not saved', 'store/useAppStore.js', (s) => s.replace("await writeMeta('walkState', next);", '')],
    ['can visit a place not bought', 'store/useAppStore.js', (s) => s.replace("if (next.place && !get().unlockedItems.includes(next.place)) next.place = null;", '')]
  ];
  let ok = true;
  for (const [name, file, f] of bugs) {
    const d = mkdtempSync(join(tmpdir(), 'ghm-'));
    cpSync(join(here, '..'), d, { recursive: true });
    const p = join(d, file);
    const a = readFileSync(p, 'utf8');
    const b = f(a);
    if (a === b) {
      console.log('CANNOT apply:', name);
      ok = false;
      continue;
    }
    writeFileSync(p, b);
    const r = spawnSync(process.execPath, [join(d, 'checks', 'check-greenhouse-more.mjs'), `--root=${d}`], { encoding: 'utf8' });
    const caught = r.status !== 0;
    console.log(`${caught ? 'caught' : 'MISSED'}  ${name}`);
    if (!caught) ok = false;
  }
  console.log(ok ? `\nAll ${bugs.length} bugs caught.` : '\nSome bugs were missed.');
  process.exit(ok ? 0 : 1);
}

const fails = [];
const ok = (c, m) => {
  if (!c) fails.push(m);
};
const src = (p) => readFileSync(join(root, p), 'utf8');
const cat = await import(pathToFileURL(join(root, 'data/rewards/petalCatalog.js')).href);

const avatar = src('components/Rewards/HerbalistAvatar.jsx');
// Items drawn by a slot that needs no per-item branch.
const GENERIC = new Set(['av-gloves', 'av-hat', 'av-boots', 'av-clogs', 'av-crown', 'av-satchel', 'av-glasses', 'av-belt', 'av-stethoscope', 'av-scarf', 'av-braids', 'av-coat', 'av-cloak', 'av-apron-canvas', 'av-apron-linen', 'av-apron-floral']);
for (const it of cat.APRON_ITEMS.filter((i) => i.slot === 'hair' || i.slot === 'body')) {
  if (GENERIC.has(it.id)) continue;
  ok(avatar.includes(`item === '${it.id}'`), `${it.name} (${it.id}) is drawn on her`);
}
ok(cat.APRON_ITEMS.filter((i) => i.slot === 'hair').length >= 7, 'at least 7 hair styles in the Market');
ok(cat.APRON_ITEMS.filter((i) => i.slot === 'body').length >= 9, 'at least 9 outfits in the Market');

const placeSrc = src('components/Rewards/PlaceScene.jsx');
ok(cat.PLACE_ITEMS.length >= 4, 'at least 4 new places in the Market');
for (const p of cat.PLACE_ITEMS) ok(new RegExp(`'${p.id}': [A-Z]`).test(placeSrc), `${p.name} has a drawing`);
ok(cat.PETAL_CATEGORIES.some((c) => c.id === 'places' && c.items === cat.PLACE_ITEMS), 'New Places is a Market category');

const view = src('components/Rewards/GreenhouseView.jsx');
ok(/<WalkStage>/.test(view) && /<PlacePicker \/>/.test(view), 'the room has walking and a place picker');
const store = src('store/useAppStore.js');
ok(/async setWalkState\(patch\)/.test(store) && /await writeMeta\('walkState', next\);/.test(store), 'where she stands is saved');
ok(/if \(next\.place && !get\(\)\.unlockedItems\.includes\(next\.place\)\) next\.place = null;/.test(store), 'she can only go to places she owns');
ok(/next\.x = Math\.max\(8, Math\.min\(92/.test(store) && /next\.y = Math\.max\(58, Math\.min\(92/.test(store), 'she stays inside the scene');
ok(/readMeta\('walkState', null\)/.test(store), 'where she stood comes back next time');

if (fails.length) {
  for (const f of fails) console.log('FAIL ', f);
  process.exit(1);
}
console.log('PASS: every new hair style, outfit and place is drawn; she can walk, it is saved, and she only goes where she owns.');
