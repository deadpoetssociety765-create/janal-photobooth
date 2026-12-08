import { ArrowRight, Clock, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { JANNAL_CONTACT } from '../data/jannalData';

export function FindUsAndFooter() {
  return (
    <div className="jannal-champagne-bg text-[#050505]">
      {/* Scene 8A: Find Us at Express Avenue Mall (styled after jmb-scene-7 rounded CTA rows + map) */}
      <section id="find-us" aria-labelledby="find-us-heading" className="pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="mx-auto w-[min(88%,1280px)]">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Heading & Express Avenue Details */}
            <div className="lg:col-span-5">
              <p className="mb-2.5 text-sm font-semibold tracking-[0.14em] text-[#854E04] uppercase">
                Find Us in Chennai
              </p>
              <h2
                id="find-us-heading"
                className="font-display mb-5 text-[clamp(2.5rem,4vw,3.6rem)] font-normal leading-[0.94] tracking-[0.01em] text-[#050505] [text-wrap:balance]"
              >
                Step inside at Express Avenue Mall
              </h2>
              <p className="mb-7 max-w-md text-[15px] leading-relaxed text-[#050505]/78">
                Drop by between shopping, coffee, or a movie at Escape Cinemas. Our booth sits on
                the 3rd Floor right beside the main escalators.
              </p>

              <div className="space-y-4 border-t border-black/15 pt-6 text-sm text-[#050505]/85">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#BD2734]" />
                  <div>
                    <p className="font-semibold text-[#050505]">{JANNAL_CONTACT.addressLine1}</p>
                    <p className="text-[#050505]/70">{JANNAL_CONTACT.addressLine2}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#BD2734]" />
                  <div>
                    <p className="font-semibold text-[#050505]">{JANNAL_CONTACT.hoursDisplay}</p>
                    <p className="text-[#050505]/70">Walk-ins welcome all day · No booking needed</p>
                  </div>
                </div>
              </div>

              {/* Rounded Gold-Bordered Action Rows matching .jmb-scene-7__cta */}
              <div className="mt-8 grid gap-3.5">
                <a
                  href={JANNAL_CONTACT.phoneHref}
                  data-magnetic="true"
                  className="group flex min-h-[72px] items-center justify-between rounded-[18px] border border-[#BF740F] px-6 py-4 text-lg font-semibold text-[#050505] transition-all duration-300 hover:border-[#BD2734] hover:bg-[#BD2734] hover:text-white sm:px-8 sm:text-xl"
                >
                  <span className="flex items-center gap-3">
                    <Phone className="h-5 w-5" />
                    <span>Call {JANNAL_CONTACT.phoneDisplay}</span>
                  </span>
                  <ArrowRight className="h-5 w-5 -rotate-45 transition-transform duration-300 group-hover:rotate-0" />
                </a>

                <a
                  href={JANNAL_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-magnetic="true"
                  className="group flex min-h-[72px] items-center justify-between rounded-[18px] border border-[#BF740F] px-6 py-4 text-lg font-semibold text-[#050505] transition-all duration-300 hover:border-[#BD2734] hover:bg-[#BD2734] hover:text-white sm:px-8 sm:text-xl"
                >
                  <span className="flex items-center gap-3">
                    <MessageCircle className="h-5 w-5" />
                    <span>WhatsApp {JANNAL_CONTACT.phoneDisplay}</span>
                  </span>
                  <ArrowRight className="h-5 w-5 -rotate-45 transition-transform duration-300 group-hover:rotate-0" />
                </a>

                <a
                  href={JANNAL_CONTACT.googleListingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-magnetic="true"
                  className="group flex min-h-[72px] items-center justify-between rounded-[18px] border border-[#BF740F] px-6 py-4 text-lg font-semibold text-[#050505] transition-all duration-300 hover:border-[#BD2734] hover:bg-[#BD2734] hover:text-white sm:px-8 sm:text-xl"
                >
                  <span className="flex items-center gap-3">
                    <MapPin className="h-5 w-5" />
                    <span>Open EA Mall Pin on Google</span>
                  </span>
                  <ArrowRight className="h-5 w-5 -rotate-45 transition-transform duration-300 group-hover:rotate-0" />
                </a>
              </div>
            </div>

            {/* Right Column: Embedded Google Map + Real Storefront Photo */}
            <div className="space-y-5 lg:col-span-7">
              <div className="overflow-hidden rounded-[26px] border border-[#BF740F]/35 bg-white shadow-[0_20px_50px_rgba(80,50,15,0.1)]">
                <iframe
                  title="JANNAL Photo Booth at Express Avenue Mall, Royapettah, Chennai"
                  src="https://maps.google.com/maps?q=Express%20Avenue%20Mall%20Royapettah%20Chennai&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[340px] w-full border-0 sm:h-[400px]"
                />
              </div>

              <div className="grid grid-cols-1 items-center gap-4 rounded-[22px] border border-[#BF740F]/30 bg-white/70 p-4 sm:grid-cols-12">
                <img
                  src="./images/booth-ea-front.webp"
                  alt="JANNAL booth storefront inside Express Avenue Mall near Lifestyle and Crocs"
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-xl object-cover sm:col-span-5"
                />
                <div className="px-2 sm:col-span-7">
                  <p className="mb-1 text-xs font-semibold tracking-[0.16em] text-[#854E04] uppercase">
                    How to spot us
                  </p>
                  <h3 className="font-display mb-1.5 text-2xl text-[#050505]">
                    3rd Floor · Beside Lifestyle &amp; Escalators
                  </h3>
                  <p className="text-sm leading-relaxed text-[#050505]/75">
                    Look for the dark terracotta tiled roof, warm glowing lanterns, and stained-glass
                    wooden window frame right next to the 3rd-floor atrium escalator.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scene 8B: 4-Column Footer matching .jmb-scene-8__grid */}
      <footer className="border-t border-black/15 py-16 sm:py-20">
        <div className="mx-auto w-[min(88%,1280px)]">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.75fr_0.75fr_1fr] lg:gap-14">
            {/* Column 1: Brand Wordmark & Story */}
            <div>
              <a
                href="#hero"
                className="font-display inline-block text-4xl font-semibold tracking-[0.1em] text-[#BD2734]"
              >
                JANNAL
              </a>
              <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-[#050505]/78">
                A vintage walk-in photo booth &amp; mirror selfie studio inside Express Avenue Mall,
                Chennai. Crafted for tangible analog memories.
              </p>
            </div>

            {/* Column 2: Explore */}
            <div className="flex flex-col gap-2 text-sm">
              <strong className="mb-3 text-sm font-bold text-[#050505]">Explore</strong>
              <a href="#booths" className="w-fit hover:underline underline-offset-4">
                Our Booths
              </a>
              <a href="#how-it-works" className="w-fit hover:underline underline-offset-4">
                How It Works
              </a>
              <a href="#gallery" className="w-fit hover:underline underline-offset-4">
                Photo Gallery
              </a>
              <a href="#faq" className="w-fit hover:underline underline-offset-4">
                FAQ
              </a>
            </div>

            {/* Column 3: Connect */}
            <div className="flex flex-col gap-2 text-sm">
              <strong className="mb-3 text-sm font-bold text-[#050505]">Connect</strong>
              <a
                href={JANNAL_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-1.5 hover:underline underline-offset-4"
              >
                <Instagram className="h-3.5 w-3.5 text-[#BD2734]" />
                <span>Instagram ({JANNAL_CONTACT.instagramHandle})</span>
              </a>
              <a
                href={JANNAL_CONTACT.phoneHref}
                className="inline-flex w-fit items-center gap-1.5 tabular-nums hover:underline underline-offset-4"
              >
                <Phone className="h-3.5 w-3.5 text-[#BD2734]" />
                <span>{JANNAL_CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={JANNAL_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit hover:underline underline-offset-4"
              >
                WhatsApp Studio
              </a>
              <a
                href={JANNAL_CONTACT.googleListingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit hover:underline underline-offset-4"
              >
                Google Maps Reviews
              </a>
            </div>

            {/* Column 4: Location & Hours */}
            <div className="flex flex-col gap-2 text-sm text-[#050505]/80">
              <strong className="mb-3 text-sm font-bold text-[#050505]">Visit Express Avenue</strong>
              <p>3rd Floor, Express Avenue Mall</p>
              <p>Whites Road, Royapettah, Chennai 600014</p>
              <p className="pt-1 font-medium text-[#854E04]">{JANNAL_CONTACT.hoursDisplay}</p>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-black/10 pt-6 text-xs text-[#050505]/65 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} JANNAL — The Photobooth, Chennai. All rights reserved.</p>
            <p>Walk-in studio · Classic Strips ₹299 · Express Avenue Mall</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
