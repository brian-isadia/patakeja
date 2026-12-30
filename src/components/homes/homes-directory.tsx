"use client";

import { useRouter } from "next/navigation";
import {
  type FormEvent,
  type MouseEvent,
  useEffect,
  useRef,
  useState,
  useTransition,
} from "react";
import { trapDialogTab } from "@/lib/focus";
import {
  buildHomesHref,
  countActiveFilters,
  DEFAULT_HOME_FILTERS,
  getActiveFilterChips,
  type HomeFilterState,
} from "@/lib/homes/filters";
import {
  formatKes,
  HOME_SORT_OPTIONS,
  type HomeFacets,
  type HomeListing,
  type HomeSortOption,
  LISTING_STATUS_LABELS,
  LISTING_STATUSES,
  type ListingStatus,
  PROPERTY_TYPE_LABELS,
  PROPERTY_TYPES,
  type PropertyType,
  SORT_LABELS,
  WATER_AVAILABILITIES,
  WATER_AVAILABILITY_LABELS,
  type WaterAvailability,
} from "@/lib/homes/types";
import { setScrollLocked } from "@/lib/scroll";
import { HomeCard } from "./home-card";

const BUDGET_PRESETS = [
  { label: "≤ 10,000", maxRent: 10000 },
  { label: "≤ 20,000", maxRent: 20000 },
  { label: "≤ 35,000", maxRent: 35000 },
] as const;

const ESSENTIAL_TOGGLES: Array<{
  key: "wifi" | "parking" | "gated" | "token";
  label: string;
}> = [
  { key: "wifi", label: "Wi-Fi" },
  { key: "parking", label: "Parking" },
  { key: "gated", label: "Gated compound" },
  { key: "token", label: "Prepaid token" },
];

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4 text-muted"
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

function SlidersIcon() {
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
      <path d="M4 6h16" />
      <path d="M4 12h16" />
      <path d="M4 18h16" />
      <circle cx="9" cy="6" r="2" fill="currentColor" />
      <circle cx="15" cy="12" r="2" fill="currentColor" />
      <circle cx="11" cy="18" r="2" fill="currentColor" />
    </svg>
  );
}

function CloseIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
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

function parseRentInput(value: string): number | null {
  const digits = value.replace(/[^\d]/g, "");
  if (!digits) return null;
  const parsed = Number.parseInt(digits, 10);
  if (!Number.isSafeInteger(parsed) || parsed < 0) return null;
  return parsed;
}

type SidebarFiltersProps = {
  idPrefix: string;
  filters: HomeFilterState;
  minRentInput: string;
  maxRentInput: string;
  rentBounds: { min: number; max: number };
  hasActiveFilters: boolean;
  onMinRentChange: (value: string) => void;
  onMaxRentChange: (value: string) => void;
  onCommitRent: () => void;
  onApplyPatch: (patch: Partial<HomeFilterState>) => void;
  onResetAll: () => void;
};

