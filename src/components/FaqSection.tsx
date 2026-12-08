import { useState } from 'react';
import { FAQ_ITEMS } from '../data/jannalData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const leftColumn = FAQ_ITEMS.filter((_, i) => i % 2 === 0);
  const rightColumn = FAQ_ITEMS.filter((_, i) => i % 2 === 1);

  const renderColumn = (items: typeof FAQ_ITEMS) => (
    <div className="border-b border-black/70">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="border-t border-black/70">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`panel-${item.id}`}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="grid w-full grid-cols-[1fr_24px] items-center gap-5 py-4 text-left text-[17px] font-bold leading-snug text-[#050505] transition-colors hover:text-[#BD2734] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BD2734] sm:min-h-[64px] sm:text-[19px]"
            >
              <span>{item.question}</span>
              {/* Circular Plus/Close Toggle matching .jmb-scene-6__toggle */}
              <span
                aria-hidden="true"
                className={`relative block h-[20px] w-[20px] rounded-full border-[1.5px] border-current transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isOpen ? 'rotate-45 text-[#BD2734]' : 'rotate-0'
                }`}
              >
                <span className="absolute top-1/2 left-1/2 h-[1.5px] w-[9px] -translate-x-1/2 -translate-y-1/2 bg-current" />
                <span className="absolute top-1/2 left-1/2 h-[9px] w-[1.5px] -translate-x-1/2 -translate-y-1/2 bg-current" />
              </span>
            </button>

            <div
              id={`panel-${item.id}`}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-5 pr-8 text-[15px] leading-relaxed text-[#050505]/78">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-[#FAFAFA] py-20 text-[#050505] sm:py-24"
    >
      <div className="mx-auto w-[min(88%,1280px)]">
        <h2
          id="faq-heading"
          className="font-display mb-12 text-[clamp(2.65rem,4.4vw,3.9rem)] font-normal leading-[0.98] tracking-[0.02em] text-[#BD2734]"
        >
          Frequently
          <br />
          asked questions
        </h2>

        <div className="grid grid-cols-1 gap-x-14 gap-y-0 lg:grid-cols-2 lg:gap-x-20">
          {renderColumn(leftColumn)}
          {renderColumn(rightColumn)}
        </div>
      </div>
    </section>
  );
}
