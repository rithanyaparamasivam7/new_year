import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PART_B_FIRST_HALF, PART_B_TITLE, PHOTOS } from '../data/story';
import PetalsLayer from './PetalsLayer';

gsap.registerPlugin(ScrollTrigger);

function BouquetIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      width="84"
      height="84"
      viewBox="0 0 96 96"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Wrapper paper */}
      <polygon points="28,46 68,46 52,88 44,88" fill="#FFF8F0" stroke="#E5C9B4" strokeWidth="2" />
      <polygon points="34,46 62,46 48,84" fill="#F6DFCE" />
      {/* Leaves */}
      <ellipse cx="32" cy="36" rx="10" ry="6" transform="rotate(-32 32 36)" fill="#2F5D3A" />
      <ellipse cx="64" cy="36" rx="10" ry="6" transform="rotate(32 64 36)" fill="#2F5D3A" />
      <ellipse cx="48" cy="26" rx="9" ry="6" fill="#3B7349" />
      {/* Bougainvillea & coral blooms */}
      <circle cx="38" cy="38" r="10" fill="#D81E5B" />
      <circle cx="58" cy="38" r="10" fill="#E8896B" />
      <circle cx="48" cy="32" r="11" fill="#F25C86" />
      <circle cx="48" cy="42" r="8" fill="#FFF8F0" />
      <circle cx="48" cy="32" r="3.5" fill="#F2B766" />
      <circle cx="38" cy="38" r="3" fill="#FFF8F0" />
      <circle cx="58" cy="38" r="3" fill="#FFF8F0" />
      {/* Ribbon bow */}
      <path d="M40 62 C36 58, 36 68, 46 64" stroke="#D81E5B" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M56 62 C60 58, 60 68, 50 64" stroke="#D81E5B" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="48" cy="63" r="3" fill="#D81E5B" />
    </svg>
  );
}

