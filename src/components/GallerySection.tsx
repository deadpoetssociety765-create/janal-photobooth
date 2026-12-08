import { useEffect, useRef, useState } from 'react';
import { Expand, Printer, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/jannalData';

export function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stripSlotRef = useRef<HTMLDivElement>(null);
  const [printed, setPrinted] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'All' | GalleryItem['category']>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const el = stripSlotRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setPrinted(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setPrinted(true);
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxItem]);

  const categories: Array<'All' | GalleryItem['category']> = [
    'All',
    'Photo Strips',
    'Keepsakes',
    'The Booth',
    'Press',
  ];

  const visibleItems =
    activeFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      aria-label="JANNAL Photo Strips and Keepsake Gallery"
      className="relative overflow-hidden bg-[#FAFAFA] py-20 text-[#050505] sm:py-28"
    >
      <div className="mx-auto w-[min(88%,1280px)]">
        {/* Scene 5 Curved SVG Eyebrow & Crimson Editorial Headline matching justmarriedbooth.com */}
        <div className="mx-auto mb-14 flex max-w-3xl flex-col items-center text-center">
          <svg
            viewBox="0 0 640 86"
            className="mb-[-14px] w-[min(86vw,440px)] overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <path id="jannal-gallery-arc" d="M 40,76 Q 320,12 600,76" />
            </defs>
            <text
              fill="#050505"
              fontSize="16"
              letterSpacing="1.6"
              className="font-body font-medium"
            >
              <textPath href="#jannal-gallery-arc" startOffset="50%" textAnchor="middle">
                Most mall photos stay buried in your camera roll
              </textPath>
            </text>
          </svg>

          <h2 className="font-display mb-4 text-[clamp(2.75rem,5.4vw,4.5rem)] font-normal leading-[0.94] tracking-[0.02em] text-[#BD2734] [text-wrap:balance]">
            A different kind of Chennai keepsake
          </h2>

          <p className="max-w-lg text-[15px] leading-relaxed text-[#050505]/75 sm:text-base">
            Hold onto warm film-perforated strips, carved wooden magnetic frames, and wax-sealed Anjal
            envelopes crafted inside Express Avenue Mall.
          </p>
        </div>

        {/* Physical Photo-Strip Printing Slot Feature */}
        <div
          ref={stripSlotRef}
          className="mb-16 grid grid-cols-1 items-center gap-10 rounded-[28px] border border-black/10 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12"
        >
          <div className="flex flex-col items-start lg:col-span-5">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#854E04] uppercase">
              <Printer className="h-4 w-4" />
              <span>Instant Dispenser Slot</span>
            </div>
            <h3 className="font-display mb-3 text-[clamp(2rem,3.4vw,2.9rem)] font-normal leading-[1] text-[#050505]">
              Freshly printed in seconds.
            </h3>
            <p className="mb-6 text-[15px] leading-relaxed text-[#050505]/78">
              As soon as your fourth flash pops, our brass chute glides out two identical, glossy
              photo strips—cut, perforated, and dry to the touch before you even step through the
              curtain.
            </p>
            <button
              type="button"
              onClick={() => {
                setPrinted(false);
                window.setTimeout(() => setPrinted(true), 80);
              }}
              className="rounded-full border border-[#BF740F] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#050505] uppercase transition-colors hover:border-[#BD2734] hover:bg-[#BD2734] hover:text-white"
            >
              Replay Print Animation
            </button>
          </div>

          {/* Analog Brass Slot + Sliding Photo Strip */}
          <div className="relative flex flex-col items-center overflow-hidden rounded-2xl bg-[#160708] px-6 pt-8 pb-10 lg:col-span-7">
            {/* Mechanical Brass Dispenser Slot */}
            <div className="relative z-20 flex h-5 w-[min(90%,340px)] items-center justify-center rounded-full border-2 border-[#BF740F] bg-[#0B0404] shadow-[0_6px_18px_rgba(0,0,0,0.65)]">
              <div className="h-1.5 w-[86%] rounded-full bg-black" />
            </div>

            {/* Printing Photo Strip Sliding Out */}
            <div className="relative z-10 -mt-1.5 w-[min(78%,270px)] overflow-hidden">
              <div
                className="transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: printed ? 'translateY(0%)' : 'translateY(-102%)',
                }}
              >
                <div className="rounded-b-xl border-x-4 border-b-4 border-[#F5ECE0] bg-[#F5ECE0] p-2 shadow-2xl">
                  <img
                    src="./images/strips-wall.webp"
                    alt="Printed JANNAL four-pose golden photo strip sliding out of the dispenser"
                    loading="lazy"
                    className="aspect-[9/14] w-full rounded object-cover"
                  />
                  <div className="mt-2 flex items-center justify-between px-1 text-[11px] font-semibold tracking-[0.12em] text-[#BD2734] uppercase tabular-nums">
                    <span>JANNAL · EA MALL</span>
                    <span>2 STRIPS · ₹299</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Category Filter Tabs */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-black/[0.04] p-1.5">
            {categories.map((cat) => {
              const active = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveFilter(cat)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold tracking-wide whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#BD2734] text-white shadow-sm'
                      : 'text-[#050505]/70 hover:text-[#050505]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <p className="text-xs tracking-[0.08em] text-[#050505]/60 uppercase tabular-nums">
            {visibleItems.length} studio captures
          </p>
        </div>

        {/* Polaroid / Photo-Strip Grid with Hover Tilt & RGB-Split */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              data-cursor="VIEW"
              className="photo-glitch-card group flex flex-col rounded-2xl border border-black/10 bg-white p-4 text-left shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_22px_45px_rgba(22,7,8,0.12)]"
              style={{
                transform: `rotate(${item.rotation}deg)`,
              }}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#160708]">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <img
                  src={item.image}
                  alt=""
                  aria-hidden="true"
                  className="rgb-layer-r h-full w-full object-cover"
                />
                <img
                  src={item.image}
                  alt=""
                  aria-hidden="true"
                  className="rgb-layer-b h-full w-full object-cover"
                />
                <span className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#050505] opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>
              </div>

              <div className="mt-4 flex flex-col gap-1 px-1">
                <span className="text-[11px] font-semibold tracking-[0.14em] text-[#854E04] uppercase">
                  {item.category}
                </span>
                <h3 className="font-display text-2xl font-normal text-[#050505]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#050505]/70">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[92vh] w-full max-w-4xl grid-cols-1 overflow-hidden rounded-3xl bg-[#FAFAFA] text-[#050505] shadow-2xl md:grid-cols-12"
          >
            <button
              type="button"
              aria-label="Close gallery lightbox"
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#050505] shadow-md transition-colors hover:bg-[#BD2734] hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="bg-[#160708] md:col-span-7">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.alt}
                className="max-h-[65vh] w-full object-contain md:h-full md:max-h-[82vh]"
              />
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-8 md:col-span-5">
              <p className="mb-2 text-xs font-semibold tracking-[0.16em] text-[#854E04] uppercase">
                {lightboxItem.category}
              </p>
              <h3 className="font-display mb-3 text-3xl font-normal text-[#050505] sm:text-4xl">
                {lightboxItem.title}
              </h3>
              <p className="mb-6 text-sm leading-relaxed text-[#050505]/78 sm:text-base">
                {lightboxItem.caption}
              </p>
              <p className="border-t border-black/10 pt-4 text-xs tracking-wide text-[#050505]/60">
                Shot &amp; printed on location at JANNAL · Express Avenue Mall, Chennai
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
