import {
  type ActiveFilterChip,
  formatKes,
  HOME_SORT_OPTIONS,
  type HomeListing,
  type HomeSortOption,
  LISTING_STATUS_LABELS,
  LISTING_STATUSES,
  type ListingStatus,
  PROPERTY_TYPE_LABELS,
  PROPERTY_TYPES,
  type PropertyType,
  WATER_AVAILABILITIES,
  WATER_AVAILABILITY_LABELS,
  type WaterAvailability,
} from "./types";

export type HomeFilterState = {
  q: string;
  county: string;
  estate: string;
  type: PropertyType | "";
  status: ListingStatus | "";
  minRent: number | null;
  maxRent: number | null;
  water: WaterAvailability | "";
  wifi: boolean;
  parking: boolean;
  gated: boolean;
  token: boolean;
  sort: HomeSortOption;
};

export const DEFAULT_HOME_FILTERS: HomeFilterState = {
  q: "",
  county: "",
  estate: "",
  type: "",
  status: "",
  minRent: null,
  maxRent: null,
  water: "",
  wifi: false,
  parking: false,
  gated: false,
  token: false,
  sort: "newest",
};

type SearchParamInput =
  | Record<string, string | string[] | undefined>
  | URLSearchParams;

function readParam(input: SearchParamInput, key: string): string | undefined {
  if (input instanceof URLSearchParams) {
    return input.get(key) ?? undefined;
  }

  const raw = input[key];
  if (Array.isArray(raw)) {
    return raw[0];
  }
  return raw;
}

function parseEnum<T extends string>(
  value: string | undefined,
  allowed: readonly T[],
): T | "" {
  if (!value) return "";
  const trimmed = value.trim();
  return (allowed as readonly string[]).includes(trimmed) ? (trimmed as T) : "";
}

function parseNonNegativeInt(value: string | undefined): number | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!/^\d+$/.test(trimmed)) return null;
  const parsed = Number.parseInt(trimmed, 10);
  if (!Number.isSafeInteger(parsed) || parsed < 0) return null;
  return parsed;
}

function parseBoolFlag(value: string | undefined): boolean {
  if (!value) return false;
  const normalized = value.trim().toLowerCase();
  return normalized === "1" || normalized === "true";
}

export function parseHomeFilters(input: SearchParamInput): HomeFilterState {
  const sortCandidate = parseEnum(readParam(input, "sort"), HOME_SORT_OPTIONS);

  return {
    q: (readParam(input, "q") ?? "").trim(),
    county: (readParam(input, "county") ?? "").trim(),
    estate: (readParam(input, "estate") ?? "").trim(),
    type: parseEnum(readParam(input, "type"), PROPERTY_TYPES),
    status: parseEnum(readParam(input, "status"), LISTING_STATUSES),
    minRent: parseNonNegativeInt(readParam(input, "minRent")),
    maxRent: parseNonNegativeInt(readParam(input, "maxRent")),
    water: parseEnum(readParam(input, "water"), WATER_AVAILABILITIES),
    wifi: parseBoolFlag(readParam(input, "wifi")),
    parking: parseBoolFlag(readParam(input, "parking")),
    gated: parseBoolFlag(readParam(input, "gated")),
    token: parseBoolFlag(readParam(input, "token")),
    sort: sortCandidate || DEFAULT_HOME_FILTERS.sort,
  };
}

export function serializeHomeFilters(
  filters: Partial<HomeFilterState>,
): string {
  const params = new URLSearchParams();

  const q = filters.q?.trim();
  if (q) params.set("q", q);

  const county = filters.county?.trim();
  if (county) params.set("county", county);

  const estate = filters.estate?.trim();
  if (estate) params.set("estate", estate);

  if (filters.type) params.set("type", filters.type);
  if (filters.status) params.set("status", filters.status);

  if (
    typeof filters.minRent === "number" &&
    Number.isFinite(filters.minRent) &&
    filters.minRent >= 0
  ) {
    params.set("minRent", String(Math.floor(filters.minRent)));
  }

  if (
    typeof filters.maxRent === "number" &&
    Number.isFinite(filters.maxRent) &&
    filters.maxRent >= 0
  ) {
    params.set("maxRent", String(Math.floor(filters.maxRent)));
  }

  if (filters.water) params.set("water", filters.water);
  if (filters.wifi) params.set("wifi", "1");
  if (filters.parking) params.set("parking", "1");
  if (filters.gated) params.set("gated", "1");
  if (filters.token) params.set("token", "1");

  if (filters.sort && filters.sort !== DEFAULT_HOME_FILTERS.sort) {
    params.set("sort", filters.sort);
  }

  return params.toString();
}

