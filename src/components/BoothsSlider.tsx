import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { BOOTHS_SLIDER_DATA } from '../data/jannalData';

export function BoothsSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [rippleCoords, setRippleCoords] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });
  const dragStartX = useRef<number | null>(null);

  const current = BOOTHS_SLIDER_DATA[activeIndex];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % BOOTHS_SLIDER_DATA.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + BOOTHS_SLIDER_DATA.length) % BOOTHS_SLIDER_DATA.length);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(dx) > 42) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  const handleImageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setRippleCoords({ x, y, active: true });
  };

  return (
    <section
      id="booths"
      aria-label="Our Booths at Express Avenue"
      className="relative overflow-hidden bg-[#FAFAFA] py-20 text-[#050505] sm:py-28"
    >
      <div className="mx-auto w-[min(88%,1280px)]">
        {/* Scene 2 Editorial Intro matching justmarriedbooth.com asymmetric grid */}
        <div className="mb-14 grid grid-cols-1 items-end gap-8 border-b border-black/10 pb-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="font-display mb-[-8px] text-[clamp(2rem,4vw,3.1rem)] italic leading-none text-[#854E04]">
              A window of memories
            </p>
            <h2 className="font-display text-[clamp(2.65rem,5vw,4.35rem)] font-normal leading-[0.95] tracking-[0.02em] text-[#050505] [text-wrap:balance]">
              Two ways to frame your visit at Express Avenue.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[15px] leading-relaxed text-[#050505]/78 sm:text-base">
              Named after the Tamil word for <strong className="font-semibold text-[#050505]">window</strong>,
              JANNAL blends South-Indian vintage woodwork with studio-grade instant photography. Choose
              between our curtained <strong className="font-semibold text-[#050505]">Classic Photo Booth</strong> or
              our <strong className="font-semibold text-[#050505]">Mirror &amp; Selfie Booth</strong>.
            </p>
          </div>
        </div>

        {/* Interactive Slider Stage */}
        <div
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          className="relative grid grid-cols-1 items-center gap-10 select-none lg:grid-cols-12 lg:gap-14"
        >
          {/* Left Visual Composition (Primary + Secondary floating strip photo) */}
          <div className="relative lg:col-span-6">
            <div
              onMouseMove={handleImageMove}
              onMouseLeave={() => setRippleCoords((prev) => ({ ...prev, active: false }))}
              data-cursor="SNAP"
              className="photo-glitch-card group relative aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-[#160708] shadow-[0_24px_60px_rgba(22,7,8,0.14)]"
            >
              <img
                src={current.image}
                alt={current.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
              {/* Chromatic RGB split layers */}
              <img
                src={current.image}
                alt=""
                aria-hidden="true"
                className="rgb-layer-r h-full w-full object-cover"
              />
              <img
                src={current.image}
                alt=""
                aria-hidden="true"
                className="rgb-layer-b h-full w-full object-cover"
              />
              {/* Liquid lens highlight sheen following pointer */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: rippleCoords.active ? 1 : 0,
                  background: `radial-gradient(circle 220px at ${rippleCoords.x}% ${rippleCoords.y}%, rgba(255,255,255,0.22), transparent 72%)`,
                }}
              />
            </div>

            {/* Secondary Overlapping Framed Photo */}
            <div className="absolute -right-2 -bottom-6 hidden w-[42%] overflow-hidden rounded-2xl border-4 border-[#FAFAFA] bg-white shadow-xl sm:block lg:-right-6">
              <img
                src={current.secondaryImage}
                alt={current.secondaryAlt}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
          </div>

          {/* Right Booth Details */}
          <div className="flex flex-col items-start lg:col-span-6 lg:pl-4">
            <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-[#854E04] uppercase">
              {current.tag}
            </p>
            <h3 className="font-display mb-2 text-[clamp(2.35rem,4vw,3.5rem)] font-normal leading-[0.95] text-[#050505]">
              {current.title}
            </h3>
            <p className="font-display mb-5 text-xl italic text-[#BD2734]">{current.subtitle}</p>
            <p className="mb-7 max-w-xl text-[15px] leading-relaxed text-[#050505]/78 sm:text-base">
              {current.description}
            </p>

            <ul className="mb-8 space-y-3 border-t border-black/10 pt-6">
              {current.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#050505]/85">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#BD2734]/40 text-[#BD2734]">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Controls Row: Prev/Next + Elongated Pill Dots matching jmb-experience-slider__dots */}
            <div className="flex w-full flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-6">
              <div className="flex items-center gap-3" role="tablist" aria-label="Choose booth">
                {BOOTHS_SLIDER_DATA.map((booth, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={booth.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`View ${booth.title}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-4 cursor-pointer rounded-full border-[1.5px] border-[#BD2734] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        active ? 'w-16 bg-[#BD2734]' : 'w-4 bg-transparent hover:scale-110'
                      }`}
                    />
                  );
                })}
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous booth"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-black/15 text-[#050505] transition-colors hover:border-[#BD2734] hover:bg-[#BD2734] hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next booth"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-black/15 text-[#050505] transition-colors hover:border-[#BD2734] hover:bg-[#BD2734] hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
