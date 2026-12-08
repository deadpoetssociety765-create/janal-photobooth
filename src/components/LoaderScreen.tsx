import { useEffect, useState } from 'react';
import { soundEngine } from '../utils/audioAndEffects';

interface LoaderScreenProps {
  onComplete: () => void;
}

export function LoaderScreen({ onComplete }: LoaderScreenProps) {
  const [progress, setProgress] = useState(0);
  const [countdown, setCountdown] = useState<'3' | '2' | '1' | 'FLASH'>('3');
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(100);
      setExiting(true);
      const t = window.setTimeout(onComplete, 200);
      return () => window.clearTimeout(t);
    }

    const start = performance.now();
    const duration = 1250;
    let raf = 0;

    const step = (now: number) => {
      const ratio = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - ratio, 2.2);
      const pct = Math.round(eased * 100);
      setProgress(pct);

      if (ratio < 0.33) {
        setCountdown('3');
      } else if (ratio < 0.66) {
        setCountdown('2');
      } else if (ratio < 0.94) {
        setCountdown('1');
      } else {
        setCountdown('FLASH');
      }

      if (ratio < 1) {
        raf = requestAnimationFrame(step);
      } else {
        soundEngine.playShutterClick();
        setExiting(true);
        window.setTimeout(onComplete, 480);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  return (
    <div
      role="status"
      aria-label="Loading JANNAL experience"
      className={`fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#BD2734] text-white transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Flash burst right as countdown hits FLASH */}
      <div
        className={`pointer-events-none fixed inset-0 bg-white transition-opacity duration-200 ${
          countdown === 'FLASH' && !exiting ? 'opacity-75' : 'opacity-0'
        }`}
      />

      {/* Rotating Circular Heritage Seal Ring matching justmarriedbooth.com loader */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20">
        <svg viewBox="0 0 360 360" className="h-[min(78vw,540px)] w-[min(78vw,540px)] animate-wheel-spin">
          <defs>
            <path
              id="jannal-loader-ring"
              d="M 180, 180 m -140, 0 a 140,140 0 1,1 280,0 a 140,140 0 1,1 -280,0"
            />
          </defs>
          <text
            fill="#FFFFFF"
            fontSize="13"
            letterSpacing="4.5"
            className="font-body uppercase"
          >
            <textPath href="#jannal-loader-ring" startOffset="0%">
              JANNAL · EXPRESS AVENUE CHENNAI · A WINDOW OF MEMORIES · EST. CHENNAI ·
            </textPath>
          </text>
        </svg>
      </div>

      {/* Center Stage: Countdown + Horizontal Track + Wordmark */}
      <div className="relative z-10 flex w-[min(84vw,720px)] flex-col items-center gap-8 px-4">
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="font-display text-5xl tracking-[0.08em] sm:text-6xl">JANNAL</span>
          <p className="text-xs tracking-[0.22em] text-white/80 uppercase">
            Express Avenue Mall · Chennai
          </p>
        </div>

        {/* Countdown Display */}
        <div className="flex items-baseline gap-4">
          <span className="font-display text-6xl italic leading-none tabular-nums sm:text-7xl">
            {countdown === 'FLASH' ? 'Smile' : countdown}
          </span>
        </div>

        {/* Linear Progress Track matching jmb-new-loader__track */}
        <div className="relative w-full">
          <div className="mb-3 flex items-center justify-between text-xs tracking-[0.16em] text-white/85 uppercase">
            <span>Loading booth</span>
            <span className="font-display text-2xl font-normal tabular-nums leading-none">
              {String(progress).padStart(2, '0')}%
            </span>
          </div>
          <div className="relative h-[1px] w-full bg-white/40">
            <div
              className="absolute -top-[2px] left-0 h-[5px] bg-white transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setExiting(true);
            window.setTimeout(onComplete, 200);
          }}
          className="mt-2 text-xs tracking-[0.18em] text-white/75 uppercase underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Enter Studio
        </button>
      </div>
    </div>
  );
}
