import Image from "next/image";
import type { ReactNode } from "react";
import { Fragment } from "react";

import {
  formatKes,
  heroArrival,
  homes,
  landlordKeys,
  manifestoDetail,
} from "@/content/landing";
import { BrandLockup } from "./brand";

const CONTAINER = "mx-auto w-full max-w-[1400px] px-6 md:px-10 lg:px-14";

const SECTION_H2 =
  "mt-5 font-display text-[clamp(2.35rem,5.4vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.03em]";

const MARQUEE_ITEMS = [
  "Bedsitters",
  "Studios",
  "Single Rooms",
  "1-Bedroom",
  "2-Bedroom",
  "Maisonettes",
  "Bungalows",
];

const MANIFESTO_LEAD = ["House", "hunting", "shouldn’t", "feel", "like", "a"];

const MANIFESTO_ACCENT = ["second", "job."];

const STEPS = [
  {
    number: "01",
    title: "Search with real filters",
    body: "Filter by neighbourhood, home type, and monthly rent in KES. Every result shows whether it’s available, booked, or occupied.",
    icon: "search",
  },
  {
    number: "02",
    title: "See the whole picture",
    body: "Real photos of each room, plus the numbers that matter: rent, deposit, garbage fee, water, Wi-Fi, and parking.",
    icon: "key",
  },
  {
    number: "03",
    title: "Speak to the source",
    body: "Talk directly to the landlord or caretaker who manages the home. No broker games, no surprise fees.",
    icon: "chat",
  },
] as const;

const LANDLORD_BENEFITS = [
  {
    number: "01",
    title: "Post the vacancy in minutes",
    body: "Add your rooms, photos, monthly rent in KES, deposit, and fees — from bedsitters to family homes.",
  },
  {
    number: "02",
    title: "Put the real costs upfront",
    body: "Water, Wi-Fi, parking, garbage fee: when tenants know what to expect, better conversations start sooner.",
  },
  {
    number: "03",
    title: "Keep availability current",
    body: "Mark a unit booked or occupied as soon as it fills, so hopeful tenants only travel for homes that are actually free.",
  },
] as const;

