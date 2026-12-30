import { describe, expect, it } from "bun:test";
import { CATALOG_HOMES } from "../catalog";
import {
  buildHomesHref,
  countActiveFilters,
  DEFAULT_HOME_FILTERS,
  filterAndSortCatalogHomes,
  getActiveFilterChips,
  parseHomeFilters,
  serializeHomeFilters,
} from "../filters";

describe("parseHomeFilters", () => {
  it("returns defaults for empty input", () => {
    expect(parseHomeFilters({})).toEqual(DEFAULT_HOME_FILTERS);
    expect(parseHomeFilters(new URLSearchParams())).toEqual(
      DEFAULT_HOME_FILTERS,
    );
  });

  it("parses valid query parameters cleanly", () => {
    const parsed = parseHomeFilters({
      q: "  TRM Drive  ",
      county: " Nairobi ",
      estate: "Kasarani",
      type: "one_bedroom",
      status: "available",
      minRent: "10000",
      maxRent: "25000",
      water: "borehole_and_council",
      wifi: "1",
      parking: "true",
      gated: "1",
      token: "true",
      sort: "rent_asc",
    });

    expect(parsed).toEqual({
      q: "TRM Drive",
      county: "Nairobi",
      estate: "Kasarani",
      type: "one_bedroom",
      status: "available",
      minRent: 10000,
      maxRent: 25000,
      water: "borehole_and_council",
      wifi: true,
      parking: true,
      gated: true,
      token: true,
      sort: "rent_asc",
    });
  });

  it("ignores malformed enum values, negative/non-integer rents, and arrays safely", () => {
    const parsed = parseHomeFilters({
      estate: ["Kilimani", "Umoja"],
      type: "castle",
      status: "pending",
      water: "ocean",
      minRent: "-500",
      maxRent: "12.5",
      wifi: "yes",
      sort: "random",
    });

    expect(parsed).toEqual({
      ...DEFAULT_HOME_FILTERS,
      estate: "Kilimani",
    });
  });
});

describe("serializeHomeFilters & buildHomesHref", () => {
  it("omits empty and default values", () => {
    expect(serializeHomeFilters(DEFAULT_HOME_FILTERS)).toBe("");
    expect(buildHomesHref(DEFAULT_HOME_FILTERS)).toBe("/homes");
  });

  it("serializes active filters and non-default sort", () => {
    const href = buildHomesHref({
      county: "Nairobi",
      maxRent: 20000,
      wifi: true,
      sort: "rent_asc",
    });

    expect(href).toBe(
      "/homes?county=Nairobi&maxRent=20000&wifi=1&sort=rent_asc",
    );
  });
});

describe("countActiveFilters & getActiveFilterChips", () => {
  it("excludes sort from active filter count", () => {
    expect(
      countActiveFilters({
        ...DEFAULT_HOME_FILTERS,
        sort: "rent_desc",
      }),
    ).toBe(0);
  });

  it("counts active filters and generates removable chip patches", () => {
    const filters = parseHomeFilters({
      q: "Yaya",
      estate: "Kilimani",
      maxRent: "30000",
      wifi: "1",
      sort: "rent_asc",
    });

    expect(countActiveFilters(filters)).toBe(4);

    const chips = getActiveFilterChips(filters);
    expect(chips.map((c) => c.key)).toEqual(["q", "estate", "maxRent", "wifi"]);
    expect(chips[0].patch).toEqual({ q: "" });
    expect(chips[2].patch).toEqual({ maxRent: null });
    expect(chips[3].patch).toEqual({ wifi: false });
  });
});

describe("filterAndSortCatalogHomes", () => {
  it("filters by keyword across landmark and description", () => {
    const results = filterAndSortCatalogHomes(CATALOG_HOMES, {
      ...DEFAULT_HOME_FILTERS,
      q: "TRM",
    });
    expect(results.map((h) => h.id)).toEqual(["kasarani-one-bed"]);
  });

  it("filters by combined county, maxRent, wifi, and sorts rent ascending", () => {
    const results = filterAndSortCatalogHomes(CATALOG_HOMES, {
      ...DEFAULT_HOME_FILTERS,
      county: "Nairobi",
      maxRent: 20000,
      wifi: true,
      sort: "rent_asc",
    });

    expect(results.map((h) => h.id)).toEqual([
      "umoja-bedsitter",
      "kasarani-one-bed",
    ]);
  });

  it("filters by status and water availability", () => {
    const booked = filterAndSortCatalogHomes(CATALOG_HOMES, {
      ...DEFAULT_HOME_FILTERS,
      status: "booked",
      water: "constant_borehole",
    });
    expect(booked.map((h) => h.id)).toEqual(["ruaka-two-bed"]);
  });

  it("sorts by rent descending", () => {
    const sorted = filterAndSortCatalogHomes(CATALOG_HOMES, {
      ...DEFAULT_HOME_FILTERS,
      sort: "rent_desc",
    });

    expect(sorted[0].id).toBe("ruaka-two-bed");
    expect(sorted[sorted.length - 1].id).toBe("roysambu-single-room");
  });
});
