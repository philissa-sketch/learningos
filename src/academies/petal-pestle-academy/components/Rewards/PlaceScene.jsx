// ---------------------------------------------------------------------------
// PLACES SHE CAN WALK TO, AND WALKING — Dec 28 2026.
//
// The owner: "give the avatar the ability to move around the greenhouse" and
// "new places". Her avatar stands ON the scene and walks where she taps (or
// with the arrow buttons). Where she stands is saved (store.walkState), so she
// is where she left herself next time.
//
// Each place is a simple drawn backdrop (same 1600×900 box as the greenhouse).
// The avatar is laid over it in HTML so the same drawn girl, with everything
// she wears, is used everywhere.
// ---------------------------------------------------------------------------
import { useRef } from 'react';
import { useAppStore } from '../../store/useAppStore.js';
import { HerbalistAvatar } from './HerbalistAvatar.jsx';

function Sky({ top = '#BFE3F2', bottom = '#EAF6FB' }) {
  return (
    <>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#sky)" />
    </>
  );
}

function HerbGarden() {
  return (
    <>
      <Sky />
      <circle cx="1350" cy="140" r="70" fill="#F9D867" />
      <rect y="470" width="1600" height="430" fill="#9CC77C" />
      <path d="M0 470 q400 -40 800 0 t800 0 V900 H0 Z" fill="#8DBB6C" />
      {[560, 660, 770].map((y, r) => (
        <g key={y}>
          <rect x="120" y={y} width="1360" height="46" rx="20" fill="#8A6142" />
          {Array.from({ length: 13 }, (_, i) => (
            <g key={i} transform={`translate(${170 + i * 105} ${y + 4})`}>
              <ellipse cx="0" cy="0" rx="26" ry="22" fill={['#4E8A47', '#6AA35B', '#8B7BC9'][r]} />
              {r === 2 && <circle cx="0" cy="-16" r="6" fill="#B49CE0" />}
            </g>
          ))}
        </g>
      ))}
      <rect x="40" y="380" width="14" height="120" fill="#7A5A3C" />
      <rect x="10" y="360" width="80" height="40" rx="6" fill="#F4EFE6" stroke="#7A5A3C" strokeWidth="4" />
      <text x="50" y="387" fontSize="20" textAnchor="middle" fill="#4F3A28" fontFamily="sans-serif">HERBS</text>
    </>
  );
}

function Pond() {
  return (
    <>
      <Sky top="#CDE7F0" />
      <rect y="440" width="1600" height="460" fill="#A9CF8A" />
      <ellipse cx="800" cy="640" rx="520" ry="150" fill="#5FA3C4" />
      <ellipse cx="800" cy="630" rx="480" ry="125" fill="#78B8D6" />
      {[[620, 620], [900, 670], [1060, 600], [760, 700]].map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx="46" ry="18" fill="#4E8A47" />
          {i === 1 && <circle cx={x + 10} cy={y - 18} r="14" fill="#E88AA0" />}
        </g>
      ))}
      <g transform="translate(1060 586)">
        <ellipse cx="0" cy="0" rx="22" ry="14" fill="#6AA35B" />
        <circle cx="-9" cy="-12" r="6" fill="#6AA35B" />
        <circle cx="9" cy="-12" r="6" fill="#6AA35B" />
        <circle cx="-9" cy="-13" r="2.5" fill="#1E1512" />
        <circle cx="9" cy="-13" r="2.5" fill="#1E1512" />
      </g>
      {[260, 300, 1320, 1360].map((x) => (
        <g key={x}>
          <path d={`M${x} 620 L${x} 430`} stroke="#5E7A3A" strokeWidth="6" />
          <rect x={x - 8} y="420" width="16" height="50" rx="8" fill="#7A5A3C" />
        </g>
      ))}
    </>
  );
}

function Forest() {
  return (
    <>
      <Sky top="#A9D3C0" bottom="#DCEFE6" />
      <rect y="460" width="1600" height="440" fill="#6E8F4E" />
      <path d="M700 900 Q780 640 820 470 L880 470 Q900 640 1000 900 Z" fill="#B89A6E" />
      {[80, 300, 520, 1100, 1320, 1500].map((x, i) => (
        <g key={x}>
          <rect x={x - 18} y={360 + (i % 2) * 30} width="36" height="200" fill="#6B4A2E" />
          <path d={`M${x} ${110 + (i % 2) * 30} L${x - 120} ${430 + (i % 2) * 30} L${x + 120} ${430 + (i % 2) * 30} Z`} fill={i % 2 ? '#2F6B45' : '#3B7D50'} />
          <path d={`M${x} ${60 + (i % 2) * 30} L${x - 90} ${300 + (i % 2) * 30} L${x + 90} ${300 + (i % 2) * 30} Z`} fill={i % 2 ? '#3B7D50' : '#2F6B45'} />
        </g>
      ))}
      {[[420, 720], [1220, 760], [600, 820]].map(([x, y]) => (
        <g key={x}>
          <rect x={x - 6} y={y - 10} width="12" height="24" fill="#F4EFE6" />
          <path d={`M${x - 26} ${y - 8} q26 -36 52 0 Z`} fill="#D9542B" />
          <circle cx={x - 8} cy={y - 18} r="4" fill="#FFFFFF" />
          <circle cx={x + 10} cy={y - 14} r="3" fill="#FFFFFF" />
        </g>
      ))}
    </>
  );
}

