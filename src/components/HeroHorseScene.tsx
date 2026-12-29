import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PHOTOS } from '../data/story';

gsap.registerPlugin(ScrollTrigger);

export default function HeroHorseScene() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [sheenOn, setSheenOn] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const ctx = gsap.context(() => {
      if (mq.matches) {
        gsap.set(frameRef.current, { opacity: 1, x: 0, scale: 1 });
        return;
      }

      gsap.fromTo(
        frameRef.current,
        { opacity: 0, x: -72, scale: 0.96 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 68%',
            once: true,
            onEnter: () => setSheenOn(true),
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="scene-hero"
      className="relative min-h-[82svh] w-full flex flex-col items-center justify-center py-20 sm:py-28 pl-10 pr-5 sm:pl-16 sm:pr-8 lg:px-16 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #F4ECF6 0%, #E7E2EE 45%, #F9EEF1 100%)',
      }}
    >
      <div className="max-w-4xl w-full mx-auto flex flex-col items-center text-center">
        <p className="text-xs tracking-[0.18em] text-[#56474D] mb-4">
          Chapter Three · My Hero
        </p>

        {/* Film hero entry frame */}
        <div
          ref={frameRef}
          className="relative w-full max-w-[440px] rounded-2xl overflow-hidden shadow-[0_28px_70px_-20px_rgba(20,24,46,0.38)] bg-[#C9C4D4]/30 opacity-0"
        >
          <div className="aspect-[663/739] w-full overflow-hidden">
            <img
              src={PHOTOS.sanjuHorse}
              alt="Sanju standing confidently beside a white horse"
              className="w-full h-full object-cover object-top"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Diagonal light sweep across portrait */}
          <div
            aria-hidden="true"
            className={`hero-sheen pointer-events-none absolute inset-y-0 -left-1/3 w-1/2 opacity-0 ${
              sheenOn ? 'hero-sheen-active' : ''
            }`}
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255,248,240,0.6) 50%, transparent 100%)',
            }}
          />
        </div>
      </div>
    </section>
  );
}
