"use client";

import { useState } from "react";

import { faqs } from "@/content/landing";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-t border-forest/10 bg-paper py-24 md:py-32"
    >
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div data-reveal>
              <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-clay-deep">
                <span
                  aria-hidden="true"
                  className="h-px w-7 bg-current opacity-50"
                />
                FAQ
              </p>
              <h2 className="mt-5 font-display text-[clamp(2.35rem,5.4vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.03em] text-forest">
                Good questions. <em className="text-clay">Straight answers.</em>
              </h2>
            </div>
            <p
              data-reveal
              className="mt-6 max-w-sm text-base leading-[1.75] text-muted"
            >
              A few things worth knowing before you start looking.
            </p>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="border-t border-forest/15">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index;

                return (
                  <div
                    key={faq.question}
                    data-reveal
                    className="border-b border-forest/15"
                  >
                    <button
                      type="button"
                      id={`faq-button-${index}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="flex min-h-[76px] w-full items-center justify-between gap-6 py-5 text-left"
                    >
                      <span className="font-display text-[1.35rem] leading-snug tracking-[-0.015em] text-forest md:text-[1.5rem]">
                        {faq.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="relative h-7 w-7 shrink-0"
                      >
                        <span className="absolute left-1/2 top-1/2 h-px w-3.5 -translate-x-1/2 -translate-y-1/2 bg-clay-deep" />
                        <span
                          className={`absolute left-1/2 top-1/2 h-3.5 w-px -translate-x-1/2 -translate-y-1/2 bg-clay-deep transition-transform duration-300 ${
                            isOpen ? "rotate-90 opacity-0" : ""
                          }`}
                        />
                      </span>
                    </button>

                    <section
                      id={`faq-panel-${index}`}
                      aria-labelledby={`faq-button-${index}`}
                      inert={!isOpen}
                      className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-2xl pb-6 pr-10 text-[15px] leading-[1.75] text-muted">
                          {faq.answer}
                        </p>
                      </div>
                    </section>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
