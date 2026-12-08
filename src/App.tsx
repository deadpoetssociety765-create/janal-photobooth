import { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { BoothsSlider } from './components/BoothsSlider';
import { CountdownFlashScene } from './components/CountdownFlashScene';
import { FaqSection } from './components/FaqSection';
import { FindUsAndFooter } from './components/FindUsAndFooter';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { LoaderScreen } from './components/LoaderScreen';
import { Navbar } from './components/Navbar';
import { ReviewsAndSocialSection } from './components/ReviewsAndSocialSection';
import { ViewfinderCursor } from './components/ViewfinderCursor';
import { type CdnLenis } from './types/cdn';
import { launchConfettiBurst, soundEngine } from './utils/audioAndEffects';

export default function App() {
  const [loaderDone, setLoaderDone] = useState(false);
  const [muted, setMuted] = useState(true);
  const lenisRef = useRef<CdnLenis | null>(null);

  // Initialize Lenis smooth scroll + GSAP ScrollTrigger sync (respecting prefers-reduced-motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let mounted = true;

    const initLenis = () => {
      if (!mounted || !window.Lenis || lenisRef.current) return;
      const lenis = new window.Lenis({
        duration: 1.1,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisRef.current = lenis;

      lenis.on('scroll', () => {
        window.ScrollTrigger?.update();
      });

      const raf = (time: number) => {
        if (!mounted) return;
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    };

    // Defer slightly so deferred CDN scripts finish loading
    const timer = window.setTimeout(initLenis, 180);
    window.addEventListener('load', initLenis, { once: true });

    return () => {
      mounted = false;
      window.clearTimeout(timer);
      window.removeEventListener('load', initLenis);
      cancelAnimationFrame(rafId);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToTarget = useCallback((targetSelector: string) => {
    const el = document.querySelector(targetSelector) as HTMLElement | null;
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -56 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleVisitClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      launchConfettiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
      soundEngine.playShutterClick();
      scrollToTarget('#find-us');
    },
    [scrollToTarget],
  );

  const toggleAudio = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    soundEngine.setMuted(nextMuted);
    if (!nextMuted) {
      soundEngine.playShutterClick();
    }
  };

  return (
    <div className="relative min-h-screen bg-[#FAFAFA] text-[#050505]">
      {!loaderDone && <LoaderScreen onComplete={() => setLoaderDone(true)} />}

      {/* Analog film grain texture */}
      <div className="film-grain-overlay" aria-hidden="true" />

      {/* Custom viewfinder cursor on desktop */}
      <ViewfinderCursor />

      <Navbar onVisitClick={handleVisitClick} onNavigate={scrollToTarget} />

      <main>
        <HeroSection
          onVisitClick={handleVisitClick}
          onExploreBooths={() => scrollToTarget('#booths')}
        />
        <BoothsSlider />
        <CountdownFlashScene />
        <HowItWorksSection />
        <GallerySection />
        <ReviewsAndSocialSection />
        <FaqSection />
        <FindUsAndFooter />
      </main>

      {/* Bottom-left Audio Shutter Toggle matching .jmb-music-toggle */}
      <button
        type="button"
        onClick={toggleAudio}
        aria-label={muted ? 'Unmute shutter sound effects' : 'Mute shutter sound effects'}
        aria-pressed={!muted}
        className="fixed bottom-5 left-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#854E04]/40 bg-[#FAFAFA] text-[#854E04] shadow-md transition-all duration-200 hover:border-[#BD2734] hover:bg-[#BD2734] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BD2734]"
      >
        {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
      </button>
    </div>
  );
}
