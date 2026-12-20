import { useCallback, useRef, useState } from 'react';
import { addTypingTime } from '../../lib/ownWords.js';

/**
 * Paste blocked + typing clock for one writing box. (Dec 20, 2026.)
 * See lib/ownWords.js for why. The clock survives a reload on this computer
 * (localStorage, keyed per box) and resets when the work is saved for good.
 *
 *   const own = useOwnWords('journal:' + prompt.id);
 *   <textarea {...own.boxProps} onChange={(e) => { own.typed(); ... }} />
 *   {own.notice && <p>{own.notice}</p>}
 *   save(..., { typingMs: own.typingMs(), pasteBlocked: own.pasteBlocked() })
 */
const STORE = 'learningos:ownWords:';

function load(key) {
  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(STORE + key) : null;
    const v = raw ? JSON.parse(raw) : null;
    return { ms: Number(v?.ms) || 0, lastAt: 0, pasteBlocked: Number(v?.pasteBlocked) || 0 };
  } catch {
    return { ms: 0, lastAt: 0, pasteBlocked: 0 };
  }
}

function keep(key, clock) {
  try {
    localStorage.setItem(STORE + key, JSON.stringify({ ms: clock.ms, pasteBlocked: clock.pasteBlocked }));
  } catch { /* private mode: the clock still runs for this visit */ }
}

export const PASTE_BLOCKED_NOTICE =
  'Pasting is turned off here. Type it in your own words. You can paste quotes into your research notes.';

export function useOwnWords(key, { startMs = 0 } = {}) {
  const clock = useRef(null);
  if (clock.current === null || clock.current.key !== key) {
    // The larger of this computer's clock and what the record already holds,
    // so time typed on the other computer is not lost when he moves.
    const local = load(key);
    clock.current = { key, ...local, ms: Math.max(local.ms, Number(startMs) || 0) };
  }
  const [notice, setNotice] = useState('');

  const typed = useCallback(() => {
    const next = addTypingTime(clock.current, Date.now());
    clock.current = { ...clock.current, ...next };
    keep(key, clock.current);
  }, [key]);

  const refuse = useCallback((e) => {
    e.preventDefault();
    clock.current = { ...clock.current, pasteBlocked: clock.current.pasteBlocked + 1 };
    keep(key, clock.current);
    setNotice(PASTE_BLOCKED_NOTICE);
  }, [key]);

  const reset = useCallback(() => {
    clock.current = { key, ms: 0, lastAt: 0, pasteBlocked: 0 };
    try { localStorage.removeItem(STORE + key); } catch { /* nothing to clear */ }
    setNotice('');
  }, [key]);

  return {
    boxProps: { onPaste: refuse, onDrop: refuse },
    typed,
    notice,
    typingMs: () => Math.round(clock.current.ms),
    pasteBlocked: () => clock.current.pasteBlocked,
    reset
  };
}
