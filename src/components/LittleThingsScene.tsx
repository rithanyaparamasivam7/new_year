import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X } from 'lucide-react';
import { MEMORY_HOTSPOTS, MemoryHotspot, PART_B_SECOND_HALF, PHOTOS } from '../data/story';

gsap.registerPlugin(ScrollTrigger);

export default function LittleThingsScene() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selected, setSelected] = useState<MemoryHotspot | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const ctx = gsap.context(() => {
      const paras = gsap.utils.toArray<HTMLElement>('.part-b2-para');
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
    }, sectionRef);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);

    return () => {
      ctx.revert();
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="scene-little-things"
      className="relative w-full py-20 sm:py-28 pl-10 pr-5 sm:pl-16 sm:pr-8 lg:pl-20 lg:pr-12"
      style={{
        background:
          'linear-gradient(180deg, #FFF5EF 0%, #FFF8F0 60%, #E7EEE6 100%)',
      }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-10">
          <p className="text-xs tracking-[0.18em] text-[#56474D]">
            Chapter Five · Little Things I Remember
          </p>
          <p className="mt-2 font-diary italic text-base sm:text-lg text-[#56474D]">
            Tap each glowing dot to open a tiny memory
          </p>
        </div>

        {/* Photo with only two glowing dots on Sanju: Smile & Watch */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8 lg:gap-10">
          <div className="relative w-full max-w-[440px] aspect-[3/4] rounded-2xl shadow-[0_26px_64px_-18px_rgba(42,33,38,0.3)] bg-[#2F5D3A]/15">
            <img
              src={PHOTOS.flowersWide}
              alt="Sanju and Rithu standing beneath pink bougainvillea and palms"
              className="w-full h-full object-cover rounded-2xl"
              loading="lazy"
              referrerPolicy="no-referrer"
            />

            {/* Two dots positioned relative to the photo so they stay accurate on every screen size */}
            {MEMORY_HOTSPOTS.map((spot) => {
              const isActive = selected?.id === spot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setSelected(isActive ? null : spot)}
                  aria-label={`Memory: ${spot.label}`}
                  aria-pressed={isActive}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer focus-visible:outline-[#FFF8F0] rounded-full"
                  style={{
                    left: `${spot.x}%`,
                    top: `${spot.y}%`,
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="hotspot-ring absolute w-7 h-7 rounded-full border-2 border-[#FFF8F0]"
                  />
                  <span
                    className={`relative w-4 h-4 rounded-full border-2 border-[#FFF8F0] shadow-[0_0_16px_rgba(242,183,102,0.95)] transition-transform duration-200 group-hover:scale-125 ${
                      isActive ? 'bg-[#D81E5B] scale-125' : 'bg-[#F2B766]'
                    }`}
                  />
                  <span className="pointer-events-none hidden sm:block absolute left-1/2 -translate-x-1/2 -top-6 whitespace-nowrap text-[11px] font-medium text-[#FFF8F0] bg-[#14182E]/80 px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                    {spot.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active memory card panel */}
          <div className="w-full max-w-[440px] lg:max-w-[300px] flex flex-col gap-4">
            {selected ? (
              <div
                role="region"
                aria-live="polite"
                className="relative p-5 rounded-2xl bg-[#FFF8F0] border border-[#E6C7B5] shadow-[0_18px_42px_-16px_rgba(20,24,46,0.22)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg text-[#D81E5B]">{selected.label}</h3>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Close memory card"
                    className="min-w-[44px] min-h-[44px] -mr-2 -mt-2 flex items-center justify-center text-[#56474D] hover:text-[#2A2126] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className="mt-2 font-diary text-base leading-relaxed text-[#2A2126]">
                  {selected.memory}
                </p>
              </div>
            ) : (
              <div className="p-5 rounded-2xl border border-dashed border-[#D8C5B8] text-[#56474D] font-diary italic text-sm leading-relaxed">
                Two little details on you — your smile and your watch.
              </div>
            )}
          </div>
        </div>

        {/* Rest of Diary Part B verbatim */}
        <div className="mt-20 max-w-[62ch] mx-auto space-y-6 font-diary text-[1.125rem] sm:text-[1.2rem] leading-[1.85] text-[#2A2126]">
          {PART_B_SECOND_HALF.map((para, idx) => (
            <p
              key={idx}
              className={`part-b2-para ${
                idx === PART_B_SECOND_HALF.length - 1
                  ? 'font-display text-2xl sm:text-3xl text-[#D81E5B] pt-4 text-center'
                  : ''
              }`}
            >
              {para}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
