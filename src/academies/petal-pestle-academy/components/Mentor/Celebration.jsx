import { useEffect, useMemo, useRef } from 'react';
import { CELEBRATION_STYLE, marigoldPassLine } from '../../lib/celebration.js';
import { sayMessage } from '../../lib/marigoldVoice.js';
import { playCelebration } from '../../lib/bell.js';

/**
 * Confetti and a chime when a test lands in got-it (Dec 4 2026).
 *
 * `kind` is what celebrationFor() in lib/celebration.js decided: 'pass', or
 * 'comeback' for a re-take that came back to pass. A comeback is bigger AND
 * different: more pieces, gold, a longer five-note chime, and a sunflower
 * that grows in the middle of the screen with its own words. An ordinary pass
 * is a light shower and a small "Got it!" — so the two can never be confused.
 *
 * Dec 28 2026 (owner): every pass celebrates now. 'pass' (70–89%) is the light
 * shower, 'star' (90%+) a bigger one, and a comeback is FIREWORKS: pieces burst
 * out from points across the screen. Dr. Marigold says what she did and the
 * petals it earned (marigoldPassLine), on screen and out loud.
 *
 * Animated with the Web Animations API, so it needs no stylesheet. A child
 * whose computer asks for reduced motion gets the words and the sound, with
 * no falling pieces.
 */
export function Celebration({ kind, title = '', onDone }) {
  const style = CELEBRATION_STYLE[kind] || null;
  const layer = useRef(null);
  const reduced =
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  // Pieces are decided once, so a re-render does not throw new confetti.
  const line = marigoldPassLine(kind, title);
  // Fireworks: each piece belongs to one of five bursts and flies outward from it.
  const BURSTS = [
    [20, 30, 0],
    [75, 25, 0.5],
    [50, 18, 1.0],
    [30, 45, 1.5],
    [70, 42, 2.0]
  ];
  const pieces = useMemo(() => {
    if (!style || reduced) return [];
    return Array.from({ length: style.pieces }, (_, i) => {
      const burst = style.fireworks ? BURSTS[i % BURSTS.length] : null;
      const angle = Math.random() * Math.PI * 2;
      const reach = 90 + Math.random() * 140;
      return {
        id: i,
        left: burst ? burst[0] : Math.random() * 100,
        top: burst ? burst[1] : 0,
        size: 6 + Math.random() * (kind === 'comeback' ? 10 : kind === 'star' ? 8 : 6),
        color: style.colors[i % style.colors.length],
        delay: burst ? burst[2] + Math.random() * 0.1 : Math.random() * 0.6,
        drift: burst ? Math.cos(angle) * reach : (Math.random() - 0.5) * 220,
        rise: burst ? Math.sin(angle) * reach : 0,
        spin: (Math.random() - 0.5) * 1080,
        round: burst ? true : Math.random() < 0.35
      };
    });
  }, [kind]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!style) return undefined;
    playCelebration(style.notes, { volume: kind === 'comeback' ? 0.45 : 0.3 });
    if (line) sayMessage([line]);
    const els = layer.current ? [...layer.current.querySelectorAll('[data-piece]')] : [];
    const h = typeof window !== 'undefined' ? window.innerHeight : 800;
    els.forEach((el, i) => {
      const p = pieces[i];
      if (!p || !el.animate) return;
      if (style.fireworks) {
        el.animate(
          [
            { transform: 'translate(0, 0) scale(0.4)', opacity: 1 },
            { transform: `translate(${p.drift}px, ${p.rise}px) scale(1)`, opacity: 1, offset: 0.45 },
            { transform: `translate(${p.drift * 1.15}px, ${p.rise + 160}px) scale(0.8)`, opacity: 0 }
          ],
          { duration: 1600, delay: p.delay * 1000, easing: 'cubic-bezier(.15,.7,.35,1)', fill: 'both' }
        );
        return;
      }
      el.animate(
        [
          { transform: 'translate(0, -40px) rotate(0deg)', opacity: 1 },
          { transform: `translate(${p.drift}px, ${h + 40}px) rotate(${p.spin}deg)`, opacity: 0.9 }
        ],
        { duration: style.seconds * 1000, delay: p.delay * 1000, easing: 'cubic-bezier(.2,.6,.4,1)', fill: 'forwards' }
      );
    });
    const flower = layer.current?.querySelector('[data-bloom]');
    flower?.animate?.(
      [
        { transform: 'scale(0.2) rotate(-30deg)', opacity: 0 },
        { transform: 'scale(1.15) rotate(8deg)', opacity: 1, offset: 0.6 },
        { transform: 'scale(1) rotate(0deg)', opacity: 1 }
      ],
      { duration: 1100, easing: 'ease-out', fill: 'forwards' }
    );
    const t = setTimeout(() => onDone?.(), (style.seconds + 0.8) * 1000);
    return () => clearTimeout(t);
  }, [kind]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!style) return null;

  return (
    <div
      ref={layer}
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      role="status"
      aria-live="polite"
      data-celebration={kind}
    >
      {pieces.map((p) => (
        <span
          key={p.id}
          data-piece
          style={{
            position: 'absolute',
            top: `${p.top}%`,
            left: `${p.left}%`,
            width: p.size,
            height: p.round ? p.size : p.size * 0.45,
            background: p.color,
            borderRadius: p.round ? '50%' : 2
          }}
        />
      ))}

      {kind === 'comeback' ? (
        <div className="absolute inset-x-0 top-1/4 flex flex-col items-center text-center">
          <span data-bloom style={{ fontSize: 96, lineHeight: 1, opacity: reduced ? 1 : 0 }}>
            🌻
          </span>
          <p className="mt-3 rounded-full border-2 border-gold-500 bg-white/95 px-6 py-2 font-display text-2xl text-ink-900 shadow-lift">
            {style.title}
          </p>
          <p className="mt-2 rounded-full bg-white/90 px-4 py-1 text-sm font-700 text-ink-700">
            You went back, read again, and it grew.
          </p>
          {line && <MarigoldLine text={line} />}
        </div>
      ) : (
        <div className="absolute inset-x-0 top-6 flex flex-col items-center">
          <p
            className={`rounded-full border-2 bg-white/95 px-5 py-1.5 font-display text-ink-900 shadow-petal ${kind === 'star' ? 'border-gold-500 text-2xl' : 'border-sage-500 text-xl'}`}
          >
            {kind === 'star' ? '🌟' : '🌼'} {style.title}
          </p>
          {line && <MarigoldLine text={line} />}
        </div>
      )}
    </div>
  );
}

/** Dr. Marigold's words under the title: what she did, and the petals. */
function MarigoldLine({ text }) {
  return (
    <p className="mx-4 mt-3 max-w-md rounded-petal border-2 border-lavender-300 bg-white/95 px-4 py-2 text-center text-sm text-ink-900 shadow-petal" data-marigold-pass>
      <span className="font-700">Dr. Marigold:</span> {text}
    </p>
  );
}

export default Celebration;