function SidebarFilters({
  idPrefix,
  filters,
  minRentInput,
  maxRentInput,
  rentBounds,
  hasActiveFilters,
  onMinRentChange,
  onMaxRentChange,
  onCommitRent,
  onApplyPatch,
  onResetAll,
}: SidebarFiltersProps) {
  const parsedMin = parseRentInput(minRentInput);
  const parsedMax = parseRentInput(maxRentInput);
  const hasInvalidRentRange =
    parsedMin !== null && parsedMax !== null && parsedMin > parsedMax;

  return (
    <div className="space-y-7">
      <div>
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
            Monthly rent (KES)
          </p>
          {rentBounds.max > 0 ? (
            <span className="text-[11px] text-muted">
              {formatKes(rentBounds.min)}–{formatKes(rentBounds.max)}
            </span>
          ) : null}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <div>
            <label
              htmlFor={`${idPrefix}-min-rent`}
              className="mb-1.5 block text-[11px] text-muted"
            >
              Min KES
            </label>
            <input
              id={`${idPrefix}-min-rent`}
              type="text"
              inputMode="numeric"
              placeholder="e.g. 5000"
              value={minRentInput}
              onChange={(event) => onMinRentChange(event.target.value)}
              onBlur={onCommitRent}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  onCommitRent();
                }
              }}
              className="h-11 w-full rounded-2xl border border-forest/12 bg-paper px-3.5 text-sm text-forest placeholder:text-muted/60"
            />
          </div>

          <div>
            <label
              htmlFor={`${idPrefix}-max-rent`}
              className="mb-1.5 block text-[11px] text-muted"
            >
              Max KES
            </label>
            <input
              id={`${idPrefix}-max-rent`}
              type="text"
              inputMode="numeric"
              placeholder="e.g. 25000"
              value={maxRentInput}
              onChange={(event) => onMaxRentChange(event.target.value)}
              onBlur={onCommitRent}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  onCommitRent();
                }
              }}
              className="h-11 w-full rounded-2xl border border-forest/12 bg-paper px-3.5 text-sm text-forest placeholder:text-muted/60"
            />
          </div>
        </div>

        {hasInvalidRentRange ? (
          <p className="mt-2 text-xs text-clay-deep">
            Minimum rent is higher than maximum rent.
          </p>
        ) : null}

        <div className="mt-3 flex flex-wrap gap-2">
          {BUDGET_PRESETS.map((preset) => {
            const isSelected =
              filters.minRent === null && filters.maxRent === preset.maxRent;

            return (
              <button
                key={preset.maxRent}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  onApplyPatch({
                    minRent: null,
                    maxRent: isSelected ? null : preset.maxRent,
                  })
                }
                className={`min-h-9 rounded-full border px-3 text-xs font-medium transition-colors ${
                  isSelected
                    ? "border-clay bg-clay text-cream"
                    : "border-forest/12 bg-paper text-forest hover:border-forest/30"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-forest/10 pt-6">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
          Availability
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            aria-pressed={filters.status === ""}
            onClick={() => onApplyPatch({ status: "" })}
            className={`min-h-10 rounded-full border px-3 text-xs font-medium transition-colors ${
              filters.status === ""
                ? "border-forest bg-forest text-cream"
                : "border-forest/12 bg-paper text-forest hover:border-forest/30"
            }`}
          >
            All
          </button>
          {LISTING_STATUSES.map((status: ListingStatus) => {
            const isSelected = filters.status === status;
            return (
              <button
                key={status}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  onApplyPatch({ status: isSelected ? "" : status })
                }
                className={`min-h-10 rounded-full border px-3 text-xs font-medium transition-colors ${
                  isSelected
                    ? "border-forest bg-forest text-cream"
                    : "border-forest/12 bg-paper text-forest hover:border-forest/30"
                }`}
              >
                {LISTING_STATUS_LABELS[status]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-forest/10 pt-6">
        <label
          htmlFor={`${idPrefix}-water`}
          className="block text-[11px] font-medium uppercase tracking-[0.18em] text-muted"
        >
          Water supply
        </label>
        <div className="relative mt-3">
          <select
            id={`${idPrefix}-water`}
            value={filters.water}
            onChange={(event) =>
              onApplyPatch({
                water: event.target.value as WaterAvailability | "",
              })
            }
            className="h-11 w-full appearance-none rounded-full border border-forest/12 bg-paper pl-4 pr-10 text-sm text-forest"
          >
            <option value="">Any water</option>
            {WATER_AVAILABILITIES.map((water) => (
              <option key={water} value={water}>
                {WATER_AVAILABILITY_LABELS[water]}
              </option>
            ))}
          </select>
          <ChevronDownIcon />
        </div>
      </div>

      <div className="border-t border-forest/10 pt-6">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
          Kenyan essentials
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {ESSENTIAL_TOGGLES.map((toggle) => {
            const isPressed = filters[toggle.key];
            return (
              <button
                key={toggle.key}
                type="button"
                aria-pressed={isPressed}
                onClick={() => onApplyPatch({ [toggle.key]: !isPressed })}
                className={`min-h-10 rounded-full border px-3.5 text-xs font-medium transition-colors ${
                  isPressed
                    ? "border-clay bg-clay text-cream"
                    : "border-forest/12 bg-paper text-forest hover:border-forest/30"
                }`}
              >
                {toggle.label}
              </button>
            );
          })}
        </div>
      </div>

      {hasActiveFilters ? (
        <div className="border-t border-forest/10 pt-6">
          <button
            type="button"
            onClick={onResetAll}
            className="h-11 w-full rounded-full border border-forest/15 text-sm font-medium text-clay-deep transition-colors hover:border-clay hover:bg-clay/5"
          >
            Reset all filters
          </button>
        </div>
      ) : null}
    </div>
  );
}

export function HomesDirectory({
  homes,
  facets,
  filters,
  totalCount,
}: {
  homes: HomeListing[];
  facets: HomeFacets;
  filters: HomeFilterState;
  totalCount: number;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [searchInput, setSearchInput] = useState(filters.q);
  const [minRentInput, setMinRentInput] = useState(
    filters.minRent !== null ? String(filters.minRent) : "",
  );
  const [maxRentInput, setMaxRentInput] = useState(
    filters.maxRent !== null ? String(filters.maxRent) : "",
  );
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const mobileDialogRef = useRef<HTMLDialogElement>(null);
  const filtersRef = useRef(filters);
  const searchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rentTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    filtersRef.current = filters;
  }, [filters]);

  useEffect(() => {
    setSearchInput(filters.q);
  }, [filters.q]);

  useEffect(() => {
    setMinRentInput(filters.minRent !== null ? String(filters.minRent) : "");
  }, [filters.minRent]);

  useEffect(() => {
    setMaxRentInput(filters.maxRent !== null ? String(filters.maxRent) : "");
  }, [filters.maxRent]);

  useEffect(() => {
    return () => {
      if (searchTimerRef.current) clearTimeout(searchTimerRef.current);
      if (rentTimerRef.current) clearTimeout(rentTimerRef.current);
      const dialog = mobileDialogRef.current;
      if (dialog?.open) {
        dialog.close();
      }
      setScrollLocked(false);
    };
  }, []);

  const navigateWithFilters = (nextFilters: HomeFilterState) => {
    startTransition(() => {
      router.replace(buildHomesHref(nextFilters), { scroll: false });
    });
  };

  const applyPatch = (patch: Partial<HomeFilterState>) => {
    if (patch.q !== undefined && searchTimerRef.current) {
      clearTimeout(searchTimerRef.current);
      searchTimerRef.current = null;
    }
    if (
      (patch.minRent !== undefined || patch.maxRent !== undefined) &&
      rentTimerRef.current
    ) {
      clearTimeout(rentTimerRef.current);
      rentTimerRef.current = null;
    }

    const nextFilters: HomeFilterState = { ...filtersRef.current, ...patch };

    if (patch.county !== undefined) {
      if (patch.county && nextFilters.estate) {
        const matchedCountyKey = facets.counties.find(
          (item) => item.toLowerCase() === patch.county?.toLowerCase(),
        );
        const countyEstates = matchedCountyKey
          ? (facets.estatesByCounty[matchedCountyKey] ?? [])
          : [];
        const stillValid = countyEstates.some(
          (item) => item.toLowerCase() === nextFilters.estate.toLowerCase(),
        );
        if (!stillValid) {
          nextFilters.estate = "";
        }
      }
    }

    filtersRef.current = nextFilters;
    navigateWithFilters(nextFilters);
  };

  const resetAllFilters = () => {
    if (searchTimerRef.current) {
      clearTimeout(searchTimerRef.current);
      searchTimerRef.current = null;
    }
    if (rentTimerRef.current) {
      clearTimeout(rentTimerRef.current);
      rentTimerRef.current = null;
    }
    setSearchInput("");
    setMinRentInput("");
    setMaxRentInput("");
    const nextFilters: HomeFilterState = {
      ...DEFAULT_HOME_FILTERS,
      sort: filtersRef.current.sort,
    };
    filtersRef.current = nextFilters;
    navigateWithFilters(nextFilters);
  };

  const handleSearchChange = (value: string) => {
    setSearchInput(value);
    if (searchTimerRef.current) clearTimeout(searchTimerRef.current);
    searchTimerRef.current = setTimeout(() => {
      applyPatch({ q: value.trim() });
    }, 300);
  };

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (searchTimerRef.current) clearTimeout(searchTimerRef.current);
    applyPatch({ q: searchInput.trim() });
  };

  const scheduleRentUpdate = (nextMinText: string, nextMaxText: string) => {
    if (rentTimerRef.current) clearTimeout(rentTimerRef.current);
    rentTimerRef.current = setTimeout(() => {
      applyPatch({
        minRent: parseRentInput(nextMinText),
        maxRent: parseRentInput(nextMaxText),
      });
    }, 350);
  };

  const commitRentNow = () => {
    if (rentTimerRef.current) clearTimeout(rentTimerRef.current);
    const nextMin = parseRentInput(minRentInput);
    const nextMax = parseRentInput(maxRentInput);
    if (nextMin !== filters.minRent || nextMax !== filters.maxRent) {
      applyPatch({ minRent: nextMin, maxRent: nextMax });
    }
  };

  const openMobileFilters = () => {
    const dialog = mobileDialogRef.current;
    if (!dialog || dialog.open) return;
    setScrollLocked(true);
    setMobileFiltersOpen(true);
    dialog.showModal();
  };

  const closeMobileFilters = () => {
    setScrollLocked(false);
    setMobileFiltersOpen(false);
    mobileDialogRef.current?.close();
  };

  const handleMobileDialogBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) {
      closeMobileFilters();
    }
  };

  const selectedCounty =
    facets.counties.find(
      (item) => item.toLowerCase() === filters.county.toLowerCase(),
    ) ?? filters.county;

  const availableEstates = selectedCounty
    ? (facets.estatesByCounty[selectedCounty] ?? [])
    : facets.allEstates;

  const selectedEstate =
    availableEstates.find(
      (item) => item.toLowerCase() === filters.estate.toLowerCase(),
    ) ?? filters.estate;

  const activeFilterCount = countActiveFilters(filters);
  const activeChips = getActiveFilterChips(filters);

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleSearchSubmit}
        className="rounded-[2rem] border border-forest/10 bg-cream p-4 shadow-[0_24px_55px_-38px_rgba(17,39,31,0.35)] md:p-5"
      >
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-[minmax(0,1.45fr)_repeat(4,minmax(0,1fr))] lg:items-end">
          <div className="min-w-0 md:col-span-2 lg:col-span-1">
            <label
              htmlFor="directory-search"
              className="mb-1.5 block truncate text-[10px] font-medium uppercase tracking-[0.18em] text-muted"
            >
              Search keyword or landmark
            </label>
            <div className="relative flex items-center">
              <span className="pointer-events-none absolute left-4">
                <SearchIcon />
              </span>
              <input
                id="directory-search"
                type="search"
                value={searchInput}
                onChange={(event) => handleSearchChange(event.target.value)}
                placeholder="e.g. TRM, Yaya, balcony, Kasarani..."
                className="h-12 w-full rounded-full border border-forest/12 bg-paper pl-11 pr-10 text-sm text-forest placeholder:text-muted/70"
              />
              {searchInput ? (
                <button
                  type="button"
                  onClick={() => {
                    if (searchTimerRef.current)
                      clearTimeout(searchTimerRef.current);
                    setSearchInput("");
                    applyPatch({ q: "" });
                  }}
                  aria-label="Clear search text"
                  className="absolute right-2 flex h-8 w-8 items-center justify-center rounded-full text-muted transition-colors hover:bg-forest/5 hover:text-forest"
                >
                  <CloseIcon className="h-3.5 w-3.5" />
                </button>
              ) : null}
            </div>
          </div>

          <div className="min-w-0">
            <label
              htmlFor="directory-county"
              className="mb-1.5 block truncate text-[10px] font-medium uppercase tracking-[0.18em] text-muted"
            >
              County
            </label>
            <div className="relative">
              <select
                id="directory-county"
                value={selectedCounty}
                onChange={(event) => applyPatch({ county: event.target.value })}
                className="h-12 w-full appearance-none truncate rounded-full border border-forest/12 bg-paper pl-4 pr-10 text-sm text-forest"
              >
                <option value="">All counties</option>
                {facets.counties.map((county) => (
                  <option key={county} value={county}>
                    {county}
                  </option>
                ))}
              </select>
              <ChevronDownIcon />
            </div>
          </div>

          <div className="min-w-0">
            <label
              htmlFor="directory-estate"
              className="mb-1.5 block truncate text-[10px] font-medium uppercase tracking-[0.18em] text-muted"
            >
              Neighbourhood
            </label>
            <div className="relative">
              <select
                id="directory-estate"
                value={selectedEstate}
                onChange={(event) => applyPatch({ estate: event.target.value })}
                className="h-12 w-full appearance-none truncate rounded-full border border-forest/12 bg-paper pl-4 pr-10 text-sm text-forest"
              >
                <option value="">All estates</option>
                {availableEstates.map((estate) => (
                  <option key={estate} value={estate}>
                    {estate}
                  </option>
                ))}
              </select>
              <ChevronDownIcon />
            </div>
          </div>

          <div className="min-w-0">
            <label
              htmlFor="directory-type"
              className="mb-1.5 block truncate text-[10px] font-medium uppercase tracking-[0.18em] text-muted"
            >
              Home type
            </label>
            <div className="relative">
              <select
                id="directory-type"
                value={filters.type}
                onChange={(event) =>
                  applyPatch({ type: event.target.value as PropertyType | "" })
                }
                className="h-12 w-full appearance-none truncate rounded-full border border-forest/12 bg-paper pl-4 pr-10 text-sm text-forest"
              >
                <option value="">All types</option>
                {PROPERTY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {PROPERTY_TYPE_LABELS[type]}
                  </option>
                ))}
              </select>
              <ChevronDownIcon />
            </div>
          </div>

          <div className="min-w-0">
            <label
              htmlFor="directory-sort"
              className="mb-1.5 block truncate text-[10px] font-medium uppercase tracking-[0.18em] text-muted"
            >
              Sort by
            </label>
            <div className="relative">
              <select
                id="directory-sort"
                value={filters.sort}
                onChange={(event) =>
                  applyPatch({ sort: event.target.value as HomeSortOption })
                }
                className="h-12 w-full appearance-none truncate rounded-full border border-forest/12 bg-paper pl-4 pr-10 text-sm text-forest"
              >
                {HOME_SORT_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {SORT_LABELS[option]}
                  </option>
                ))}
              </select>
              <ChevronDownIcon />
            </div>
          </div>
        </div>
      </form>

      <div className="flex items-center justify-between gap-4 lg:hidden">
        <button
          type="button"
          onClick={openMobileFilters}
          aria-haspopup="dialog"
          aria-expanded={mobileFiltersOpen}
          aria-controls="mobile-filters-dialog"
          className="inline-flex h-11 items-center gap-2 rounded-full border border-forest/15 bg-cream px-5 text-sm font-medium text-forest transition-colors hover:border-forest/30"
        >
          <SlidersIcon />
          Filters
          {activeFilterCount > 0 ? (
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-clay px-1.5 text-[11px] font-semibold text-cream">
              {activeFilterCount}
            </span>
          ) : null}
        </button>

        <p aria-live="polite" className="text-sm text-muted">
          <span className="font-medium text-forest">{homes.length}</span> of{" "}
          {totalCount} homes
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[300px_minmax(0,1fr)] lg:items-start lg:gap-10">
        <aside className="hidden rounded-[2rem] border border-forest/10 bg-cream p-6 lg:sticky lg:top-24 lg:block">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-display text-2xl tracking-[-0.02em] text-forest">
              Filter homes
            </h2>
            {activeFilterCount > 0 ? (
              <span className="rounded-full bg-paper-deep px-2.5 py-1 text-xs font-medium text-forest">
                {activeFilterCount} active
              </span>
            ) : null}
          </div>

          <SidebarFilters
            idPrefix="desktop"
            filters={filters}
            minRentInput={minRentInput}
            maxRentInput={maxRentInput}
            rentBounds={facets.rentBounds}
            hasActiveFilters={activeFilterCount > 0}
            onMinRentChange={(val) => {
              setMinRentInput(val);
              scheduleRentUpdate(val, maxRentInput);
            }}
            onMaxRentChange={(val) => {
              setMaxRentInput(val);
              scheduleRentUpdate(minRentInput, val);
            }}
            onCommitRent={commitRentNow}
            onApplyPatch={applyPatch}
            onResetAll={resetAllFilters}
          />
        </aside>

        <div>
          <div className="hidden flex-wrap items-center justify-between gap-3 lg:flex">
            <p aria-live="polite" className="text-sm text-muted">
              Showing{" "}
              <span className="font-medium text-forest">{homes.length}</span> of{" "}
              {totalCount} homes
            </p>
            <p className="text-xs uppercase tracking-[0.16em] text-muted">
              Direct landlord &amp; caretaker listings
            </p>
          </div>

          {activeChips.length > 0 ? (
            <div className="mt-4 flex flex-wrap items-center gap-2 lg:mt-5">
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={() => {
                    if (chip.key === "q") setSearchInput("");
                    if (chip.key === "minRent") setMinRentInput("");
                    if (chip.key === "maxRent") setMaxRentInput("");
                    applyPatch(chip.patch);
                  }}
                  className="inline-flex min-h-9 items-center gap-2 rounded-full border border-forest/12 bg-cream px-3.5 text-xs font-medium text-forest transition-colors hover:border-clay hover:text-clay-deep"
                >
                  <span>{chip.label}</span>
                  <CloseIcon className="h-3 w-3" />
                </button>
              ))}

              <button
                type="button"
                onClick={resetAllFilters}
                className="min-h-9 px-2 text-xs font-medium text-clay-deep underline-offset-4 hover:underline"
              >
                Clear all
              </button>
            </div>
          ) : null}

          <div
            className={`mt-6 transition-opacity duration-200 ${
              isPending ? "opacity-60" : "opacity-100"
            }`}
          >
            {homes.length === 0 ? (
              <div className="rounded-[2rem] border border-dashed border-forest/20 bg-cream/70 px-6 py-20 text-center">
                <h2 className="font-display text-3xl text-forest">
                  No homes match those filters.
                </h2>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
                  Try widening your monthly KES budget, switching estates, or
                  clearing one of your essential toggles.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="mt-7 h-12 rounded-full bg-clay px-7 text-sm font-medium text-cream transition-colors hover:bg-clay-deep"
                >
                  Reset all filters
                </button>
              </div>
            ) : (
              <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2">
                {homes.map((home) => (
                  <HomeCard key={home.id} home={home} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <dialog
        id="mobile-filters-dialog"
        ref={mobileDialogRef}
        aria-label="Filter homes"
        onClose={() => {
          if (!mobileDialogRef.current?.open) {
            setMobileFiltersOpen(false);
            setScrollLocked(false);
          }
        }}
        onCancel={() => {
          setMobileFiltersOpen(false);
          setScrollLocked(false);
        }}
        onKeyDown={trapDialogTab}
        onClick={handleMobileDialogBackdrop}
        className="m-auto max-h-[90svh] w-[min(520px,calc(100vw-1.5rem))] overflow-hidden rounded-[2rem] bg-cream p-0 text-forest shadow-2xl backdrop:bg-forest/70 backdrop:backdrop-blur-sm lg:hidden"
      >
        <div
          data-lenis-prevent
          className="max-h-[90svh] overflow-y-auto overscroll-contain p-6"
        >
          <div className="mb-6 flex items-center justify-between gap-4 border-b border-forest/10 pb-4">
            <div>
              <h2 className="font-display text-2xl text-forest">
                Filter homes
              </h2>
              <p className="text-xs text-muted">
                {homes.length} of {totalCount} matching
              </p>
            </div>
            <button
              type="button"
              onClick={closeMobileFilters}
              aria-label="Close filters"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-forest/15 text-forest transition-colors hover:border-forest/30"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          <SidebarFilters
            idPrefix="mobile"
            filters={filters}
            minRentInput={minRentInput}
            maxRentInput={maxRentInput}
            rentBounds={facets.rentBounds}
            hasActiveFilters={activeFilterCount > 0}
            onMinRentChange={(val) => {
              setMinRentInput(val);
              scheduleRentUpdate(val, maxRentInput);
            }}
            onMaxRentChange={(val) => {
              setMaxRentInput(val);
              scheduleRentUpdate(minRentInput, val);
            }}
            onCommitRent={commitRentNow}
            onApplyPatch={applyPatch}
            onResetAll={resetAllFilters}
          />

          <div className="mt-7 border-t border-forest/10 pt-5">
            <button
              type="button"
              onClick={closeMobileFilters}
              className="h-12 w-full rounded-full bg-forest text-sm font-medium text-cream transition-colors hover:bg-forest-soft"
            >
              Show {homes.length} {homes.length === 1 ? "home" : "homes"}
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