function Eyebrow({
  children,
  className = "text-clay-deep",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] ${className}`}
    >
      <span aria-hidden="true" className="h-px w-7 bg-current opacity-50" />
      {children}
    </p>
  );
}

function ArrowDownIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 5v14" />
      <path d="m6 13 6 6 6-6" />
    </svg>
  );
}

function ArrowRightIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function ArrowUpIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 19V5" />
      <path d="m6 11 6-6 6 6" />
    </svg>
  );
}

function CheckIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m5 12 4.5 4.5L19 7" />
    </svg>
  );
}

function StarIcon({ className = "h-2.5 w-2.5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
    >
      <path d="M12 1.5c.7 5.7 4.8 9.8 10.5 10.5-5.7.7-9.8 4.8-10.5 10.5C11.3 16.8 7.2 12.7 1.5 12 7.2 11.3 11.3 7.2 12 1.5Z" />
    </svg>
  );
}

function StepIcon({ kind }: { kind: "search" | "key" | "chat" }) {
  if (kind === "search") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 4.5 4.5" />
      </svg>
    );
  }

  if (kind === "key") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="8" cy="15" r="4" />
        <path d="m11 12 8.5-8.5" />
        <path d="m16.5 6.5 2.5 2.5" />
        <path d="m14 9 2.5 2.5" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 6.5h14v9.5H9.5L5 19V6.5Z" />
      <path d="M9 10.5h6" />
      <path d="M9 13.5h3.5" />
    </svg>
  );
}

function MarqueeGroup({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div
      className={`flex shrink-0 items-center ${
        duplicate ? "marquee-duplicate" : ""
      }`}
    >
      {MARQUEE_ITEMS.map((item) => (
        <span
          key={item}
          className="flex items-center gap-8 pr-8 text-[11px] font-medium uppercase tracking-[0.22em] text-forest/75"
        >
          {item}
          <StarIcon className="h-2.5 w-2.5 shrink-0 text-clay-bright" />
        </span>
      ))}
    </div>
  );
}

export function HeroSection() {
  const featuredHome = homes[0];

  return (
    <section
      id="top"
      data-hero
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] overflow-hidden bg-forest text-cream"
    >
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div data-hero-bg className="absolute -inset-y-[8%] inset-x-0">
          <Image
            src={heroArrival}
            alt="Sunlit Nairobi apartment living room opening onto a balcony with skyline views at golden hour"
            fill
            preload
            sizes="100vw"
            placeholder="blur"
            className="object-cover object-[68%_center]"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(11,28,22,0.94) 0%, rgba(11,28,22,0.78) 34%, rgba(11,28,22,0.22) 68%, rgba(11,28,22,0.45) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 md:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,28,22,0.55) 0%, rgba(11,28,22,0.72) 45%, rgba(11,28,22,0.95) 100%)",
          }}
        />
        <div aria-hidden="true" className="grain absolute inset-0" />
      </div>

      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-6 pb-28 pt-36 md:px-10 lg:px-14">
        <div className="max-w-[860px]">
          <p
            data-hero-kicker
            className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-amber"
          >
            <span
              aria-hidden="true"
              className="h-px w-7 bg-current opacity-60"
            />
            KENYA’S FRESHER WAY TO RENT
          </p>

          <h1
            id="hero-title"
            className="mt-6 font-display text-[clamp(2.6rem,11vw,8rem)] font-medium leading-[0.93] tracking-[-0.045em] text-cream"
          >
            <span data-hero-line className="block">
              Find your place.
            </span>
            <span data-hero-line className="block italic text-amber">
              Feel at home.
            </span>
          </h1>

          <p
            data-hero-fade
            className="mt-7 max-w-xl text-base font-light leading-[1.75] text-cream/80 md:text-lg"
          >
            PataKeja connects you directly to landlords and caretakers across
            Kenya — with real photos, honest monthly rents, and clear vacancy
            status. No broker games. No wasted trips.
          </p>

          <div
            data-hero-fade
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="#homes"
              className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-amber px-7 text-sm font-medium text-forest transition-colors duration-300 hover:bg-[#f2c987]"
            >
              Explore homes
              <ArrowDownIcon />
            </a>
            <a
              href="#how-it-works"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-cream/25 px-7 text-sm font-medium text-cream transition-colors duration-300 hover:border-cream/60 hover:bg-cream/10"
            >
              See how it works
            </a>
          </div>

          <ul
            data-hero-fade
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-[11px] font-medium uppercase tracking-[0.16em] text-cream/70"
          >
            <li className="flex items-center gap-2">
              <CheckIcon className="h-3.5 w-3.5 text-amber" />
              0% broker fees
            </li>
            <li className="flex items-center gap-2">
              <CheckIcon className="h-3.5 w-3.5 text-amber" />
              Real listing photos
            </li>
            <li className="flex items-center gap-2">
              <CheckIcon className="h-3.5 w-3.5 text-amber" />
              Direct to caretaker
            </li>
          </ul>
        </div>
      </div>

      <a
        data-hero-card
        href="#homes"
        aria-label="See the featured Kilimani studio in our homes section"
        className="group absolute bottom-24 right-14 hidden w-[330px] rounded-[1.75rem] border border-cream/20 bg-forest/45 p-3 text-cream shadow-2xl backdrop-blur-xl transition-colors duration-300 hover:border-cream/40 xl:block"
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-forest/30">
          <Image
            src={featuredHome.cover}
            alt={featuredHome.coverAlt}
            fill
            sizes="330px"
            placeholder="blur"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-cream/95 px-3 py-1 text-[11px] font-medium text-forest">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: "#2f7d4f" }}
            />
            Available now
          </span>
        </div>
        <div className="px-1.5 pt-4">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-amber">
            Featured home
          </p>
          <div className="mt-2 flex items-start justify-between gap-4">
            <p className="font-display text-xl leading-tight tracking-[-0.02em] text-cream">
              {featuredHome.title}
            </p>
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cream/30 text-cream transition-transform duration-300 group-hover:rotate-0 -rotate-45"
            >
              <ArrowRightIcon className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-4 flex items-end justify-between gap-3">
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-cream/60">
              {featuredHome.estate}, {featuredHome.county}
            </span>
            <span className="text-sm font-medium text-cream">
              {formatKes(featuredHome.rentKes)}
              <span className="font-normal text-cream/60"> / month</span>
            </span>
          </div>
        </div>
      </a>

      <a
        data-hero-cue
        href="#why-patakeja"
        aria-label="Scroll to explore"
        className="absolute bottom-8 left-6 hidden items-center gap-3 text-[10px] font-medium uppercase tracking-[0.22em] text-cream/60 transition-colors hover:text-cream md:flex lg:left-14"
      >
        Scroll to explore
        <span className="relative block h-12 w-px overflow-hidden bg-cream/25">
          <span className="scroll-dot absolute left-1/2 top-0 -ml-1 h-2 w-2 rounded-full bg-amber" />
        </span>
      </a>
    </section>
  );
}

export function Marquee() {
  return (
    <div
      className="marquee relative overflow-hidden border-y border-forest/10 bg-paper py-4"
      aria-hidden="true"
    >
      <div className="marquee-track flex w-max items-center">
        <MarqueeGroup />
        <MarqueeGroup duplicate />
      </div>
    </div>
  );
}

export function ManifestoSection() {
  return (
    <section
      id="why-patakeja"
      className="relative overflow-hidden bg-paper py-24 md:py-32 lg:py-40"
    >
      <div className={CONTAINER}>
        <div data-reveal>
          <Eyebrow>WHY PATAKEJA</Eyebrow>
        </div>

        <h2
          data-manifesto
          className="mt-6 max-w-5xl font-display text-[clamp(2.5rem,5.6vw,5.25rem)] font-medium leading-[1.02] tracking-[-0.03em] text-forest"
        >
          {MANIFESTO_LEAD.map((word) => (
            <Fragment key={word}>
              <span className="manifesto-word inline-block">{word}</span>{" "}
            </Fragment>
          ))}
          <em className="text-clay">
            {MANIFESTO_ACCENT.map((word) => (
              <Fragment key={word}>
                <span className="manifesto-word inline-block">{word}</span>{" "}
              </Fragment>
            ))}
          </em>
        </h2>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div data-reveal className="lg:col-span-5">
            <p className="max-w-xl text-[17px] leading-[1.8] text-muted md:text-lg">
              You shouldn’t need a broker to find a decent home. Or a week of
              missed calls. Or a trek across town only to discover the house was
              taken yesterday.
            </p>
            <p className="mt-5 max-w-xl text-[17px] leading-[1.8] text-muted md:text-lg">
              PataKeja puts every vacant home in one clear, honest place — so
              you can compare what matters, skip the runaround, and move when
              you’re ready.
            </p>

            <div className="mt-9 flex items-start gap-5 border-t border-forest/15 pt-7">
              <span className="font-display text-6xl leading-none tracking-[-0.04em] text-clay md:text-7xl">
                0%
              </span>
              <p className="max-w-xs pt-1 text-sm leading-relaxed text-muted">
                <strong className="font-medium text-forest">
                  broker fees.
                </strong>{" "}
                You talk directly to the landlord or caretaker — no middleman
                markup.
              </p>
            </div>
          </div>

          <div className="relative grid grid-cols-[1.6fr_1fr] items-start gap-4 sm:gap-5 lg:col-span-7">
            <div
              data-parallax
              className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] md:rounded-[2rem]"
            >
              <div
                data-parallax-layer
                className="absolute -inset-y-[8%] inset-x-0"
              >
                <Image
                  src={manifestoDetail}
                  alt="Sunlit side table with a terracotta vase, dried grasses and brass keys against warm ivory plaster"
                  fill
                  sizes="(min-width: 1024px) 40vw, 70vw"
                  placeholder="blur"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col gap-4 pt-12 sm:pt-16">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[1.25rem] md:rounded-[1.75rem]">
                <Image
                  src={homes[0].cover}
                  alt="Sunset over the Nairobi skyline from the Kilimani studio balcony"
                  fill
                  sizes="(min-width: 1024px) 18vw, 30vw"
                  placeholder="blur"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-display text-lg italic text-forest">
                  Look before you travel.
                </p>
                <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
                  Real room photos
                </p>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="absolute -bottom-6 -left-7 z-10 hidden h-28 w-28 items-center justify-center rounded-full border border-forest/12 bg-paper shadow-[0_16px_40px_-24px_rgba(17,39,31,0.45)] lg:flex xl:-left-10"
            >
              <svg
                viewBox="0 0 120 120"
                className="spin-slow h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="seal-path"
                    d="M 60,60 m -42,0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                  />
                </defs>
                <text className="fill-forest/70 text-[9.5px] font-medium uppercase tracking-[0.2em]">
                  <textPath href="#seal-path">
                    REAL PHOTOS · REAL ROOMS · REAL PHOTOS · REAL ROOMS ·{" "}
                  </textPath>
                </text>
              </svg>
              <svg
                viewBox="0 0 24 24"
                className="absolute h-5 w-5 text-clay"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2c.6 5.4 4.6 9.4 10 10-5.4.6-9.4 4.6-10 10-.6-5.4-4.6-9.4-10-10 5.4-.6 9.4-4.6 10-10Z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StepsSection() {
  return (
    <section
      id="how-it-works"
      className="border-t border-forest/10 bg-paper py-24 md:py-32"
    >
      <div className={CONTAINER}>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div data-reveal>
              <Eyebrow>HOW IT WORKS</Eyebrow>
              <h2 className={`${SECTION_H2} text-forest`}>
                From saved to settled in{" "}
                <em className="text-clay">three simple steps.</em>
              </h2>
            </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p
              data-reveal
              className="max-w-md text-base leading-[1.75] text-muted md:text-lg"
            >
              No endless message forwards. No mystery charges. Just a clear path
              from browsing to moving in.
            </p>
          </div>
        </div>

        <div className="mt-14 grid border-t border-forest/15 md:mt-20 md:grid-cols-3">
          {STEPS.map((step) => (
            <article
              key={step.number}
              data-reveal
              className="border-b border-forest/15 py-8 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-5xl leading-none tracking-[-0.03em] text-clay">
                  {step.number}
                </span>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-forest/15 text-forest">
                  <StepIcon kind={step.icon} />
                </span>
              </div>
              <h3 className="mt-9 font-display text-[2rem] leading-[1.08] tracking-[-0.02em] text-forest">
                {step.title}
              </h3>
              <p className="mt-4 max-w-sm text-[15px] leading-[1.75] text-muted">
                {step.body}
              </p>
            </article>
          ))}
        </div>

        <a
          href="#homes"
          data-reveal
          className="mt-10 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-clay-deep transition-colors hover:text-forest"
        >
          Explore the homes
          <ArrowRightIcon />
        </a>
      </div>
    </section>
  );
}

export function LandlordSection() {
  return (
    <section id="landlords" className="bg-paper px-3 pb-3 md:px-5 md:pb-5">
      <div className="grain relative overflow-hidden rounded-[2.25rem] bg-forest text-cream md:rounded-[3rem]">
        <div className="relative z-10 mx-auto grid max-w-[1400px] gap-14 px-6 py-20 md:px-10 md:py-24 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-14 lg:py-28">
          <div className="lg:col-span-7">
            <div data-reveal>
              <Eyebrow className="text-amber">
                FOR LANDLORDS &amp; CARETAKERS
              </Eyebrow>
              <h2 className={`${SECTION_H2} text-cream`}>
                Your next tenant is{" "}
                <em className="text-amber">already looking.</em>
              </h2>
            </div>

            <p
              data-reveal
              className="mt-6 max-w-2xl text-base font-light leading-[1.75] text-cream/80 md:text-lg"
            >
              List your vacant home on PataKeja and put it in front of serious
              house hunters — with real photos, transparent costs, and zero
              broker games. You stay in control of the keys.
            </p>

            <div className="mt-10 space-y-7">
              {LANDLORD_BENEFITS.map((benefit) => (
                <div
                  key={benefit.number}
                  data-reveal
                  className="flex gap-5 border-t border-cream/12 pt-6"
                >
                  <span className="text-[11px] font-medium tracking-[0.2em] text-amber">
                    {benefit.number}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.55rem] leading-tight text-cream">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-[1.75] text-cream/70">
                      {benefit.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[430px] pb-10 lg:col-span-5">
            <div
              data-parallax
              className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2rem] border border-cream/15"
            >
              <div
                data-parallax-layer
                className="absolute -inset-y-[8%] inset-x-0"
              >
                <Image
                  src={landlordKeys}
                  alt="Hands passing a set of brass house keys at a sunlit apartment doorway"
                  fill
                  sizes="(min-width: 1024px) 38vw, 90vw"
                  placeholder="blur"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="absolute bottom-0 left-0 z-10 max-w-[290px] rounded-[1.4rem] border border-forest/10 bg-cream p-5 text-forest shadow-[0_24px_50px_-24px_rgba(0,0,0,0.55)] sm:-left-6">
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-clay text-cream">
                  <CheckIcon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-medium">
                    Posted by the people who hold the keys
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    Direct contact. Clear costs. No middleman.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FinalCtaSection() {
  return (
    <section
      aria-labelledby="cta-title"
      className="relative overflow-hidden bg-paper py-28 text-center md:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-[8%] h-72 w-72 rounded-full bg-amber/25 blur-3xl"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        preserveAspectRatio="xMidYMax meet"
        fill="none"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[260px] w-full max-w-3xl -translate-x-1/2 text-clay/15 md:h-[360px]"
      >
        <path
          d="M20 240V140a100 100 0 0 1 200 0v100"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M60 240V140a60 60 0 0 1 120 0v100"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M90 240V140a30 30 0 0 1 60 0v100"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      <div data-reveal className="relative z-10 mx-auto max-w-3xl px-6">
        <div className="flex justify-center">
          <Eyebrow className="text-clay-deep">READY WHEN YOU ARE</Eyebrow>
        </div>
        <h2 id="cta-title" className={`${SECTION_H2} text-forest`}>
          Your next address is <em className="text-clay">waiting.</em>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base leading-[1.75] text-muted md:text-lg">
          Browse real homes, see honest rents, and talk directly to the people
          who hold the keys.
        </p>
        <a
          href="#homes"
          className="mt-9 inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-clay px-8 text-sm font-medium text-cream transition-colors duration-300 hover:bg-clay-deep"
        >
          Find your next home
          <ArrowRightIcon />
        </a>
        <p className="mt-5 text-xs text-muted">
          Bedsitters to family homes across Nairobi and Kiambu.
        </p>
      </div>
    </section>
  );
}

const FOOTER_EXPLORE_LINKS = [
  { href: "#homes", label: "Homes" },
  { href: "#why-patakeja", label: "Why PataKeja" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#landlords", label: "For landlords" },
  { href: "#faq", label: "FAQ" },
];

const FOOTER_NEIGHBORHOOD_LINKS = [
  "Kilimani",
  "Ruaka",
  "Kasarani",
  "Umoja",
  "Roysambu",
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-forest text-cream">
      <div className="mx-auto max-w-[1400px] px-6 pb-0 pt-16 md:px-10 md:pt-20 lg:px-14">
        <div className="grid gap-12 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <BrandLockup />
            <p className="mt-5 max-w-sm text-sm leading-[1.75] text-cream/65">
              A fresher way to find home in Kenya. Real photos, honest rents,
              and a direct line to the people who hold the keys.
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-amber">
              Explore
            </p>
            <ul className="mt-4 flex flex-col">
              {FOOTER_EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-10 items-center text-sm text-cream/70 transition-colors hover:text-cream"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-amber">
              Neighbourhoods
            </p>
            <ul className="mt-4 flex flex-col">
              {FOOTER_NEIGHBORHOOD_LINKS.map((name) => (
                <li key={name}>
                  <a
                    href="#neighbourhoods"
                    className="inline-flex min-h-10 items-center text-sm text-cream/70 transition-colors hover:text-cream"
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-cream/12 py-6 text-xs text-cream/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 PataKeja. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a
              href="#top"
              className="inline-flex min-h-10 items-center gap-1.5 text-cream/70 transition-colors hover:text-cream"
            >
              Back to top
              <ArrowUpIcon className="h-3.5 w-3.5" />
            </a>
            <span
              aria-hidden="true"
              className="h-1 w-1 rounded-full bg-cream/30"
            />
            <span>Nairobi · Kiambu</span>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="pointer-events-none -mb-[0.14em] select-none whitespace-nowrap text-center font-display text-[19vw] font-semibold leading-[0.72] tracking-[-0.05em] text-cream/[0.06]"
        >
          PataKeja
        </p>
      </div>
    </footer>
  );
}
