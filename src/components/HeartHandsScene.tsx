import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { PHOTOS } from '../data/story';

interface HeartHandsSceneProps {
  ready: boolean;
}

export default function HeartHandsScene({ ready }: HeartHandsSceneProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const heartPathRef = useRef<SVGPathElement | null>(null);
  const glowPathRef = useRef<SVGPathElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    if (!ready) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const paths = [heartPathRef.current, glowPathRef.current].filter(Boolean) as SVGPathElement[];

    if (mq.matches) {
      paths.forEach((p) => {
        p.style.strokeDashoffset = '0';
      });
      if (titleRef.current) titleRef.current.style.opacity = '1';
      return;
    }

    const ctx = gsap.context(() => {
      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len, opacity: 1 });
      });

      const tl = gsap.timeline({ delay: 0.2 });
      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' },
      ).to(
        paths,
        {
          strokeDashoffset: 0,
          duration: 1.75,
          ease: 'power2.inOut',
        },
        '-=0.2',
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      ref={sectionRef}
      id="scene-opening"
      className="relative min-h-[100svh] w-full flex flex-col items-center justify-center gap-4 sm:gap-5 px-5 pt-14 pb-6 sm:py-8 overflow-hidden bg-[#14182E]"
    >
      {/* Subtle full-screen blurred ambient wash */}
      <img
        src={PHOTOS.heartHands}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover scale-110 opacity-30 blur-2xl pointer-events-none"
        loading="eager"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#14182E]/78 via-[#14182E]/45 to-[#14182E]/72 pointer-events-none"
      />

      {/* Title in its own dedicated centered space above the photo */}
      <h2
        ref={titleRef}
        className="relative z-10 font-display text-[clamp(2rem,6.5vw,3.15rem)] font-medium text-[#FFF8F0] tracking-tight leading-tight text-center text-balance shrink-0 opacity-0"
        style={{ textShadow: '0 4px 18px rgba(0,0,0,0.35)' }}
      >
        Sanju &amp; Rithu
      </h2>

      {/* Full uncropped 3:4 portrait photo below the title, sized to fit together on one phone screen */}
      <div className="relative z-10 w-[min(88vw,calc((100svh-190px)*0.75))] aspect-[3/4] rounded-2xl overflow-hidden shadow-[0_28px_80px_rgba(14,17,34,0.58)] shrink-0">
        <div className={`w-full h-full ${ready ? 'scene1-zoom' : ''}`}>
          <img
            src={PHOTOS.heartHands}
            alt="Sanju and Rithu forming a heart with their hands"
            className="w-full h-full object-cover"
            loading="eager"
            referrerPolicy="no-referrer"
          />

          {/* Glowing heart outline tightly framing their joined hands at (52.8%, 48.0%) */}
          <svg
            viewBox="0 0 1000 1333"
            className="pointer-events-none absolute inset-0 w-full h-full"
            aria-hidden="true"
          >
            <defs>
              <filter id="heartGlow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              ref={glowPathRef}
              d="M528 708 C528 708 446 654 446 600 C446 566 474 548 500 548 C516 548 525 556 528 566 C531 556 540 548 556 548 C582 548 610 566 610 600 C610 654 528 708 528 708 Z"
              fill="none"
              stroke="#E8896B"
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0"
              filter="url(#heartGlow)"
            />
            <path
              ref={heartPathRef}
              d="M528 708 C528 708 446 654 446 600 C446 566 474 548 500 548 C516 548 525 556 528 566 C531 556 540 548 556 548 C582 548 610 566 610 600 C610 654 528 708 528 708 Z"
              fill="none"
              stroke="#FFF8F0"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0"
            />
          </svg>
        </div>
      </div>

      {/* Gentle scroll prompt */}
      <div
        aria-hidden="true"
        className="relative z-10 flex flex-col items-center gap-1 text-[#FFF8F0]/75 text-xs tracking-[0.18em] shrink-0"
      >
        <span>Scroll slowly</span>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </section>
  );
}
