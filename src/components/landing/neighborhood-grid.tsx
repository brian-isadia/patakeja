"use client";

import Image from "next/image";

import {
  EXPLORE_ESTATE_EVENT,
  formatKes,
  neighborhoods,
} from "@/content/landing";

const CARD_SPANS = [
  "sm:col-span-2 lg:col-span-5 lg:row-span-2 min-h-[380px] lg:min-h-0",
  "lg:col-span-4 min-h-[300px]",
  "lg:col-span-3 min-h-[300px]",
  "lg:col-span-3 min-h-[300px]",
  "lg:col-span-4 min-h-[300px]",
];

export function NeighborhoodGrid() {
  return (
    <section
      id="neighbourhoods"
      className="relative overflow-hidden bg-paper py-24 md:py-32"
    >
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10 lg:px-14">
        <div data-reveal>
          <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-clay-deep">
            <span
              aria-hidden="true"
              className="h-px w-7 bg-current opacity-50"
            />
            EXPLORE KENYA
          </p>
          <h2 className="mt-5 max-w-4xl font-display text-[clamp(2.35rem,5.4vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.03em] text-forest">
            Find your <em className="text-clay">corner of Kenya.</em>
          </h2>
        </div>
        <p
          data-reveal
          className="mt-6 max-w-xl text-base leading-[1.75] text-muted md:text-lg"
        >
          Five sought-after neighbourhoods across Nairobi and Kiambu, each with
          its own rhythm. Pick a spot and see what’s open there.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[19rem] lg:grid-cols-12 lg:gap-5">
          {neighborhoods.map((neighborhood, index) => (
            <article
              key={neighborhood.name}
              data-reveal
              className={`group relative isolate overflow-hidden rounded-[1.75rem] bg-forest text-cream ${CARD_SPANS[index] ?? ""}`}
            >
              <Image
                src={neighborhood.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 42vw, (min-width: 640px) 50vw, 100vw"
                placeholder="blur"
                className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] group-focus-within:scale-[1.05]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-forest via-forest/35 to-forest/5"
              />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 md:p-7">
                <div className="min-w-0">
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-amber">
                    {neighborhood.county}
                  </p>
                  <h3 className="mt-1.5 font-display text-[clamp(2rem,4vw,2.75rem)] leading-none tracking-[-0.03em] text-cream">
                    {neighborhood.name}
                  </h3>
                  <p className="mt-2 text-sm text-cream/75">
                    {neighborhood.tagline}
                  </p>
                  <p className="mt-4 text-xs font-medium text-cream/90">
                    From {formatKes(neighborhood.fromRentKes)} / month
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 -rotate-45 items-center justify-center rounded-full border border-cream/30 bg-forest/20 backdrop-blur-sm transition-[rotate,background-color] duration-300 group-hover:rotate-0 group-hover:bg-clay group-focus-within:rotate-0 group-focus-within:bg-clay"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17 17 7" />
                    <path d="M8 7h9v9" />
                  </svg>
                </span>
              </div>

              <button
                type="button"
                aria-label={`Explore homes in ${neighborhood.name}`}
                onClick={() => {
                  window.dispatchEvent(
                    new CustomEvent(EXPLORE_ESTATE_EVENT, {
                      detail: { estate: neighborhood.name },
                    }),
                  );
                }}
                className="absolute inset-0 z-10 rounded-[1.75rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-clay-bright"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
