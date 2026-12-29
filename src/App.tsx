import { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import EnvelopeScene from './components/EnvelopeScene';
import HeartHandsScene from './components/HeartHandsScene';
import TempleDiaryScene from './components/TempleDiaryScene';
import HeroHorseScene from './components/HeroHorseScene';
import MondayFlowersScene from './components/MondayFlowersScene';
import LittleThingsScene from './components/LittleThingsScene';
import PolaroidsScene from './components/PolaroidsScene';
import MidnightFinaleScene from './components/MidnightFinaleScene';
import JasmineString from './components/JasmineString';

export default function App() {
  const [opened, setOpened] = useState(false);
  const [muted, setMuted] = useState(false);
  const [audioAvailable, setAudioAvailable] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [darkGarland, setDarkGarland] = useState(true);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const startMusicSilently = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.55;
    audio.muted = false;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Silently continue if /music/song.mp3 is missing or blocked
        setAudioAvailable(false);
      });
    }
  }, []);

  const handleOpenGift = useCallback(() => {
    startMusicSilently();
    setOpened(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
    // Refresh ScrollTrigger positions once main story mounts
    window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);
  }, [startMusicSilently]);

  const handleToggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const next = !muted;
    audio.muted = next;
    setMuted(next);
    if (!next && audioAvailable) {
      audio.play().catch(() => setAudioAvailable(false));
    }
  }, [muted, audioAvailable]);

  const handleReplay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Track scroll progress for the running jasmine garland (malligai poo)
  useEffect(() => {
    if (!opened) return;

    let ticking = false;
    const update = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const ratio = Math.max(0, Math.min(1, scrollTop / maxScroll));
      setScrollProgress(ratio);

      // Switch jasmine stem tone softly between light floral scenes and dark grove/midnight scenes
      const inOpeningDark = scrollTop < window.innerHeight * 0.72;
      const inNightOrGrove = ratio > 0.68;
      setDarkGarland(inOpeningDark || inNightOrGrove);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [opened]);

  return (
    <div className="min-h-screen w-full bg-[#14182E]">
      {/* Hidden background audio loaded from /music/song.mp3; fails silently if missing */}
      <audio
        ref={audioRef}
        src="/music/song.mp3"
        loop
        preload="none"
        onError={() => setAudioAvailable(false)}
      />

      {!opened ? (
        <EnvelopeScene onOpen={handleOpenGift} />
      ) : (
        <main className="relative w-full">
          {/* Visible comfortable mute button after envelope tap */}
          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={muted ? 'Unmute background music' : 'Mute background music'}
            className="fixed top-4 right-4 z-40 min-w-[44px] min-h-[44px] rounded-full bg-[#14182E]/70 backdrop-blur-md border border-[#FFF8F0]/25 text-[#FFF8F0] flex items-center justify-center shadow-lg hover:bg-[#14182E]/90 transition-colors cursor-pointer"
          >
            {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>

          {/* Signature jasmine string that draws down the page as Sanju scrolls */}
          <JasmineString visible={opened} progress={scrollProgress} darkTone={darkGarland} />

          {/* Exact scene order */}
          <HeartHandsScene ready={opened} />
          <TempleDiaryScene />
          <HeroHorseScene />
          <MondayFlowersScene />
          <LittleThingsScene />
          <PolaroidsScene />
          <MidnightFinaleScene onReplay={handleReplay} />
        </main>
      )}
    </div>
  );
}