function Shop({ name }) {
  return (
    <>
      <rect width="1600" height="900" fill="#F4E6D4" />
      <rect y="560" width="1600" height="340" fill="#C9A27A" />
      {Array.from({ length: 16 }, (_, i) => (
        <path key={i} d={`M${i * 100} 560 L${i * 100} 900`} stroke="#B48C64" strokeWidth="3" />
      ))}
      <rect x="200" y="80" width="1200" height="90" rx="12" fill="#2F5D3E" />
      <text x="800" y="140" fontSize="48" textAnchor="middle" fill="#F6E7CE" fontFamily="Georgia, serif">
        {name ? `${name}’s Apothecary` : 'My Apothecary'}
      </text>
      {[230, 330, 430].map((y) => (
        <g key={y}>
          <rect x="140" y={y} width="1320" height="14" fill="#8A6142" />
          {Array.from({ length: 18 }, (_, i) => (
            <rect key={i} x={170 + i * 72} y={y - 46} width="34" height="46" rx="6" fill={['#7FB3D5', '#D9A82F', '#8E6FC6', '#6AA35B'][(i + y) % 4]} opacity=".85" />
          ))}
        </g>
      ))}
      <rect x="420" y="480" width="760" height="120" rx="10" fill="#8A6142" />
      <rect x="420" y="470" width="760" height="24" rx="8" fill="#A87C55" />
      <rect x="700" y="420" width="80" height="50" rx="6" fill="#C9A227" />
    </>
  );
}

const PLACE_ART = {
  'pl-herb-garden': HerbGarden,
  'pl-pond': Pond,
  'pl-forest': Forest,
  'pl-shop': Shop
};

/** Every place in the catalogue has a drawing (check-greenhouse-more.mjs). */
export const PLACE_IDS = Object.keys(PLACE_ART);

export function PlaceBackdrop({ place, name }) {
  const Art = PLACE_ART[place];
  if (!Art) return null;
  return (
    <svg viewBox="0 0 1600 900" className="block h-auto w-full" role="img" aria-label="A place you can walk around">
      <Art name={name} />
    </svg>
  );
}

const STEP = 7;

/**
 * Her avatar standing on a scene, walking where she taps.
 * `children` is the backdrop (the greenhouse or a place).
 */
export function WalkStage({ children }) {
  const gear = useAppStore((s) => s.equippedGear);
  const walk = useAppStore((s) => s.walkState);
  const setWalk = useAppStore((s) => s.setWalkState);
  const ref = useRef(null);
  const x = walk?.x ?? 50;
  const y = walk?.y ?? 80;
  // Further back (smaller y) she is smaller, the way the room is drawn.
  const scale = 0.55 + ((y - 58) / 34) * 0.45;
  const facingLeft = Boolean(walk?.facingLeft);

  function tap(e) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const nx = ((e.clientX - r.left) / r.width) * 100;
    const ny = ((e.clientY - r.top) / r.height) * 100;
    setWalk({ x: nx, y: ny, facingLeft: nx < x });
  }
  const move = (dx, dy) => setWalk({ x: x + dx, y: y + dy, facingLeft: dx < 0 ? true : dx > 0 ? false : facingLeft });

  return (
    <div data-walk-stage>
      <div ref={ref} onClick={tap} className="relative cursor-pointer select-none" role="presentation">
        {children}
        <div
          className="pointer-events-none absolute transition-all duration-700 ease-in-out"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            transform: `translate(-50%, -100%) scale(${scale}) ${facingLeft ? 'scaleX(-1)' : ''}`,
            transformOrigin: 'bottom center',
            width: '18%'
          }}
        >
          <HerbalistAvatar gear={gear} size={220} className="h-auto w-full" />
        </div>
      </div>
      <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5" aria-label="Walk">
        <span className="text-xs text-ink-500">Tap anywhere to walk there, or use</span>
        {[
          ['◀', -STEP, 0, 'Walk left'],
          ['▲', 0, -STEP / 2, 'Walk back'],
          ['▼', 0, STEP / 2, 'Walk forward'],
          ['▶', STEP, 0, 'Walk right']
        ].map(([label, dx, dy, aria]) => (
          <button
            key={aria}
            type="button"
            aria-label={aria}
            onClick={() => move(dx, dy)}
            className="h-8 w-8 rounded-full border border-cream-300 bg-white text-sm font-700 text-ink-700 hover:border-sage-500"
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
