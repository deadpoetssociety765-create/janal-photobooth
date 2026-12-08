import { useEffect, useRef } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { HERO_COLLAGE_PHOTOS, JANNAL_CONTACT } from '../data/jannalData';
import { HeroBooth3D } from './HeroBooth3D';

interface HeroSectionProps {
  onVisitClick: (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  onExploreBooths: () => void;
}

const TITLE_LETTERS = 'JANNAL'.split('');

export function HeroSection({ onVisitClick, onExploreBooths }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !window.gsap) return;

    const ctx = window.gsap.context(() => {
      window.gsap?.fromTo(
        '.hero-letter',
        { y: 56, opacity: 0, rotateX: -24 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.9,
          stagger: 0.055,
          ease: 'power3.out',
          delay: 0.15,
        },
      );

      window.gsap?.fromTo(
        '.hero-collage-item',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 0.35,
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] overflow-hidden bg-[#160708] pt-20 pb-14 text-white sm:pt-24 sm:pb-20"
    >
      {/* Atmospheric crimson/gold light leak gradient */}
      <div className="light-leak-hero pointer-events-none absolute inset-0 z-0" />

      {/* Rotating circular heritage seal behind center stage matching justmarriedbooth.com */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 z-[1] -translate-x-1/2 -translate-y-1/2 opacity-15"
      >
        <svg viewBox="0 0 420 420" className="h-[min(88vw,680px)] w-[min(88vw,680px)] animate-wheel-spin">
          <defs>
            <path
              id="jannal-hero-wheel"
              d="M 210, 210 m -175, 0 a 175,175 0 1,1 350,0 a 175,175 0 1,1 -350,0"
            />
          </defs>
          <text
            fill="#F3D299"
            fontSize="14"
            letterSpacing="6"
            className="font-display uppercase"
          >
            <textPath href="#jannal-hero-wheel" startOffset="0%">
              A WINDOW OF MEMORIES · EXPRESS AVENUE MALL · CLASSIC PHOTO STRIPS · CHENNAI ·
            </textPath>
          </text>
        </svg>
      </div>

      {/* Main Split Editorial Layout */}
      <div className="relative z-10 mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:min-h-[calc(100svh-8rem)] lg:grid-cols-12 lg:gap-8">
        {/* Left Copy + Kinetic JANNAL Title + CTA */}
        <div className="flex flex-col items-start lg:col-span-6">
          <p className="mb-4 text-xs font-medium tracking-[0.22em] text-[#F3D299] uppercase">
            {JANNAL_CONTACT.tamilName} · 3rd Floor, Express Avenue Mall · Royapettah
          </p>

          <h1
            className="font-display mb-4 flex flex-wrap overflow-hidden text-[clamp(4.25rem,11vw,7.5rem)] font-normal leading-[0.86] tracking-[0.04em] text-white"
            aria-label="JANNAL"
          >
            {TITLE_LETTERS.map((ch, idx) => (
              <span key={idx} className="hero-letter inline-block">
                {ch}
              </span>
            ))}
          </h1>

          <p className="font-display mb-5 max-w-xl text-[clamp(1.65rem,3vw,2.35rem)] italic leading-[1.15] text-[#F7ECE0] [text-wrap:balance]">
            Chennai&apos;s vintage walk-in photo booth &amp; mirror selfie studio.
          </p>

          <p className="mb-8 max-w-lg text-[15px] leading-relaxed text-white/80 sm:text-base">
            Step behind heavy crimson velvet curtains in the heart of Express Avenue Mall. Four candid
            poses, a 3-2-1 studio flash, and two warm film-perforated photo strips in your hands for
            just <strong className="font-semibold text-white">₹299</strong>.
          </p>

          {/* Single Primary CTA + Clean Secondary Anchor */}
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="#find-us"
              onClick={(e) => {
                e.preventDefault();
                onVisitClick(e);
              }}
              data-magnetic="true"
              data-cursor="SNAP"
              className="inline-flex items-center gap-2.5 rounded-full border-2 border-[#BD2734] bg-[#BD2734] px-7 py-3.5 text-xs font-semibold tracking-[0.12em] text-white uppercase shadow-lg transition-all duration-200 hover:bg-white hover:border-white hover:text-[#BD2734]"
            >
              Visit Us at EA
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onExploreBooths}
              className="text-xs font-semibold tracking-[0.14em] text-white/85 uppercase underline decoration-[#BF740F] decoration-1 underline-offset-8 transition-colors hover:text-[#F3D299]"
            >
              Explore Our Booths
            </button>
          </div>

          {/* Unboxed Clean Metadata Strip (Zero Pills) */}
          <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/15 pt-5 text-xs tracking-[0.06em] text-white/75 tabular-nums">
            <span>{JANNAL_CONTACT.ratingSummary}</span>
            <span aria-hidden="true">·</span>
            <span>{JANNAL_CONTACT.hoursDisplay}</span>
            <span aria-hidden="true">·</span>
            <span>{JANNAL_CONTACT.priceHeadline}</span>
          </div>
        </div>

        {/* Right Stage: Interactive 3D Booth + Floating Collage of Real Uploaded Photos */}
        <div className="relative flex flex-col items-center lg:col-span-6">
          {/* 3D Interactive Canvas Viewport */}
          <div className="relative h-[400px] w-full sm:h-[480px] lg:h-[540px]">
            <HeroBooth3D />
          </div>

          {/* Floating Real-Photo Collage Strip anchored neatly at the lower edge */}
          <div className="relative z-20 -mt-10 grid w-full max-w-[540px] grid-cols-4 gap-2.5 sm:gap-3.5">
            {HERO_COLLAGE_PHOTOS.map((photo, index) => (
              <a
                key={photo.src}
                href="#gallery"
                data-cursor="VIEW"
                className="hero-collage-item photo-glitch-card group relative block overflow-hidden rounded-lg border border-white/20 bg-[#250D10] p-1 shadow-xl transition-transform duration-300 hover:-translate-y-2"
                style={{
                  transform: `rotate(${index % 2 === 0 ? -2.2 : 2.2}deg)`,
                }}
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="eager"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <img
                    src={photo.src}
                    alt=""
                    aria-hidden="true"
                    className="rgb-layer-r h-full w-full object-cover"
                  />
                  <img
                    src={photo.src}
                    alt=""
                    aria-hidden="true"
                    className="rgb-layer-b h-full w-full object-cover"
                  />
                </div>
                <span className="mt-1 block truncate px-0.5 text-center text-[10px] font-medium tracking-wide text-white/85">
                  {photo.label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Cue Indicator */}
      <div className="relative z-10 mt-8 flex justify-center lg:mt-4">
        <a
          href="#booths"
          onClick={(e) => {
            e.preventDefault();
            onExploreBooths();
          }}
          className="flex flex-col items-center gap-1.5 text-[11px] font-medium tracking-[0.22em] text-white/65 uppercase transition-colors hover:text-white"
        >
          <span>Scroll to step inside</span>
          <span className="block h-5 w-[1px] bg-gradient-to-b from-white/70 to-transparent" />
        </a>
      </div>
    </section>
  );
}
