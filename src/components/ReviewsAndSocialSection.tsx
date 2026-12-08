import { ArrowUpRight, Heart, Instagram, Star } from 'lucide-react';
import { GOOGLE_REVIEWS, INSTAGRAM_FEED_POSTS, JANNAL_CONTACT } from '../data/jannalData';

export function ReviewsAndSocialSection() {
  return (
    <section
      id="reviews"
      aria-label="Guest reviews and Instagram feed"
      className="overflow-hidden bg-[#FAFAFA] py-20 text-[#050505] sm:py-28"
    >
      <div className="mx-auto mb-12 w-[min(88%,1280px)]">
        <div className="flex flex-col justify-between gap-6 border-b border-black/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-[#854E04] uppercase">
              Google Reviews · Express Avenue Mall
            </p>
            <h2 className="font-display text-[clamp(2.5rem,4.5vw,3.9rem)] font-normal leading-[0.95] text-[#050505]">
              Loved across Chennai
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-[#050505]/75">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#050505] tabular-nums">
              <Star className="h-4 w-4 fill-[#BF740F] text-[#BF740F]" />
              4.9 / 5.0 Average Rating
            </span>
            <span aria-hidden="true">·</span>
            <a
              href={JANNAL_CONTACT.googleListingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#BD2734] underline-offset-4 hover:underline"
            >
              Read Google Listing
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Dual-Track Testimonials Marquee */}
      <div className="marquee-pause-hover mb-20 space-y-5">
        <div className="animate-marquee gap-5 px-4">
          {[...GOOGLE_REVIEWS, ...GOOGLE_REVIEWS].map((review, idx) => (
            <article
              key={`${review.id}-${idx}`}
              className="flex w-[320px] shrink-0 flex-col justify-between rounded-2xl border border-black/10 bg-white p-6 shadow-sm sm:w-[380px]"
            >
              <div>
                <div className="mb-3 flex items-center gap-1 text-[#BF740F]" aria-label="5 out of 5 stars">
                  {Array.from({ length: review.rating }).map((_, s) => (
                    <Star key={s} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mb-5 text-[15px] leading-relaxed text-[#050505]/85">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>
              <div className="border-t border-black/10 pt-3 text-xs text-[#050505]/65">
                <strong className="font-semibold text-[#050505]">{review.author}</strong>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>{review.visitContext}</span>
              </div>
            </article>
          ))}
        </div>

        {/* Outlined Kinetic Display Marquee matching .jmb-scene-7__marquee */}
        <div className="overflow-hidden border-y border-[#BD2734]/20 py-4 select-none">
          <div className="animate-marquee-reverse items-center gap-10 whitespace-nowrap">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} className="flex items-center gap-10">
                <span className="font-display text-[clamp(2rem,4vw,3.4rem)] font-normal tracking-wide text-[#BD2734]">
                  Let&apos;s create memories at EA
                </span>
                <span className="font-display text-[clamp(2rem,4vw,3.4rem)] italic tracking-wide text-stroke-crimson">
                  JANNAL · 3rd Floor Express Avenue
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Instagram Feed Grid (@the.jannal) */}
      <div className="mx-auto w-[min(88%,1280px)]">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-1 text-xs font-semibold tracking-[0.18em] text-[#854E04] uppercase">
              Instagram Feed
            </p>
            <h3 className="font-display text-[clamp(2rem,3.5vw,3rem)] font-normal leading-none text-[#050505]">
              Follow {JANNAL_CONTACT.instagramHandle}
            </h3>
          </div>

          <a
            href={JANNAL_CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic="true"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#BF740F] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#050505] uppercase transition-colors hover:border-[#BD2734] hover:bg-[#BD2734] hover:text-white"
          >
            <Instagram className="h-4 w-4" />
            <span>Open Instagram</span>
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
          {INSTAGRAM_FEED_POSTS.map((post) => (
            <a
              key={post.id}
              href={JANNAL_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="VIEW"
              className="photo-glitch-card group relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#160708]"
            >
              <img
                src={post.image}
                alt={post.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <img
                src={post.image}
                alt=""
                aria-hidden="true"
                className="rgb-layer-r h-full w-full object-cover"
              />
              <img
                src={post.image}
                alt=""
                aria-hidden="true"
                className="rgb-layer-b h-full w-full object-cover"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/35 to-transparent p-3.5 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="mb-2 line-clamp-3 text-xs leading-snug text-white/90">{post.caption}</p>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold tabular-nums text-[#F3D299]">
                  <Heart className="h-3 w-3 fill-current" />
                  {post.likes}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