export function buildHomesHref(filters: Partial<HomeFilterState> = {}): string {
  const query = serializeHomeFilters(filters);
  return query ? `/homes?${query}` : "/homes";
}

export function countActiveFilters(filters: HomeFilterState): number {
  let count = 0;

  if (filters.q) count += 1;
  if (filters.county) count += 1;
  if (filters.estate) count += 1;
  if (filters.type) count += 1;
  if (filters.status) count += 1;
  if (filters.minRent !== null) count += 1;
  if (filters.maxRent !== null) count += 1;
  if (filters.water) count += 1;
  if (filters.wifi) count += 1;
  if (filters.parking) count += 1;
  if (filters.gated) count += 1;
  if (filters.token) count += 1;

  return count;
}

export function getActiveFilterChips(
  filters: HomeFilterState,
): ActiveFilterChip[] {
  const chips: ActiveFilterChip[] = [];

  if (filters.q) {
    chips.push({
      key: "q",
      label: `Search: "${filters.q}"`,
      patch: { q: "" },
    });
  }

  if (filters.county) {
    chips.push({
      key: "county",
      label: `County: ${filters.county}`,
      patch: { county: "" },
    });
  }

  if (filters.estate) {
    chips.push({
      key: "estate",
      label: `Estate: ${filters.estate}`,
      patch: { estate: "" },
    });
  }

  if (filters.type) {
    chips.push({
      key: "type",
      label: PROPERTY_TYPE_LABELS[filters.type],
      patch: { type: "" },
    });
  }

  if (filters.status) {
    chips.push({
      key: "status",
      label: LISTING_STATUS_LABELS[filters.status],
      patch: { status: "" },
    });
  }

  if (filters.minRent !== null) {
    chips.push({
      key: "minRent",
      label: `Min ${formatKes(filters.minRent)}`,
      patch: { minRent: null },
    });
  }

  if (filters.maxRent !== null) {
    chips.push({
      key: "maxRent",
      label: `Max ${formatKes(filters.maxRent)}`,
      patch: { maxRent: null },
    });
  }

  if (filters.water) {
    chips.push({
      key: "water",
      label: `Water: ${WATER_AVAILABILITY_LABELS[filters.water]}`,
      patch: { water: "" },
    });
  }

  if (filters.wifi) {
    chips.push({
      key: "wifi",
      label: "Wi-Fi",
      patch: { wifi: false },
    });
  }

  if (filters.parking) {
    chips.push({
      key: "parking",
      label: "Parking",
      patch: { parking: false },
    });
  }

  if (filters.gated) {
    chips.push({
      key: "gated",
      label: "Gated compound",
      patch: { gated: false },
    });
  }

  if (filters.token) {
    chips.push({
      key: "token",
      label: "Prepaid token",
      patch: { token: false },
    });
  }

  return chips;
}

export function filterAndSortCatalogHomes(
  items: HomeListing[],
  filters: HomeFilterState,
): HomeListing[] {
  const query = filters.q.trim().toLowerCase();
  const county = filters.county.trim().toLowerCase();
  const estate = filters.estate.trim().toLowerCase();

  const filtered = items.filter((item) => {
    if (query) {
      const haystack = [
        item.title,
        item.description,
        item.estate,
        item.county,
        item.landmark ?? "",
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }

    if (county && item.county.toLowerCase() !== county) return false;
    if (estate && item.estate.toLowerCase() !== estate) return false;
    if (filters.type && item.propertyType !== filters.type) return false;
    if (filters.status && item.status !== filters.status) return false;
    if (filters.water && item.waterAvailability !== filters.water) return false;

    if (filters.minRent !== null && item.monthlyRentKes < filters.minRent) {
      return false;
    }
    if (filters.maxRent !== null && item.monthlyRentKes > filters.maxRent) {
      return false;
    }

    if (filters.wifi && !item.hasWifi) return false;
    if (filters.parking && !item.hasParking) return false;
    if (filters.gated && !item.isGated) return false;
    if (filters.token && !item.hasPrepaidToken) return false;

    return true;
  });

  return [...filtered].sort((a, b) => {
    if (filters.sort === "rent_asc") {
      return (
        a.monthlyRentKes - b.monthlyRentKes ||
        Date.parse(b.createdAt) - Date.parse(a.createdAt)
      );
    }

    if (filters.sort === "rent_desc") {
      return (
        b.monthlyRentKes - a.monthlyRentKes ||
        Date.parse(b.createdAt) - Date.parse(a.createdAt)
      );
    }

    return Date.parse(b.createdAt) - Date.parse(a.createdAt);
  });
}
