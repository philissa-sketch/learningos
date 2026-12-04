import { useEffect, useRef, useState } from 'react';
import { useAppStore } from '../../store/useAppStore.js';
import { seedArrivals, landingFor } from '../../lib/celebration.js';

/**
 * Golden seeds flying into her seed count (Dec 4 2026).
 *
 * Mounted once, beside the menu. It watches the ledger: whenever new seeds
 * ARRIVE (seedArrivals in lib/celebration.js — earned or granted, never a
 * spend or a save), a handful of 🌟 fly from the middle of the screen into the
 * 🌟 count in the menu, which then gives a little bounce, and a "+9 Golden
 * Seeds" note shows for a moment.
 *
 * A re-take that just came back to pass (lastCelebration 'comeback') makes it
 * a big landing: more seeds, a wider arc, and different words. The NUMBER of
 * seeds is never bigger for passing — seeds pay for sitting, not the score.
 *
 * Seeds already in the ledger when the app opens are not celebrated; only
 * ones that arrive while she is here.
 */
export function SeedsLanding() {
  const ledger = useAppStore((s) => s.ledger);
  const seen = useRef(null);
  const [landing, setLanding] = useState(null);
  const layer = useRef(null);

  useEffect(() => {
    if (seen.current === null) {
      // First look: everything already there counts as seen.
      seen.current = new Set((ledger || []).map((e) => e.entryId));
      return;
    }
    const arrivals = seedArrivals(seen.current, ledger);
    for (const e of ledger || []) seen.current.add(e.entryId);
    const l = landingFor(arrivals, useAppStore.getState().lastCelebration);
    if (l) setLanding({ ...l, key: Date.now() });
  }, [ledger]);

  useEffect(() => {
    if (!landing) return undefined;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const target = document.querySelector('[data-seed-counter]');
    const to = target?.getBoundingClientRect();
    const tx = to ? to.left + to.width / 2 : window.innerWidth - 80;
    const ty = to ? to.top + to.height / 2 : 24;
    const sx = window.innerWidth / 2;
    const sy = window.innerHeight * (landing.big ? 0.45 : 0.6);
    const seeds = layer.current ? [...layer.current.querySelectorAll('[data-seed]')] : [];
    let lastEnd = 0;
    seeds.forEach((el, i) => {
      if (reduced || !el.animate) return;
      const spread = landing.big ? 260 : 120;
      const midX = sx + (Math.random() - 0.5) * spread;
      const midY = sy - (landing.big ? 160 : 80) - Math.random() * 60;
      const delay = i * (landing.big ? 70 : 90);
      const duration = landing.big ? 1300 : 1000;
      lastEnd = Math.max(lastEnd, delay + duration);
      el.animate(
        [
          { transform: `translate(${sx}px, ${sy}px) scale(${landing.big ? 1.6 : 1.1})`, opacity: 0 },
          { transform: `translate(${midX}px, ${midY}px) scale(${landing.big ? 1.4 : 1})`, opacity: 1, offset: 0.35 },
          { transform: `translate(${tx}px, ${ty}px) scale(0.5)`, opacity: 0.9 }
        ],
        { duration, delay, easing: 'cubic-bezier(.3,.1,.3,1)', fill: 'forwards' }
      );
    });
    const bounce = setTimeout(() => {
      target?.animate?.(
        [{ transform: 'scale(1)' }, { transform: `scale(${landing.big ? 1.6 : 1.3})` }, { transform: 'scale(1)' }],
        { duration: 450, easing: 'ease-out' }
      );
    }, reduced ? 0 : lastEnd);
    const clear = setTimeout(() => setLanding(null), (reduced ? 1500 : lastEnd) + 1600);
    return () => {
      clearTimeout(bounce);
      clearTimeout(clear);
    };
  }, [landing]);

  if (!landing) return null;

  return (
    <div
      key={landing.key}
      ref={layer}
      className="pointer-events-none fixed inset-0 z-50"
      role="status"
      aria-live="polite"
      data-seeds-landing={landing.big ? 'big' : 'small'}
    >
      {Array.from({ length: landing.seeds }, (_, i) => (
        <span
          key={i}
          data-seed
          style={{ position: 'absolute', top: 0, left: 0, fontSize: landing.big ? 30 : 22, opacity: 0 }}
        >
          🌟
        </span>
      ))}
      <div className={`absolute inset-x-0 flex justify-center ${landing.big ? 'top-[38%]' : 'top-[62%]'}`}>
        <p
          className={`rounded-full border-2 bg-white/95 px-5 py-1.5 font-display text-ink-900 shadow-petal ${
            landing.big ? 'border-gold-500 text-2xl' : 'border-gold-300 text-lg'
          }`}
        >
          {landing.big
            ? `+${landing.amount} Golden Seeds — and what a comeback!`
            : `+${landing.amount} Golden Seed${landing.amount === 1 ? '' : 's'}`}
        </p>
      </div>
    </div>
  );
}

export default SeedsLanding;
