"use client";

import gsap from "gsap";
import Link from "next/link";
import type { FormEvent, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { HomeCard } from "@/components/homes/home-card";
import { neighborhoods } from "@/content/landing";
import { CATALOG_HOMES } from "@/lib/homes/catalog";
import { buildHomesHref } from "@/lib/homes/filters";
import type { PropertyType } from "@/lib/homes/types";
import { scrollToId } from "@/lib/scroll";

const TYPE_OPTIONS: { value: PropertyType | ""; label: string }[] = [
  { value: "", label: "Any home" },
  { value: "single_room", label: "Single room" },
  { value: "bedsitter", label: "Bedsitter" },
  { value: "studio", label: "Studio" },
  { value: "one_bedroom", label: "1-bedroom" },
  { value: "two_bedroom", label: "2-bedroom" },
];

const BUDGET_OPTIONS = [
  { value: "", label: "Any budget" },
  { value: "10000", label: "Up to KES 10,000" },
  { value: "20000", label: "Up to KES 20,000" },
  { value: "35000", label: "Up to KES 35,000" },
];

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-clay-deep">
      <span aria-hidden="true" className="h-px w-7 bg-current opacity-50" />
      {children}
    </p>
  );
}

function SearchIcon() {
  return (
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
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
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
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-forest/60"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function FilterSelect({
  id,
  label,
  value,
  onChange,
  children,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-[10px] font-medium uppercase tracking-[0.18em] text-muted"
      >
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-12 w-full appearance-none rounded-full border border-forest/12 bg-paper pl-5 pr-11 text-sm text-forest"
        >
          {children}
        </select>
        <ChevronDownIcon />
      </div>
    </div>
  );
}

export function HomeExplorer() {
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState<PropertyType | "">("");
  const [budget, setBudget] = useState("");

  const gridRef = useRef<HTMLDivElement>(null);
  const hasMountedRef = useRef(false);

  const hasActiveFilters = Boolean(location || propertyType || budget);

  const visibleHomes = CATALOG_HOMES.filter((home) => {
    if (location && home.estate !== location) return false;
    if (propertyType && home.propertyType !== propertyType) return false;
    if (budget && home.monthlyRentKes > Number(budget)) return false;
    return true;
  });

  const directoryHref = buildHomesHref({
    estate: location,
    type: propertyType,
    maxRent: budget ? Number(budget) : null,
  });

  // biome-ignore lint/correctness/useExhaustiveDependencies: filters intentionally retrigger the card entrance animation.
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const grid = gridRef.current;
    if (!grid) return;

    const cards = grid.querySelectorAll<HTMLElement>("[data-home-card]");
    if (cards.length === 0) return;

    gsap.fromTo(
      cards,
      { autoAlpha: 0, y: 22 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: "power2.out",
        overwrite: true,
      },
    );
  }, [location, propertyType, budget]);

  const clearFilters = () => {
    setLocation("");
    setPropertyType("");
    setBudget("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    scrollToId("home-results", -104);
  };

  return (
    <section id="homes" className="bg-paper-deep py-24 md:py-32 lg:py-36">
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10 lg:px-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div data-reveal>
              <Eyebrow>FEATURED HOMES</Eyebrow>
              <h2 className="mt-5 font-display text-[clamp(2.35rem,5.4vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.03em] text-forest">
                Homes worth <em className="text-clay">coming home to.</em>
              </h2>
            </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p
              data-reveal
              className="max-w-md text-base leading-[1.75] text-muted md:text-lg"
            >
              A first look at what’s waiting on PataKeja. Filter by place, home
              type, or budget — then take a closer look before you travel.
            </p>
          </div>
        </div>

        <form
          data-reveal
          onSubmit={handleSubmit}
          className="mt-12 rounded-[2rem] border border-forest/10 bg-cream p-5 shadow-[0_28px_60px_-38px_rgba(17,39,31,0.4)] md:p-6"
        >
          <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr_1fr_auto] lg:items-end">
            <FilterSelect
              id="filter-location"
              label="Neighbourhood"
              value={location}
              onChange={setLocation}
            >
              <option value="">All neighbourhoods</option>
              {neighborhoods.map((neighborhood) => (
                <option key={neighborhood.name} value={neighborhood.name}>
                  {neighborhood.name}
                </option>
              ))}
            </FilterSelect>

            <FilterSelect
              id="filter-type"
              label="Home type"
              value={propertyType}
              onChange={(value) => setPropertyType(value as PropertyType | "")}
            >
              {TYPE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </FilterSelect>

            <FilterSelect
              id="filter-budget"
              label="Monthly budget"
              value={budget}
              onChange={setBudget}
            >
              {BUDGET_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </FilterSelect>

            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-forest px-7 text-sm font-medium text-cream transition-colors hover:bg-forest-soft"
            >
              <SearchIcon />
              Find homes
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-forest/10 pt-4">
            <Link
              href={directoryHref}
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-clay-deep transition-colors hover:text-forest"
            >
              Browse all homes &amp; filters
              <ArrowRightIcon />
            </Link>

            {hasActiveFilters ? (
              <button
                type="button"
                onClick={clearFilters}
                className="min-h-11 text-sm font-medium text-clay-deep underline-offset-4 hover:underline"
              >
                Clear filters
              </button>
            ) : null}
          </div>
        </form>

        <div id="home-results" className="mt-12 scroll-mt-28">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p aria-live="polite" className="text-sm text-muted">
              Showing{" "}
              <span className="font-medium text-forest">
                {visibleHomes.length}
              </span>{" "}
              of {CATALOG_HOMES.length} homes
            </p>
            <p className="hidden text-xs uppercase tracking-[0.16em] text-muted sm:block">
              Availability shown on every listing.
            </p>
          </div>

          <div
            ref={gridRef}
            className="mt-7 grid gap-x-6 gap-y-12 md:grid-cols-2 xl:grid-cols-3"
          >
            {visibleHomes.length === 0 ? (
              <div className="col-span-full rounded-[2rem] border border-dashed border-forest/20 bg-paper/50 px-6 py-20 text-center">
                <h3 className="font-display text-3xl text-forest">
                  No homes match those filters.
                </h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
                  Try a higher budget, a different neighbourhood, or clear your
                  filters to see every home.
                </p>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="h-12 rounded-full bg-clay px-6 text-sm font-medium text-cream transition-colors hover:bg-clay-deep"
                  >
                    Clear filters
                  </button>
                  <Link
                    href="/homes"
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-forest/20 px-6 text-sm font-medium text-forest transition-colors hover:border-forest/40"
                  >
                    Open full directory
                    <ArrowRightIcon />
                  </Link>
                </div>
              </div>
            ) : (
              visibleHomes.map((home) => <HomeCard key={home.id} home={home} />)
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
