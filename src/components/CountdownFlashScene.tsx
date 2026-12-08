import { useEffect, useRef, useState } from 'react';
import { launchConfettiBurst, soundEngine } from '../utils/audioAndEffects';

export function CountdownFlashScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftCurtainRef = useRef<HTMLDivElement>(null);
  const rightCurtainRef = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const [stepNum, setStepNum] = useState<'3' | '2' | '1' | 'FLASH'>('3');
  const [manualFlashTriggered, setManualFlashTriggered] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !window.gsap || !window.ScrollTrigger || !containerRef.current) {
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    let lastFlashStage = '';

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=130%',
          scrub: 0.7,
          pin: true,
          onUpdate: (self: { progress: number }) => {
            const p = self.progress;
            let next: '3' | '2' | '1' | 'FLASH' = '3';
            if (p >= 0.78) next = 'FLASH';
            else if (p >= 0.52) next = '1';
            else if (p >= 0.26) next = '2';

            setStepNum(next);
            if (next === 'FLASH' && lastFlashStage !== 'FLASH') {
              lastFlashStage = 'FLASH';
              soundEngine.playShutterClick();
            } else if (next !== lastFlashStage) {
              lastFlashStage = next;
              soundEngine.playBeep(next === '3' ? 540 : next === '2' ? 620 : 720);
            }
          },
        },
      });

      tl.to(
        leftCurtainRef.current,
        { xPercent: -72, duration: 0.7, ease: 'power2.inOut' },
        0,
      );
      tl.to(
        rightCurtainRef.current,
        { xPercent: 72, duration: 0.7, ease: 'power2.inOut' },
        0,
      );
      tl.fromTo(
        flashRef.current,
        { opacity: 0 },
        { opacity: 0.92, duration: 0.14, ease: 'power2.in' },
        0.78,
      );
      tl.to(
        flashRef.current,
        { opacity: 0, duration: 0.2, ease: 'power2.out' },
        0.92,
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const triggerManualSnap = (e: React.MouseEvent<HTMLButtonElement>) => {
    soundEngine.playShutterClick();
    setStepNum('FLASH');
    setManualFlashTriggered(true);
    launchConfettiBurst(e.clientX, e.clientY);
    window.setTimeout(() => {
      setManualFlashTriggered(false);
    }, 600);
  };

  return (
    <section
      ref={containerRef}
      aria-label="Inside the JANNAL booth countdown"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#120607] text-white"
    >
      {/* Background real photo of JANNAL velvet curtain booth */}
      <img
        src="./images/booth-velvet-curtain.webp"
        alt="Inside view approaching the crimson velvet curtain of JANNAL photo booth"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#120607]/85 via-[#120607]/55 to-[#120607]/90" />

      {/* Animated Parting Velvet Curtains */}
      <div
        ref={leftCurtainRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/2 bg-gradient-to-r from-[#5E0E15] via-[#8F1822] to-[#BD2734] opacity-90 shadow-[inset_-24px_0_40px_rgba(0,0,0,0.45)]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(0,0,0,0.22) 0px, rgba(0,0,0,0.22) 14px, rgba(255,255,255,0.04) 28px, rgba(0,0,0,0.18) 44px)',
        }}
      />
      <div
        ref={rightCurtainRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-1/2 bg-gradient-to-l from-[#5E0E15] via-[#8F1822] to-[#BD2734] opacity-90 shadow-[inset_24px_0_40px_rgba(0,0,0,0.45)]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(0,0,0,0.22) 0px, rgba(0,0,0,0.22) 14px, rgba(255,255,255,0.04) 28px, rgba(0,0,0,0.18) 44px)',
        }}
      />

      {/* Center Viewfinder Stage */}
      <div className="relative z-20 mx-auto flex max-w-2xl flex-col items-center px-6 text-center">
        <p className="mb-4 text-xs font-semibold tracking-[0.22em] text-[#F3D299] uppercase">
          Behind the velvet curtain
        </p>

        <div className="relative mb-6 flex h-44 w-44 items-center justify-center rounded-full border border-[#F3D299]/40 bg-black/35 sm:h-52 sm:w-52">
          <span className="font-display text-[5.5rem] italic leading-none text-white tabular-nums sm:text-[6.5rem]">
            {stepNum === 'FLASH' ? 'Snap!' : stepNum}
          </span>
        </div>

        <h2 className="font-display mb-3 text-[clamp(2.25rem,4.5vw,3.6rem)] font-normal leading-tight text-white [text-wrap:balance]">
          Four poses. One timeless strip.
        </h2>
        <p className="mb-7 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
          Keep scrolling as the curtain parts—or tap the shutter below to test our studio flash right now.
        </p>

        <button
          type="button"
          onClick={triggerManualSnap}
          data-magnetic="true"
          data-cursor="SNAP"
          className="rounded-full border-2 border-white bg-white px-7 py-3 text-xs font-semibold tracking-[0.14em] text-[#BD2734] uppercase transition-all duration-200 hover:bg-[#BD2734] hover:border-[#BD2734] hover:text-white"
        >
          Trigger Camera Flash
        </button>
      </div>

      {/* Full-Screen Camera Flash Overlay */}
      <div
        ref={flashRef}
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-[95] bg-white transition-opacity duration-300 ${
          manualFlashTriggered ? 'opacity-90' : 'opacity-0'
        }`}
      />
    </section>
  );
}