export default function MondayFlowersScene() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const calendarRef = useRef<HTMLDivElement | null>(null);
  const bouquetTrackRef = useRef<HTMLDivElement | null>(null);
  const bouquetRef = useRef<HTMLDivElement | null>(null);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const ctx = gsap.context(() => {
      if (calendarRef.current) {
        ScrollTrigger.create({
          trigger: calendarRef.current,
          start: 'top 72%',
          once: true,
          onEnter: () => setFlipped(true),
        });
      }

      const paras = gsap.utils.toArray<HTMLElement>('.part-b1-para');
      if (mq.matches) {
        gsap.set(paras, { opacity: 1, y: 0 });
      } else {
        paras.forEach((p) => {
          gsap.fromTo(
            p,
            { opacity: 0, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: p,
                start: 'top 86%',
                once: true,
              },
            },
          );
        });
      }

      // Bouquet travels from left -> right -> turns -> returns back to left
      if (bouquetRef.current && bouquetTrackRef.current && !mq.matches) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: bouquetTrackRef.current,
            start: 'top 75%',
            once: true,
          },
          repeat: -1,
          repeatDelay: 2.2,
        });

        tl.fromTo(
          bouquetRef.current,
          { xPercent: -8, rotation: -8, opacity: 0 },
          { xPercent: 0, rotation: 0, opacity: 1, duration: 0.4 },
        )
          .to(bouquetRef.current, {
            x: () => Math.max(120, (bouquetTrackRef.current?.clientWidth || 300) - 96),
            rotation: 10,
            duration: 1.85,
            ease: 'power2.inOut',
          })
          .to(bouquetRef.current, {
            scaleX: -1,
            rotation: -6,
            duration: 0.4,
            ease: 'power1.inOut',
          })
          .to(bouquetRef.current, {
            x: 0,
            rotation: 0,
            duration: 1.85,
            ease: 'power2.inOut',
          })
          .to(bouquetRef.current, {
            scaleX: 1,
            duration: 0.35,
          });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="scene-monday"
      className="relative w-full py-20 sm:py-28 pl-10 pr-5 sm:pl-16 sm:pr-8 lg:pl-20 lg:pr-12 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #F9EEF1 0%, #FDF2F5 48%, #FFF5EF 100%)',
      }}
    >
      {/* Drifting bougainvillea petals */}
      <PetalsLayer count={12} />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Calendar flipping directly into 01-flowers-smiling.jpg */}
          <div className="lg:col-span-5 lg:sticky lg:top-12 flex flex-col items-center">
            <div ref={calendarRef} className="calendar-stage relative w-full max-w-[390px] aspect-[3/4]">
              {/* Photo revealed behind calendar page */}
              <div
                className="absolute inset-0 rounded-2xl overflow-hidden shadow-[0_26px_64px_-18px_rgba(42,33,38,0.3)] border border-[#F0D5C8]"
                style={{
                  transform: flipped ? 'scale(1)' : 'scale(0.96)',
                  opacity: flipped ? 1 : 0.25,
                  transition: 'transform 900ms cubic-bezier(0.22, 1, 0.36, 1) 0.4s, opacity 800ms ease 0.35s',
                }}
              >
                <img
                  src={PHOTOS.flowersSmiling}
                  alt="Sanju and Rithu smiling beneath bright bougainvillea blossoms"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Calendar tear-off sheet that flips to Monday and lifts away */}
              <div
                className="calendar-leaf absolute inset-0 rounded-2xl bg-[#FFF8F0] border border-[#E7CFD1] shadow-[0_20px_48px_-14px_rgba(216,30,91,0.22)] flex flex-col overflow-hidden pointer-events-none"
                style={{
                  transform: flipped ? 'rotateX(118deg) translateY(-18px)' : 'rotateX(0deg)',
                  opacity: flipped ? 0 : 1,
                  transition:
                    'transform 1.15s cubic-bezier(0.22, 1, 0.36, 1) 0.15s, opacity 650ms ease 0.72s',
                }}
              >
                {/* Calendar rings header */}
                <div className="bg-[#D81E5B] text-[#FFF8F0] py-5 px-6 flex items-center justify-between">
                  <span className="w-4 h-4 rounded-full bg-[#FFF8F0]/90 shadow-inner" />
                  <span className="font-display text-sm tracking-[0.22em]">A DAY I WAITED FOR</span>
                  <span className="w-4 h-4 rounded-full bg-[#FFF8F0]/90 shadow-inner" />
                </div>

                <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
                  <span className="text-xs tracking-[0.2em] text-[#56474D]">Turning the page to</span>
                  <span className="font-display text-[clamp(2.8rem,8vw,3.6rem)] font-medium text-[#2A2126] mt-2">
                    Monday
                  </span>
                  <span className="mt-4 h-px w-16 bg-[#E8896B]" />
                  <span className="mt-4 font-diary italic text-sm text-[#56474D]">
                    The first Monday I couldn&apos;t wait for
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setFlipped((v) => !v)}
              className="mt-5 min-h-[44px] px-4 py-2 text-xs tracking-[0.14em] text-[#56474D] hover:text-[#D81E5B] underline underline-offset-4 transition-colors cursor-pointer"
            >
              {flipped ? 'Replay calendar flip' : 'Flip to Monday'}
            </button>
          </div>

          {/* First half of Diary Part B + animated travelling bouquet */}
          <div className="lg:col-span-7 max-w-[62ch]">
            <h2 className="part-b1-para font-display text-[clamp(1.8rem,4.5vw,2.55rem)] text-[#2A2126] leading-tight text-balance mb-8">
              {PART_B_TITLE}
            </h2>

            <div className="space-y-6 font-diary text-[1.125rem] sm:text-[1.2rem] leading-[1.85] text-[#2A2126]">
              {PART_B_FIRST_HALF.map((para, idx) => (
                <p key={idx} className="part-b1-para">
                  {para}
                </p>
              ))}
            </div>

            {/* Bouquet travelling left → right and returning back */}
            <div className="mt-12 py-4 px-5 sm:px-7 rounded-2xl bg-[#FFF8F0]/90 border border-[#F0D5C8] shadow-[0_14px_38px_-16px_rgba(216,30,91,0.18)]">
              <div
                ref={bouquetTrackRef}
                className="relative h-24 w-full overflow-hidden flex items-center"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-4 top-1/2 -translate-y-1/2 border-t border-dashed border-[#E8896B]/55"
                />
                <div ref={bouquetRef} className="relative z-10 inline-flex will-change-transform">
                  <BouquetIcon />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
