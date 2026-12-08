import { useState } from 'react';
import { HOW_IT_WORKS_STEPS } from '../data/jannalData';

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);
  const activeItem = HOW_IT_WORKS_STEPS[activeStep];

  return (
    <section
      id="how-it-works"
      aria-label="How the JANNAL experience works"
      className="bg-[#FAFAFA] py-16 sm:py-24"
    >
      {/* Rounded Crimson Immersion Container matching .jmb-scene-4 */}
      <div className="relative mx-auto w-[min(90%,1280px)] overflow-hidden rounded-[32px] bg-[#BD2734] px-6 py-12 text-white shadow-[0_28px_70px_rgba(189,39,52,0.24)] sm:rounded-[48px] sm:px-12 sm:py-16 lg:rounded-[64px] lg:px-16 lg:py-20">
        {/* Faint atmospheric background image updating with active step */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.16] transition-all duration-500"
          style={{ backgroundImage: `url(${activeItem.image})` }}
        />

        <div className="relative z-10">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:mb-14 md:flex-row md:items-end">
            <div>
              <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-white/75 uppercase">
                Four simple steps
              </p>
              <h2 className="font-display text-[clamp(2.5rem,4.4vw,3.9rem)] font-normal leading-[0.96] tracking-[0.02em] text-white">
                How the experience works
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-white/80">
              Hover or tap any step to preview what happens inside our Express Avenue Mall booth.
            </p>
          </div>

          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* 4 Interactive Rows with hairline separators */}
            <div className="lg:col-span-9">
              {HOW_IT_WORKS_STEPS.map((step, idx) => {
                const isActive = idx === activeStep;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onMouseEnter={() => setActiveStep(idx)}
                    onFocus={() => setActiveStep(idx)}
                    onClick={() => setActiveStep(idx)}
                    className={`group grid w-full grid-cols-[64px_1fr] items-center gap-4 border-t border-white/35 py-6 text-left transition-all duration-300 last:border-b sm:grid-cols-[120px_1fr] sm:py-7 ${
                      isActive ? 'opacity-100' : 'opacity-75 hover:opacity-100'
                    }`}
                  >
                    <span
                      className={`font-display text-[clamp(2.75rem,5.5vw,4.75rem)] leading-[0.82] tabular-nums transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isActive ? 'translate-x-2 text-white' : 'text-white/45 group-hover:text-white/80'
                      }`}
                    >
                      {step.number}
                    </span>

                    <div className="space-y-1.5">
                      <h3
                        className={`font-display text-[clamp(1.65rem,2.6vw,2.35rem)] font-normal leading-[0.98] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isActive ? 'translate-x-2 text-white' : 'text-white/65 group-hover:text-white'
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p className="max-w-xl text-sm leading-relaxed text-white/85 sm:text-[15px]">
                        {step.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Circular Preview Bubble matching .jmb-scene-4__bubble */}
            <div className="flex flex-col items-center justify-center lg:col-span-3">
              <div className="relative aspect-square w-48 overflow-hidden rounded-full border-4 border-white/25 bg-[#701119] shadow-[0_18px_45px_rgba(88,0,0,0.32)] sm:w-56">
                <img
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                />
              </div>
              <span className="mt-4 text-xs font-medium tracking-[0.16em] text-white/85 uppercase tabular-nums">
                Step {activeItem.number} · {activeItem.title}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
