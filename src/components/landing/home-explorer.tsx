"use client";

import gsap from "gsap";
import Image from "next/image";
import type {
  FormEvent,
  MouseEvent as ReactMouseEvent,
  ReactNode,
} from "react";
import { useEffect, useRef, useState } from "react";
import type { HomeStatus, HomeType } from "@/content/landing";
import {
  EXPLORE_ESTATE_EVENT,
  formatKes,
  homes,
  neighborhoods,
} from "@/content/landing";
import { trapDialogTab } from "@/lib/focus";
import { scrollToId, setScrollLocked } from "@/lib/scroll";

const TYPE_OPTIONS: { value: HomeType | ""; label: string }[] = [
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

function MapPinIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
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
      <path d="M20 10c0 5.5-8 11-8 11S4 15.5 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function ArrowUpRightIcon() {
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
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    >
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-3 w-3 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m5 12 4.5 4.5L19 7" />
    </svg>
  );
}

function StatusPill({ status }: { status: HomeStatus }) {
  const isAvailable = status === "available";

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-cream/95 px-3 py-1 text-[11px] font-medium text-forest">
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: isAvailable ? "#2f7d4f" : "#b54a25" }}
      />
      {isAvailable ? "Available now" : "Booked"}
    </span>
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
  const [propertyType, setPropertyType] = useState("");
  const [budget, setBudget] = useState("");
  const [pendingScroll, setPendingScroll] = useState(false);
  const [activeHomeId, setActiveHomeId] = useState<string | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const gridRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const hasMountedRef = useRef(false);

  const hasActiveFilters = Boolean(location || propertyType || budget);

  const visibleHomes = homes.filter((home) => {
    if (location && home.estate !== location) return false;
    if (propertyType && home.propertyType !== propertyType) return false;
    if (budget && home.rentKes > Number(budget)) return false;
    return true;
  });

  const activeHome = homes.find((home) => home.id === activeHomeId) ?? null;

  useEffect(() => {
    const handleExploreEstate = (event: Event) => {
      const estate = (event as CustomEvent<{ estate?: string }>).detail?.estate;
      if (!estate || !neighborhoods.some((item) => item.name === estate)) {
        return;
      }

      setLocation(estate);
      setPropertyType("");
      setBudget("");
      setPendingScroll(true);
    };

    window.addEventListener(EXPLORE_ESTATE_EVENT, handleExploreEstate);
    return () =>
      window.removeEventListener(EXPLORE_ESTATE_EVENT, handleExploreEstate);
  }, []);

  useEffect(() => {
    if (!pendingScroll) return;

    scrollToId("home-results", -104);
    setPendingScroll(false);
  }, [pendingScroll]);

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

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeHomeId && !dialog.open) {
      dialog.showModal();
      setScrollLocked(true);
      setActiveImageIndex(0);
    }
  }, [activeHomeId]);

  useEffect(() => {
    return () => {
      const dialog = dialogRef.current;
      if (dialog?.open) {
        dialog.close();
      }
      setScrollLocked(false);
    };
  }, []);

  const clearFilters = () => {
    setLocation("");
    setPropertyType("");
    setBudget("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    scrollToId("home-results", -104);
  };

  const closeDetails = () => {
    setScrollLocked(false);
    dialogRef.current?.close();
    setActiveHomeId(null);
  };

  const handleDialogClose = () => {
    if (dialogRef.current?.open) return;

    setScrollLocked(false);
    setActiveHomeId(null);
  };

  const handleDialogCancel = () => {
    setScrollLocked(false);
    setActiveHomeId(null);
  };

  const handleBackdropClick = (event: ReactMouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) {
      setScrollLocked(false);
      event.currentTarget.close();
      setActiveHomeId(null);
    }
  };

  const gallery = activeHome?.gallery ?? [];
  const activeImage = gallery[activeImageIndex] ?? gallery[0];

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
              onChange={setPropertyType}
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

          {hasActiveFilters ? (
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={clearFilters}
                className="min-h-11 text-sm font-medium text-clay-deep underline-offset-4 hover:underline"
              >
                Clear filters
              </button>
            </div>
          ) : null}
        </form>

        <div id="home-results" className="mt-12 scroll-mt-28">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p aria-live="polite" className="text-sm text-muted">
              Showing{" "}
              <span className="font-medium text-forest">
                {visibleHomes.length}
              </span>{" "}
              of {homes.length} homes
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
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-7 h-12 rounded-full bg-clay px-6 text-sm font-medium text-cream transition-colors hover:bg-clay-deep"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              visibleHomes.map((home) => (
                <article
                  key={home.id}
                  data-home-card
                  className="group relative flex h-full flex-col"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-forest/10">
                    <Image
                      src={home.cover}
                      alt={home.coverAlt}
                      fill
                      sizes="(min-width: 1280px) 420px, (min-width: 768px) 50vw, 100vw"
                      placeholder="blur"
                      className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] group-focus-within:scale-[1.05]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100"
                    />
                    <div className="absolute left-3 top-3">
                      <StatusPill status={home.status} />
                    </div>
                    <span className="absolute right-3 top-3 rounded-full bg-forest/70 px-3 py-1 text-[11px] font-medium text-cream backdrop-blur-sm">
                      {home.typeLabel}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col pt-5">
                    <p className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-clay-deep">
                      <MapPinIcon />
                      {home.estate}, {home.county}
                    </p>
                    <h3 className="mt-2.5 max-w-[92%] text-balance font-display text-[1.6rem] leading-[1.14] tracking-[-0.02em] text-forest">
                      {home.title}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {home.amenities.slice(0, 3).map((amenity) => (
                        <span
                          key={amenity}
                          className="rounded-full border border-forest/10 bg-paper/70 px-3 py-1 text-[11px] text-forest/75"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex items-end justify-between gap-4 pt-6">
                      <p className="text-lg font-semibold tracking-[-0.01em] text-forest">
                        {formatKes(home.rentKes)}
                        <span className="text-xs font-normal tracking-normal text-muted">
                          {" "}
                          / month
                        </span>
                      </p>
                      <span
                        aria-hidden="true"
                        className="flex h-11 w-11 shrink-0 -rotate-45 items-center justify-center rounded-full border border-forest/20 text-forest transition-[color,background-color,border-color,rotate] duration-300 group-hover:rotate-0 group-hover:border-clay group-hover:bg-clay group-hover:text-cream group-focus-within:rotate-0 group-focus-within:border-clay group-focus-within:bg-clay group-focus-within:text-cream"
                      >
                        <ArrowUpRightIcon />
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    aria-label={`View ${home.title}`}
                    onClick={() => setActiveHomeId(home.id)}
                    className="absolute inset-0 z-10 rounded-[1.75rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-clay-bright"
                  />
                </article>
              ))
            )}
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="home-dialog-title"
        onClose={handleDialogClose}
        onCancel={handleDialogCancel}
        onKeyDown={trapDialogTab}
        onClick={handleBackdropClick}
        className="m-auto max-h-[92svh] w-[min(1180px,calc(100vw-1.5rem))] overflow-hidden rounded-[2rem] bg-paper p-0 text-forest shadow-2xl backdrop:bg-forest/70 backdrop:backdrop-blur-sm"
      >
        {activeHome && activeImage ? (
          <>
            <button
              type="button"
              onClick={closeDetails}
              aria-label="Close home details"
              className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-forest/10 bg-paper/90 text-forest backdrop-blur transition-colors hover:bg-cream"
            >
              <CloseIcon />
            </button>

            <div
              data-lenis-prevent
              className="max-h-[92svh] overflow-y-auto overscroll-contain p-4 sm:p-6 lg:p-8"
            >
              <div className="grid gap-7 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-7">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-forest/10">
                    <Image
                      src={activeImage.src}
                      alt={activeImage.alt}
                      fill
                      sizes="(min-width: 1024px) 54vw, 100vw"
                      placeholder="blur"
                      className="object-cover"
                    />
                  </div>

                  {gallery.length > 1 ? (
                    <div className="mt-3 grid grid-cols-4 gap-3">
                      {gallery.map((image, index) => {
                        const isSelected = index === activeImageIndex;

                        return (
                          <button
                            key={image.alt}
                            type="button"
                            aria-label={`Show photo ${index + 1}: ${image.alt}`}
                            aria-pressed={isSelected}
                            onClick={() => setActiveImageIndex(index)}
                            className={`relative aspect-[4/3] overflow-hidden rounded-xl ${
                              isSelected
                                ? "ring-2 ring-clay ring-offset-2 ring-offset-paper"
                                : "opacity-65 transition-opacity hover:opacity-100"
                            }`}
                          >
                            <Image
                              src={image.src}
                              alt=""
                              fill
                              sizes="140px"
                              className="object-cover"
                            />
                          </button>
                        );
                      })}
                    </div>
                  ) : null}
                </div>

                <div className="lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-3 pr-12">
                    <StatusPill status={activeHome.status} />
                    <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-clay-deep">
                      {activeHome.typeLabel} · {activeHome.estate},{" "}
                      {activeHome.county}
                    </p>
                  </div>

                  <h3
                    id="home-dialog-title"
                    className="mt-4 font-display text-[clamp(2rem,7vw,2.75rem)] leading-[1.05] tracking-[-0.03em]"
                  >
                    {activeHome.title}
                  </h3>

                  <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
                    <MapPinIcon className="h-3.5 w-3.5" />
                    {activeHome.landmark}
                  </p>

                  <p className="mt-5 text-[15px] leading-[1.75] text-forest/80">
                    {activeHome.description}
                  </p>

                  {activeHome.status === "booked" ? (
                    <p className="mt-5 rounded-2xl border border-clay/20 bg-clay/[0.06] px-4 py-3 text-sm leading-relaxed text-forest/80">
                      <strong className="font-medium text-clay-deep">
                        Currently booked.
                      </strong>{" "}
                      Availability is updated by the caretaker — explore other
                      available homes or check back later.
                    </p>
                  ) : null}

                  <div className="mt-6 rounded-[1.5rem] border border-forest/10 bg-cream p-5">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
                      <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
                        Monthly rent
                      </p>
                      <p className="whitespace-nowrap font-display text-[2.1rem] leading-none tracking-[-0.03em] text-forest">
                        {formatKes(activeHome.rentKes)}
                        <span className="font-sans text-xs font-normal tracking-normal text-muted">
                          {" "}
                          / month
                        </span>
                      </p>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-4 border-t border-forest/10 pt-4 text-sm">
                      <div>
                        <p className="text-xs text-muted">Deposit</p>
                        <p className="mt-0.5 font-medium text-forest">
                          {formatKes(activeHome.depositKes)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted">Garbage fee</p>
                        <p className="mt-0.5 font-medium text-forest">
                          {formatKes(activeHome.garbageFeeKes)}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-forest/10 pt-4">
                      <div>
                        <p className="text-sm font-medium text-forest">
                          Estimated move-in
                        </p>
                        <p className="mt-0.5 text-[11px] text-muted">
                          rent + deposit + garbage
                        </p>
                      </div>
                      <p className="font-medium text-forest">
                        {formatKes(
                          activeHome.rentKes +
                            activeHome.depositKes +
                            activeHome.garbageFeeKes,
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6">
                    <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
                      What’s included
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {activeHome.amenities.map((amenity) => (
                        <li
                          key={amenity}
                          className="inline-flex items-center gap-1.5 rounded-full border border-forest/10 bg-paper-deep/60 px-3 py-1.5 text-xs text-forest/80"
                        >
                          <span className="text-clay-deep">
                            <CheckIcon />
                          </span>
                          {amenity}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-6 border-t border-forest/10 pt-4 text-xs leading-relaxed text-muted">
                    Posted directly by the landlord or caretaker. Confirm any
                    extra charges before you move in.
                  </p>
                </div>
              </div>
            </div>
          </>
        ) : null}
      </dialog>
    </section>
  );
}
