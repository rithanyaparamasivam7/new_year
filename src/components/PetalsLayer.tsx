import { useMemo } from 'react';

interface PetalsLayerProps {
  count?: number;
  palette?: string[];
  className?: string;
}

const DEFAULT_PALETTE = ['#D81E5B', '#E8896B', '#F4A6B8', '#FFF8F0'];

export default function PetalsLayer({
  count = 12,
  palette = DEFAULT_PALETTE,
  className = '',
}: PetalsLayerProps) {
  const petals = useMemo(() => {
    const safeCount = Math.min(count, 16);
    return Array.from({ length: safeCount }, (_, i) => {
      const seed = (i * 9301 + 49297) % 233280;
      const rand = seed / 233280;
      const left = ((i + 0.5) / safeCount) * 94 + (rand - 0.5) * 8;
      const dur = 10 + (i % 5) * 2.4;
      const delay = -(i * 1.45);
      const sway = (i % 2 === 0 ? 1 : -1) * (22 + (i % 4) * 14);
      const size = 11 + (i % 4) * 3.5;
      const color = palette[i % palette.length];
      return { id: i, left, dur, delay, sway, size, color };
    });
  }, [count, palette]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {petals.map((p) => (
        <svg
          key={p.id}
          width={p.size}
          height={p.size * 1.25}
          viewBox="0 0 20 26"
          fill="none"
          className="falling-petal absolute top-0"
          style={
            {
              left: `${Math.max(2, Math.min(96, p.left))}%`,
              '--dur': `${p.dur}s`,
              '--delay': `${p.delay}s`,
              '--sway': `${p.sway}px`,
            } as React.CSSProperties
          }
        >
          <path
            d="M10 1 C16 5, 19 13, 14 21 C12 24, 8 24, 6 21 C1 13, 4 5, 10 1 Z"
            fill={p.color}
            fillOpacity="0.82"
          />
          <path
            d="M10 4 L10 20"
            stroke="#FFF8F0"
            strokeOpacity="0.35"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
        </svg>
      ))}
    </div>
  );
}
