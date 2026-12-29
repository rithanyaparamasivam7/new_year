import { useMemo, useState } from 'react';

interface EnvelopeSceneProps {
  onOpen: () => void;
}

const BURST_COLORS = ['#D81E5B', '#E8896B', '#FFF8F0', '#F2B766', '#F4A6B8'];

export default function EnvelopeScene({ onOpen }: EnvelopeSceneProps) {
  const [opened, setOpened] = useState(false);

  const burstPetals = useMemo(() => {
    return Array.from({ length: 18 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 18 + (i % 3) * 0.12;
      const dist = 120 + (i % 4) * 58;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - 30;
      const rot = (i % 2 === 0 ? 1 : -1) * (120 + (i % 5) * 45);
      const color = BURST_COLORS[i % BURST_COLORS.length];
      return { id: i, dx, dy, rot, color, size: 12 + (i % 3) * 4 };
    });
  }, []);

  const stars = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        left: (i * 37 + 11) % 96,
        top: (i * 53 + 7) % 92,
        size: i % 5 === 0 ? 3 : 2,
        delay: `${(i % 7) * 0.55}s`,
        dur: `${3.2 + (i % 4) * 0.9}s`,
      })),
    [],
  );

  const handleTap = () => {
    if (opened) return;
    setOpened(true);
    window.setTimeout(() => {
      onOpen();
    }, 950);
  };

  return (
    <section
      aria-label="Opening gift"
      className="relative min-h-[100svh] w-full flex flex-col items-center justify-center px-6 py-12 overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 50% 42%, #24294A 0%, #14182E 62%, #0E1122 100%)',
      }}
    >
      {/* Quiet night stars */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {stars.map((s) => (
          <span
            key={s.id}
            className="twinkle-star absolute rounded-full bg-[#FFF8F0]"
            style={
              {
                left: `${s.left}%`,
                top: `${s.top}%`,
                width: `${s.size}px`,
                height: `${s.size}px`,
                '--delay': s.delay,
                '--dur': s.dur,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Header whisper */}
      <p
        className="relative z-10 text-sm tracking-[0.2em] text-[#F2B766]/90 mb-8 transition-opacity duration-500"
        style={{ opacity: opened ? 0 : 1 }}
      >
        A New Year 2027 Gift
      </p>

      {/* Closed interactive envelope */}
      <div className="envelope-stage relative z-20 flex flex-col items-center">
        {/* Petal burst radiating on tap */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          {burstPetals.map((p) => (
            <svg
              key={p.id}
              width={p.size}
              height={p.size * 1.25}
              viewBox="0 0 20 26"
              fill="none"
              className="absolute"
              style={{
                transform: opened
                  ? `translate3d(${p.dx}px, ${p.dy}px, 0) rotate(${p.rot}deg) scale(1)`
                  : 'translate3d(0, 0, 0) scale(0.2)',
                opacity: opened ? 0.92 : 0,
                transition: opened
                  ? 'transform 920ms cubic-bezier(0.16, 1, 0.3, 1), opacity 850ms ease'
                  : 'none',
              }}
            >
              <path
                d="M10 1 C16 5, 19 13, 14 21 C12 24, 8 24, 6 21 C1 13, 4 5, 10 1 Z"
                fill={p.color}
              />
            </svg>
          ))}
        </div>

        <button
          type="button"
          onClick={handleTap}
          aria-label="Open gift envelope: Sanju, this is for you"
          className={`group relative w-[min(86vw,360px)] aspect-[1.45/1] cursor-pointer focus-visible:outline-[#F2B766] ${
            opened ? 'envelope-open' : ''
          }`}
          style={{
            transform: opened ? 'scale(1.04)' : undefined,
            transition: 'transform 600ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Soft ambient glow beneath envelope */}
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-full opacity-45 blur-3xl transition-opacity duration-700 group-hover:opacity-65"
            style={{
              background:
                'radial-gradient(circle, rgba(232,137,107,0.45) 0%, rgba(216,30,91,0.16) 55%, transparent 80%)',
            }}
          />

          {/* Envelope body back */}
          <div className="absolute inset-0 rounded-lg bg-[#F5E6D8] shadow-[0_24px_60px_rgba(0,0,0,0.48)] border border-[#E8D5C3]" />

          {/* Letter peeking out on open */}
          <div
            className="envelope-letter absolute left-4 right-4 top-3 bottom-3 rounded-md bg-[#FFF8F0] border border-[#EAD9C8] flex flex-col items-center justify-center px-5 text-center shadow-inner"
            style={{ opacity: opened ? 1 : 0.92 }}
          >
            <span className="font-display text-lg sm:text-xl text-[#2A2126] leading-snug">
              Sanju &amp; Rithu
            </span>
            <span className="mt-1.5 text-xs tracking-[0.16em] text-[#D81E5B]">
              2027
            </span>
          </div>

          {/* Envelope bottom & side folds */}
          <svg
            viewBox="0 0 360 248"
            className="absolute inset-0 w-full h-full pointer-events-none rounded-lg overflow-hidden"
            preserveAspectRatio="none"
          >
            <polygon points="0,0 180,136 0,248" fill="#FBF0E6" />
            <polygon points="360,0 180,136 360,248" fill="#F2E2D4" />
            <polygon points="0,248 180,122 360,248" fill="#F7E8DA" stroke="#E4CFC0" strokeWidth="1" />
          </svg>

          {/* Envelope top flap */}
          <div className="envelope-flap absolute inset-x-0 top-0 h-[58%] z-10 pointer-events-none">
            <svg viewBox="0 0 360 144" className="w-full h-full" preserveAspectRatio="none">
              <polygon
                points="0,0 360,0 180,140"
                fill="#FFF8F0"
                stroke="#E2CCBC"
                strokeWidth="1.2"
              />
            </svg>

            {/* Wax seal heart */}
            <div
              className="absolute left-1/2 -translate-x-1/2 bottom-[-16px] w-14 h-14 rounded-full flex items-center justify-center shadow-[0_6px_18px_rgba(216,30,91,0.45)] transition-transform duration-300 group-hover:scale-105"
              style={{
                background: 'radial-gradient(circle at 32% 30%, #E84A7C 0%, #D81E5B 62%, #9F1340 100%)',
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#FFF8F0">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
          </div>
        </button>

        {/* Main gift words */}
        <h1
          className="font-display text-[clamp(1.7rem,5vw,2.35rem)] text-[#FFF8F0] mt-12 text-center text-balance tracking-tight transition-opacity duration-500"
          style={{ opacity: opened ? 0 : 1 }}
        >
          Sanju, this is for you
        </h1>

        <p
          className="mt-3 text-sm text-[#C9C4D4] text-center transition-opacity duration-500"
          style={{ opacity: opened ? 0 : 1 }}
        >
          Tap the envelope to begin
        </p>
      </div>
    </section>
  );
}
