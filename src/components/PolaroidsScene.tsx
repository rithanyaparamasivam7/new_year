import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X } from 'lucide-react';
import { PHOTOS } from '../data/story';

gsap.registerPlugin(ScrollTrigger);

interface PolaroidItem {
  id: string;
  src: string;
  alt: string;
  angle: number;
}

const POLAROIDS: PolaroidItem[] = [
  {
    id: 'palm-close',
    src: PHOTOS.palmPathClose,
    alt: 'Sanju and Rithu standing close together on the coconut grove path',
    angle: -3.2,
  },
  {
    id: 'standing-together',
    src: PHOTOS.standingTogether,
    alt: 'Sanju and Rithu standing side by side smiling',
    angle: 2.8,
  },
];

export default function PolaroidsScene() {
  const quietRef = useRef<HTMLElement | null>(null);
  const parallaxImgRef = useRef<HTMLImageElement | null>(null);
  const polaroidSectionRef = useRef<HTMLElement | null>(null);
  const [enlarged, setEnlarged] = useState<PolaroidItem | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const ctx = gsap.context(() => {
      if (parallaxImgRef.current && !mq.matches) {
        gsap.fromTo(
          parallaxImgRef.current,
          { yPercent: -8, scale: 1.08 },
          {
            yPercent: 8,
            scale: 1.08,
            ease: 'none',
            scrollTrigger: {
              trigger: quietRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      }

      const cards = gsap.utils.toArray<HTMLElement>('.polaroid-drop');
      if (mq.matches) {
        cards.forEach((c, i) => {
          gsap.set(c, { opacity: 1, y: 0, rotation: POLAROIDS[i]?.angle || 0 });
        });
      } else {
        cards.forEach((card, i) => {
          const targetAngle = POLAROIDS[i]?.angle ?? 0;
          gsap.fromTo(
            card,
            { opacity: 0, y: -64, rotation: targetAngle * 2.2, scale: 1.06 },
            {
              opacity: 1,
              y: 0,
              rotation: targetAngle,
              scale: 1,
              duration: 1.05,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 78%',
                once: true,
              },
            },
          );
        });
      }
    });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setEnlarged(null);
    };
    window.addEventListener('keydown', onKey);

    return () => {
      ctx.revert();
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <>
      {/* Scene 6: A quiet walk together — ZERO text, gentle parallax in coconut-grove green */}
      <section
        ref={quietRef}
        id="scene-quiet-walk"
        aria-label="A quiet walk together"
        className="relative w-full py-16 sm:py-24 pl-10 pr-0 sm:pl-16 lg:pl-20 overflow-hidden"
        style={{
          background:
            'linear-gradient(180deg, #E7EEE6 0%, #2F5D3A 18%, #24482D 76%, #1B3623 100%)',
        }}
      >
        <div className="relative w-full max-w-5xl mx-auto overflow-hidden sm:rounded-2xl shadow-[0_28px_70px_-20px_rgba(10,20,14,0.45)]">
          <div className="relative aspect-[3/4] sm:aspect-[4/3] lg:aspect-[16/11] w-full overflow-hidden bg-[#1B3623]">
            <img
              ref={parallaxImgRef}
              src={PHOTOS.palmPath}
              alt="Sanju and Rithu on a quiet walk beneath coconut palms"
              className="w-full h-full object-cover object-[50%_28%] will-change-transform"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Scene 7: A thousand more moments — two dropping polaroids + dashed 2027 frame */}
      <section
        ref={polaroidSectionRef}
        id="scene-polaroids"
        className="relative w-full py-20 sm:py-28 pl-10 pr-5 sm:pl-16 sm:pr-8 lg:px-16 overflow-hidden"
        style={{
          background:
            'linear-gradient(180deg, #1B3623 0%, #1C2E2B 42%, #182133 78%, #14182E 100%)',
        }}
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-14">
            <p className="text-xs tracking-[0.18em] text-[#C9C4D4]">
              Chapter Seven · A Thousand More Moments
            </p>
            <h2 className="font-display text-[clamp(1.8rem,4.5vw,2.6rem)] text-[#FFF8F0] mt-3 text-balance">
              Tap a polaroid to hold it closer
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-14 items-start justify-items-center">
            {POLAROIDS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setEnlarged(item)}
                className="polaroid-drop polaroid-card group w-full max-w-[340px] p-3.5 pb-10 rounded-sm cursor-pointer transition-transform duration-300 hover:scale-[1.03] hover:!rotate-0 focus-visible:outline-[#F2B766]"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#24294A]">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </button>
            ))}
          </div>

          {/* Empty dashed polaroid frame for Next memory, 2027 */}
          <div className="mt-16 flex justify-center">
            <div className="w-full max-w-[300px] p-3.5 pb-7 rounded-sm border-2 border-dashed border-[#FFF8F0]/45 bg-[#FFF8F0]/[0.04] flex flex-col items-center">
              <div className="aspect-[4/3] w-full rounded-sm border border-dashed border-[#FFF8F0]/30 flex flex-col items-center justify-center px-4 text-center">
                <span className="font-display text-3xl text-[#F2B766]/90">2027</span>
              </div>
              <p className="font-diary italic mt-4 text-base text-[#FFF8F0]/88 text-center">
                Next memory, 2027
              </p>
            </div>
          </div>
        </div>

        {/* Fullscreen polaroid lightbox */}
        {enlarged && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged polaroid memory"
            className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-[#14182E]/92 backdrop-blur-md"
            onClick={() => setEnlarged(null)}
          >
            <div
              className="relative polaroid-card max-w-[min(92vw,460px)] w-full p-4 pb-8 rounded-sm"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setEnlarged(null)}
                aria-label="Close enlarged photo"
                className="absolute -top-12 right-0 min-w-[44px] min-h-[44px] rounded-full bg-[#FFF8F0]/15 text-[#FFF8F0] hover:bg-[#FFF8F0]/25 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="aspect-[3/4] w-full overflow-hidden bg-[#24294A]">
                <img
                  src={enlarged.src}
                  alt={enlarged.alt}
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
