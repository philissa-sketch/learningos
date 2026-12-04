import { useEffect } from 'react';
import { MarigoldAvatar } from './MarigoldAvatar.jsx';
import { MARIGOLD } from '../../lib/marigold.js';
import { sayMessage } from '../../lib/marigoldVoice.js';

/**
 * Dr. Marigold's line under a right answer (Dec 4 2026). The line comes from
 * lib/praise.js — a shared deck, so no line repeats until all have been used.
 *
 * `speak` says it out loud through the same voice rules as MarigoldMessage
 * (lib/marigoldVoice.js: the Grown-Up Corner switch, no repeats within a
 * minute). Screens pass it only for an answer she has JUST given, so a results
 * page with eight right answers shows eight lines but does not read eight
 * lines aloud.
 */
export function MarigoldPraise({ line, speak = false }) {
  useEffect(() => {
    if (speak && line) sayMessage([line]);
  }, [speak, line]);
  if (!line) return null;
  return (
    <p className="mt-2 flex items-center gap-2 text-sm text-ink-900" data-marigold-praise>
      <MarigoldAvatar size={24} className="flex-none" />
      <span>
        <span className="italic">{line}</span>{' '}
        <span className="whitespace-nowrap text-[0.68rem] font-700 text-ink-500">— {MARIGOLD.name}</span>
      </span>
    </p>
  );
}

export default MarigoldPraise;
