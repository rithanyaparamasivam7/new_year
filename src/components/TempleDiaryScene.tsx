import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  PART_A_AFTER_QUOTE,
  PART_A_BEFORE_QUOTE,
  PART_A_QUOTE,
  PART_A_TITLE,
  PHOTOS,
} from '../data/story';

gsap.registerPlugin(ScrollTrigger);

const QUOTE_WORDS = PART_A_QUOTE.split(' ');

export default function TempleDiaryScene() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const quoteTriggerRef = useRef<HTMLDivElement | null>(null);
  const hasPlayedSpotlightRef = useRef(false);

  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [visibleWords, setVisibleWords] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const ctx = gsap.context(() => {
      const paras = gsap.utils.toArray<HTMLElement>('.part-a-para');
      if (mq.matches) {
        gsap.set(paras, { opacity: 1, y: 0 });
      } else {
        paras.forEach((p) => {
          gsap.fromTo(
            p,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.85,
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

      if (quoteTriggerRef.current && !mq.matches) {
        ScrollTrigger.create({
          trigger: quoteTriggerRef.current,
          start: 'top 62%',
          once: true,
          onEnter: () => {
            if (!hasPlayedSpotlightRef.current) {
              hasPlayedSpotlightRef.current = true;
              setSpotlightOpen(true);
            }
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Slow word-by-word reveal when spotlight opens
  useEffect(() => {
    if (!spotlightOpen) return;
    setVisibleWords(0);

    const timers: number[] = [];
    QUOTE_WORDS.forEach((_, idx) => {
      const t = window.setTimeout(() => {
        setVisibleWords(idx + 1);
      }, 280 + idx * 210);
      timers.push(t);
    });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSpotlightOpen(false);
    };
    window.addEventListener('keydown', onKey);

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      window.removeEventListener('keydown', onKey);
    };
  }, [spotlightOpen]);

  return (
    <section
      ref={sectionRef}
      id="scene-temple"
      className="relative w-full py-20 sm:py-28 pl-10 pr-5 sm:pl-16 sm:pr-8 lg:pl-20 lg:pr-12"
      style={{
        background:
          'linear-gradient(180deg, #1E1C2E 0%, #3A2C31 6%, #FBF0E6 18%, #FFF8F0 78%, #F4ECF6 100%)',
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left column: Temple doorway arch with flickering lamp glow (sticky on laptop) */}
          <div className="lg:col-span-5 lg:sticky lg:top-12 flex flex-col items-center">
            <div className="relative w-full max-w-[460px]">
              {/* Soft outer temple lamp ambient glow */}
              <div
                aria-hidden="true"
                className="lamp-glow pointer-events-none absolute -inset-4 rounded-t-full opacity-60 blur-2xl"
                style={{
                  background:
                    'radial-gradient(circle at 20% 88%, rgba(242,183,102,0.52), transparent 46%), radial-gradient(circle at 80% 88%, rgba(232,137,107,0.45), transparent 46%)',
                }}
              />

              {/* Temple carved arch doorway frame */}
              <div
                className="relative p-2.5 sm:p-3 bg-[#FFF8F0] shadow-[0_24px_56px_-18px_rgba(42,33,38,0.28)] border border-[#E5C9A8]"
                style={{
                  borderRadius: '240px 240px 18px 18px',
                }}
              >
                {/* Inner decorative temple arch border */}
                <div
                  className="relative overflow-hidden border-2 border-[#D9B17E]/75 bg-[#2A2126]"
                  style={{
                    borderRadius: '228px 228px 12px 12px',
                  }}
                >
                  <div className="aspect-[4/3] sm:aspect-[4/3.1] w-full overflow-hidden">
                    <img
                      src={PHOTOS.temple}
                      alt="Sanju and Rithu standing by the carved pillars at the temple"
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Subtle warm oil-lamp glow along bottom edges of the arch */}
                  <div
                    aria-hidden="true"
                    className="lamp-glow-delayed pointer-events-none absolute inset-x-0 bottom-0 h-24"
                    style={{
                      background:
                        'radial-gradient(circle at 12% 100%, rgba(242,183,102,0.46), transparent 52%), radial-gradient(circle at 88% 100%, rgba(242,183,102,0.46), transparent 52%)',
                    }}
                  />
                </div>

                {/* Little stylized oil lamps (vilakku) on bottom corners */}
                <svg
                  aria-hidden="true"
                  width="24"
                  height="28"
                  viewBox="0 0 24 28"
                  className="lamp-glow absolute -bottom-2 left-5 pointer-events-none"
                >
                  <path d="M12 2 C15 7, 15.5 11, 12 13.5 C8.5 11, 9 7, 12 2 Z" fill="#F2B766" />
                  <path d="M12 6 C13.5 8.5, 13.5 10.5, 12 12 C10.5 10.5, 10.5 8.5, 12 6 Z" fill="#FFF8F0" />
                  <path d="M4 17 H20 L16.5 23 H7.5 Z" fill="#B57B44" />
                  <rect x="9" y="23" width="6" height="3" rx="1" fill="#8C592C" />
                </svg>

                <svg
                  aria-hidden="true"
                  width="24"
                  height="28"
                  viewBox="0 0 24 28"
                  className="lamp-glow-delayed absolute -bottom-2 right-5 pointer-events-none"
                >
                  <path d="M12 2 C15 7, 15.5 11, 12 13.5 C8.5 11, 9 7, 12 2 Z" fill="#F2B766" />
                  <path d="M12 6 C13.5 8.5, 13.5 10.5, 12 12 C10.5 10.5, 10.5 8.5, 12 6 Z" fill="#FFF8F0" />
                  <path d="M4 17 H20 L16.5 23 H7.5 Z" fill="#B57B44" />
                  <rect x="9" y="23" width="6" height="3" rx="1" fill="#8C592C" />
                </svg>
              </div>

              <p className="mt-5 text-xs tracking-[0.14em] text-[#56474D] text-center">
                Thindal Temple · Chapter Two
              </p>
            </div>
          </div>

          {/* Right column: Diary Part A verbatim */}
          <div className="lg:col-span-7 max-w-[62ch]">
            <h2 className="part-a-para font-display text-[clamp(1.8rem,4.5vw,2.55rem)] text-[#2A2126] leading-tight text-balance mb-8">
              {PART_A_TITLE}
            </h2>

            <div className="space-y-6 font-diary text-[1.125rem] sm:text-[1.2rem] leading-[1.85] text-[#2A2126]">
              {PART_A_BEFORE_QUOTE.map((para, idx) => (
                <p key={idx} className="part-a-para">
                  {para}
                </p>
              ))}

              {/* Key quote anchor with interactive replay button */}
              <div
                ref={quoteTriggerRef}
                className="part-a-para my-10 py-8 px-6 rounded-2xl bg-[#FFF8F0] border border-[#EAD5C0] shadow-[0_10px_30px_-14px_rgba(42,33,38,0.16)]"
              >
                <blockquote className="font-display italic text-[clamp(1.38rem,3.6vw,1.85rem)] text-[#D81E5B] leading-[1.45] text-balance">
                  {PART_A_QUOTE}
                </blockquote>
                <button
                  type="button"
                  onClick={() => setSpotlightOpen(true)}
                  className="mt-5 inline-flex items-center min-h-[44px] px-4 py-2 text-sm text-[#56474D] hover:text-[#D81E5B] underline underline-offset-4 transition-colors cursor-pointer"
                >
                  Pause on this moment
                </button>
              </div>

              {PART_A_AFTER_QUOTE.map((para, idx) => (
                <p key={idx} className="part-a-para">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Cinematic paused spotlight overlay for the unforgettable quote */}
      {spotlightOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Special memory quote"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6 py-10 bg-[#14182E]/92 backdrop-blur-md transition-opacity duration-500"
          onClick={() => setSpotlightOpen(false)}
        >
          <div
            className="max-w-2xl text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-display italic text-[clamp(1.7rem,5.4vw,3rem)] leading-[1.35] text-[#FFF8F0] text-balance">
              {QUOTE_WORDS.map((word, idx) => (
                <span
                  key={idx}
                  className="inline-block mr-[0.28em] transition-all duration-700"
                  style={{
                    opacity: idx < visibleWords ? 1 : 0,
                    transform: idx < visibleWords ? 'translateY(0)' : 'translateY(10px)',
                  }}
                >
                  {word}
                </span>
              ))}
            </p>

            <button
              type="button"
              onClick={() => setSpotlightOpen(false)}
              className="mt-10 min-h-[48px] px-7 py-3 rounded-full bg-[#FFF8F0] text-[#14182E] font-diary text-sm font-medium hover:bg-[#F2B766] transition-colors cursor-pointer"
            >
              Continue reading
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
