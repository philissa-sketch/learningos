/**
 * ---- THE RECYCLE BIN ----  (Dec 20, 2026)
 *
 * Every row that an automatic repair deletes (lib/protectedWork.js) is copied
 * here first, with what deleted it and when. So a clean-up that turns out to
 * be wrong can be undone from a file instead of being gone.
 *
 * Its own small database, deliberately NOT named with DB_PREFIX: a restore
 * from a backup file must never fail on a database the Academy registry does
 * not know. The auto-backup writes its contents to its own file,
 * learningos-recycle-bin.json, in the backup folder (lib/autoBackup.js).
 *
 * Keeps the newest MAX_ENTRIES. Never throws: if storage is unavailable the
 * delete still goes ahead, because protectedWork.js has already refused to
 * delete anything that carries work.
 */
export const RECYCLE_DB = 'LearningOS-recycle-bin';
export const MAX_ENTRIES = 2000;

let memoryBin = null;
/** Test hook. Never called by the app. */
export function __useMemoryRecycleBinForTest() {
  memoryBin = [];
}

function open() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(RECYCLE_DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore('entries', { keyPath: 'seq', autoIncrement: true });
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function available() {
  return memoryBin != null || typeof indexedDB !== 'undefined';
}

/** @param {Array<{label, table, row}>} items */
export async function addToRecycleBin(items) {
  if (!items?.length || !available()) return;
  const at = new Date().toISOString();
  const entries = items.map((i) => ({ at, label: i.label || '', table: i.table || '', row: i.row }));
  if (memoryBin) {
    memoryBin.push(...entries);
    if (memoryBin.length > MAX_ENTRIES) memoryBin.splice(0, memoryBin.length - MAX_ENTRIES);
    return;
  }
  try {
    const db = await open();
    try {
      await new Promise((resolve, reject) => {
        const tx = db.transaction('entries', 'readwrite');
        const store = tx.objectStore('entries');
        for (const e of entries) store.add(e);
        const countReq = store.count();
        countReq.onsuccess = () => {
          const extra = countReq.result - MAX_ENTRIES;
          if (extra <= 0) return;
          let removed = 0;
          store.openCursor().onsuccess = (ev) => {
            const cur = ev.target.result;
            if (!cur || removed >= extra) return;
            cur.delete();
            removed += 1;
            cur.continue();
          };
        };
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
    } finally {
      db.close();
    }
  } catch {
    /* advisory: the guard has already kept anything that carries work */
  }
}

/** Every entry, oldest first. */
export async function readRecycleBin() {
  if (memoryBin) return [...memoryBin];
  if (!available()) return [];
  try {
    const db = await open();
    try {
      return await new Promise((resolve, reject) => {
        const req = db.transaction('entries', 'readonly').objectStore('entries').getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });
    } finally {
      db.close();
    }
  } catch {
    return [];
  }
}
