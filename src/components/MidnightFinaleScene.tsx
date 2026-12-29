import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ALL_PHOTOS_ORDERED, HEART_COLLAGE_SLOTS } from '../data/story';
import FireworksCanvas from './FireworksCanvas';

gsap.registerPlugin(ScrollTrigger);

// Target: 1 January 2027, 00:00:00 India Standard Time (UTC+05:30)
const TARGET_IST_MS = new Date('2027-01-01T00:00:00+05:30').getTime();

interface MidnightFinaleSceneProps {
  onReplay: () => void;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  reached: boolean;
}

function getTimeLeft(): TimeLeft {
  const diff = TARGET_IST_MS - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, reached: true };
  }
  const totalSec = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSec / 86400),
    hours: Math.floor((totalSec % 86400) / 3600),
    minutes: Math.floor((totalSec % 3600) / 60),
    seconds: totalSec % 60,
    reached: false,
  };
}

function pad2(n: number) {
  return String(n).padStart(2, '0');
}

export default function MidnightFinaleScene({ onReplay }: MidnightFinaleSceneProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const collageRef = useRef<HTMLDivElement | null>(null);

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft());
  const [surpriseOpen, setSurpriseOpen] = useState(false);
  const [saidYes, setSaidYes] = useState(false);
  const [burstCount, setBurstCount] = useState(0);

  const stars = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => ({
        id: i,
        left: (i * 29 + 5) % 98,
        top: (i * 47 + 9) % 94,
        size: i % 6 === 0 ? 3 : 2,
        delay: `${(i % 8) * 0.5}s`,
        dur: `${3 + (i % 5) * 0.85}s`,
      })),
    [],
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const ctx = gsap.context(() => {
      const tiles = gsap.utils.toArray<HTMLElement>('.heart-photo-tile');
      if (mq.matches) {
        tiles.forEach((tile, i) => {
          const slot = HEART_COLLAGE_SLOTS[i];
          gsap.set(tile, { opacity: 1, x: 0, y: 0, rotation: slot?.rot || 0, scale: 1 });
        });
        return;
      }

      tiles.forEach((tile, i) => {
        const slot = HEART_COLLAGE_SLOTS[i];
        gsap.fromTo(
          tile,
          {
            opacity: 0,
            x: slot?.startX || 0,
            y: slot?.startY || 0,
            rotation: (slot?.rot || 0) * 3,
            scale: 0.72,
          },
          {
            opacity: 1,
            x: 0,
            y: 0,
            rotation: slot?.rot || 0,
            scale: 1,
            duration: 1.25,
            delay: i * 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: collageRef.current,
              start: 'top 76%',
              once: true,
            },
          },
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleOpenSurprise = () => {
    setSaidYes(false);
    setSurpriseOpen(true);
    setBurstCount((c) => c + 1);
  };

  const handleNoObjection = () => {
    setSaidYes(true);
    setBurstCount((c) => c + 1);
  };

  useEffect(() => {
    if (!surpriseOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSurpriseOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [surpriseOpen]);

  return (
    <section
      ref={sectionRef}
      id="scene-midnight"
      className="relative min-h-[100svh] w-full py-20 sm:py-28 pl-10 pr-5 sm:pl-16 sm:pr-8 lg:px-16 overflow-hidden flex flex-col items-center justify-center"
      style={{
        background:
          'radial-gradient(circle at 50% 24%, #252B52 0%, #14182E 58%, #0D1020 100%)',
      }}
    >
      {/* Twinkling stars */}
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

      {/* Fireworks active when midnight IST is reached or already passed */}
      <FireworksCanvas active={timeLeft.reached} mode="normal" className="z-[1]" />

      <div className="relative z-10 max-w-4xl w-full mx-auto flex flex-col items-center text-center">
        <p className="text-xs tracking-[0.2em] text-[#F2B766]">
          Midnight · 1 January 2027
        </p>

        {/* Heart collage of all 8 cherished photos */}
        <div
          ref={collageRef}
          className="relative w-full max-w-[340px] sm:max-w-[490px] aspect-[1/0.95] my-10"
        >
          {/* Soft glowing heart guide behind the photo heart */}
          <svg
            aria-hidden="true"
            viewBox="0 0 200 190"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-25"
          >
            <path
              d="M100 172 C100 172 18 118 18 62 C18 32 42 14 68 14 C84 14 95 24 100 35 C105 24 116 14 132 14 C158 14 182 32 182 62 C182 118 100 172 100 172 Z"
              fill="none"
              stroke="#E8896B"
              strokeWidth="1.4"
              strokeDasharray="4 4"
            />
          </svg>

          {ALL_PHOTOS_ORDERED.map((photo, idx) => {
            const slot = HEART_COLLAGE_SLOTS[idx];
            return (
              <div
                key={photo.src}
                className="heart-photo-tile absolute -translate-x-1/2 -translate-y-1/2 w-[23%] sm:w-[22%] aspect-[3/4] p-1 bg-[#FFF8F0] rounded-sm shadow-[0_14px_30px_rgba(0,0,0,0.45)] opacity-0"
                style={{
                  left: `${slot.x}%`,
                  top: `${slot.y}%`,
                }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover object-top rounded-[1px]"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
            );
          })}
        </div>

        {/* Countdown or New Year Reveal */}
        {!timeLeft.reached ? (
          <div className="w-full max-w-md mx-auto">
            <p className="font-diary italic text-base sm:text-lg text-[#C9C4D4] mb-5">
              Counting every quiet second to midnight (IST)
            </p>
            <div className="grid grid-cols-4 gap-3 sm:gap-4 tabular-nums">
              {[
                { label: 'Days', value: pad2(timeLeft.days) },
                { label: 'Hours', value: pad2(timeLeft.hours) },
                { label: 'Minutes', value: pad2(timeLeft.minutes) },
                { label: 'Seconds', value: pad2(timeLeft.seconds) },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="py-3.5 px-2 rounded-2xl bg-[#FFF8F0]/[0.07] border border-[#FFF8F0]/15"
                >
                  <span className="block font-display text-[clamp(1.6rem,5vw,2.3rem)] text-[#FFF8F0] leading-none">
                    {unit.value}
                  </span>
                  <span className="block mt-2 text-[11px] tracking-[0.12em] text-[#C9C4D4]">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-xl mx-auto">
            <h2 className="font-display text-[clamp(2.1rem,6.4vw,3.4rem)] text-[#FFF8F0] leading-tight text-balance">
              Happy New Year, Sanju ❤️
            </h2>
          </div>
        )}

        {/* Warm closing note shown always so you feel the full message before or after midnight */}
        {!timeLeft.reached && (
          <div className="mt-8 max-w-xl mx-auto">
            <h2 className="font-display text-[clamp(1.8rem,5vw,2.6rem)] text-[#FFF8F0] leading-tight text-balance">
              Happy New Year, Sanju ❤️
            </h2>
          </div>
        )}

        <p className="font-display italic text-xl sm:text-2xl text-[#E8896B] mt-10">
          Love you, Sanju
        </p>

        {/* Finale action buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full max-w-md">
          <button
            type="button"
            onClick={onReplay}
            className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-full border border-[#FFF8F0]/40 text-[#FFF8F0] font-diary text-sm sm:text-base hover:bg-[#FFF8F0]/10 transition-colors cursor-pointer whitespace-nowrap"
          >
            Replay our story
          </button>

          <button
            type="button"
            onClick={handleOpenSurprise}
            className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-full bg-[#D81E5B] text-[#FFF8F0] font-diary text-sm sm:text-base hover:bg-[#E8896B] shadow-[0_12px_32px_-8px_rgba(216,30,91,0.6)] transition-colors cursor-pointer whitespace-nowrap"
          >
            One more surprise
          </button>
        </div>

        <footer className="mt-16 text-xs text-[#C9C4D4]/70">
          Made with love by Rithu for Sanju · 2027
        </footer>
      </div>

      {/* Surprise overlay with continuous heart-shaped fireworks */}
      {surpriseOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="One more surprise"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6 py-10 bg-[#0E1122]/96 backdrop-blur-md overflow-hidden"
        >
          <FireworksCanvas active mode="heart" burstTrigger={burstCount} />

          <div className="relative z-10 max-w-xl text-center">
            {!saidYes ? (
              <>
                <p className="font-display italic text-[clamp(1.6rem,5vw,2.5rem)] leading-[1.42] text-[#FFF8F0] text-balance">
                  You can do whatever you like. But you have to stay with me forever. No objection, right?
                </p>

                <button
                  type="button"
                  onClick={handleNoObjection}
                  className="mt-10 min-h-[52px] px-9 py-3.5 rounded-full bg-[#D81E5B] text-[#FFF8F0] font-diary text-base font-medium hover:bg-[#E8896B] shadow-[0_14px_38px_-10px_rgba(216,30,91,0.7)] transition-colors cursor-pointer"
                >
                  No objection
                </button>
              </>
            ) : (
              <>
                <p className="font-display text-[clamp(1.9rem,5.5vw,2.9rem)] text-[#FFF8F0] text-balance leading-tight">
                  Happy New Year, Sanju ❤️
                </p>
                <p className="font-diary italic mt-4 text-lg text-[#F2B766]">
                  Forever starts with us.
                </p>
                <button
                  type="button"
                  onClick={() => setSurpriseOpen(false)}
                  className="mt-10 min-h-[48px] px-8 py-3 rounded-full border border-[#FFF8F0]/40 text-[#FFF8F0] font-diary text-sm hover:bg-[#FFF8F0]/10 transition-colors cursor-pointer"
                >
                  Back to our story
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
