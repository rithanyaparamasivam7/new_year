import { useEffect, useState } from 'react';

interface JasmineStringProps {
  visible: boolean;
  progress: number; // 0 to 1
  darkTone: boolean;
}

const BUD_POSITIONS = [0.06, 0.19, 0.32, 0.45, 0.58, 0.72, 0.85, 0.96];

export default function JasmineString({ visible, progress, darkTone }: JasmineStringProps) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  if (!visible) return null;

  const clamped = Math.max(0, Math.min(1, reduced ? 1 : progress));
  const threadColor = darkTone ? 'rgba(255, 248, 240, 0.28)' : 'rgba(47, 93, 58, 0.22)';
  const drawnColor = darkTone ? 'rgba(255, 248, 240, 0.82)' : 'rgba(47, 93, 58, 0.62)';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-2.5 sm:left-5 lg:left-8 top-0 bottom-0 z-30 flex flex-col items-center w-6"
    >
      {/* Subtle unbloomed vine track */}
      <div
        className="absolute top-0 bottom-0 w-[1.5px] transition-colors duration-700"
        style={{ backgroundColor: threadColor }}
      />

      {/* Progressive jasmine stem using GPU scaleY only */}
      <div
        className="absolute top-0 bottom-0 w-[1.5px] origin-top transition-colors duration-700"
        style={{
          backgroundColor: drawnColor,
          transform: `scaleY(${clamped})`,
          willChange: 'transform',
        }}
      />

      {/* Delicate jasmine buds that bloom at each chapter */}
      {BUD_POSITIONS.map((pos, idx) => {
        const bloomed = clamped >= pos - 0.01;
        return (
          <div
            key={idx}
            className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ top: `${pos * 100}%` }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              style={{
                transform: bloomed ? 'scale(1) rotate(0deg)' : 'scale(0.35) rotate(-35deg)',
                opacity: bloomed ? 1 : 0.28,
                transition: reduced
                  ? 'none'
                  : 'transform 650ms cubic-bezier(0.22, 1, 0.36, 1), opacity 500ms ease',
                willChange: 'transform, opacity',
              }}
            >
              {/* Soft outer petals */}
              <circle cx="12" cy="6.2" r="3.4" fill="#FFF8F0" />
              <circle cx="17.5" cy="10.2" r="3.4" fill="#FFF8F0" />
              <circle cx="15.4" cy="16.6" r="3.4" fill="#FFF8F0" />
              <circle cx="8.6" cy="16.6" r="3.4" fill="#FFF8F0" />
              <circle cx="6.5" cy="10.2" r="3.4" fill="#FFF8F0" />
              {/* Warm jasmine heart */}
              <circle
                cx="12"
                cy="12"
                r="2.6"
                fill={bloomed ? (darkTone ? '#F2B766' : '#E8896B') : '#C9C4D4'}
              />
            </svg>
          </div>
        );
      })}
    </div>
  );
}
