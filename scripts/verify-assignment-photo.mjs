// ---------------------------------------------------------------------------
// BUILD PHOTOS TRAVEL WITH THE WORK. Run: node scripts/verify-assignment-photo.mjs
//
// Dec 20, 2026: the parent could not see the pictures of his builds on her
// computer. Build assignments only held a Drive link, and backups turned any
// picture into `{}`. This holds the fix:
//   - a build assignment can hold a photo FILE (attachAssignmentPhoto)
//   - the progress export encodes it; the import decodes and merges it
//   - backups encode every picture and restores decode them
//   - his card has the Add photo button; her grading view shows the photo
// ---------------------------------------------------------------------------
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => fs.readFileSync(path.join(REPO, rel), 'utf8');
const B = await import(pathToFileURL(path.join(REPO, 'src/lib/blobTransfer.js')).href);

let passed = 0;
const failures = [];
function ok(cond, label) {
  if (cond) { passed += 1; console.log('PASS  ' + label); }
  else { failures.push(label); console.log('FAIL  ' + label); }
}

// Round trip a picture through the backup helpers.
const png = new Blob([new Uint8Array([137, 80, 78, 71, 1, 2, 3])], { type: 'image/png' });
const rows = [{ id: 'a1', photoFile: png, photoName: 'rocket.png' }, { id: 'a2', title: 'no photo' }];
const encoded = await B.encodeAnyBlobs(rows);
const asJson = JSON.parse(JSON.stringify(encoded));
ok(asJson[0].photoFile && Object.keys(asJson[0].photoFile).length > 0, 'a picture survives JSON (not `{}`)');
const decoded = B.decodeAnyBlobs(asJson);
ok(decoded[0].photoFile instanceof Blob && decoded[0].photoFile.size === png.size, 'the picture comes back the same size');
ok(decoded[0].photoFile.type === 'image/png', 'the picture keeps its type');
ok(decoded[1].title === 'no photo' && !decoded[1].photoFile, 'rows without pictures are untouched');
ok(B.encodeAnyBlobs([]) !== undefined, 'empty tables are fine');

const store = read('src/store/useAppStore.js');
ok(/attachAssignmentPhoto\s*\(/.test(store), 'store can attach a photo to an assignment');
ok(/academicAssignments\s*=\s*await encodeBlobFields\(exportPayload\.academicAssignments, \['photoFile'\]\)/.test(store), 'progress export encodes build photos');
ok(/decodeBlobFields\(importedData\.academicAssignments \|\| \[\], \['photoFile'\]\)/.test(store), 'progress import decodes build photos');
const pc = store.slice(store.indexOf('function photoChanges'), store.indexOf('function photoChanges') + 1500);
ok(/photoFile/.test(pc), 'the merge copies the photo file, not only the link');

const backup = read('src/lib/fullBackup.js');
ok((backup.match(/encodeAnyBlobs\(/g) || []).length >= 2, 'both backup readers encode pictures');
ok(/decodeAnyBlobs\(parsed\.tables/.test(backup), 'school restore decodes pictures');
ok(/decodeAnyBlobs\(rows\)/.test(read('src/lib/migrationFile.js')), 'full restore decodes pictures');

const photo = read('src/components/Academic/BuildPhotoLink.jsx');
ok(/export function BuildPhotoFile/.test(photo) && /accept="image\/\*"/.test(photo), 'Add photo button exists');
ok(/BuildPhotoFile/.test(read('src/components/Academic/AcademicAssignmentsView.jsx')), 'his build card shows Add photo');
ok(/AssignmentPhotoThumb/.test(read('src/components/Academic/AssignmentFormatPicker.jsx')), 'her grading view shows the photo');

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) process.exit(1);
