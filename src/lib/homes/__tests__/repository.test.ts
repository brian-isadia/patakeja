import { afterEach, beforeEach, describe, expect, it } from "bun:test";
import { DEFAULT_HOME_FILTERS, parseHomeFilters } from "../filters";
import { getFilteredHomes, getHomeById } from "../repository";

describe("homes repository (catalog fallback)", () => {
  const originalDatabaseUrl = process.env.DATABASE_URL;

  beforeEach(() => {
    delete process.env.DATABASE_URL;
  });

  afterEach(() => {
    if (originalDatabaseUrl !== undefined) {
      process.env.DATABASE_URL = originalDatabaseUrl;
    } else {
      delete process.env.DATABASE_URL;
    }
  });

  it("returns all catalog homes and accurate facets when DATABASE_URL is unset", async () => {
    const result = await getFilteredHomes(DEFAULT_HOME_FILTERS);

    expect(result.source).toBe("catalog");
    expect(result.totalCount).toBe(5);
    expect(result.homes).toHaveLength(5);
    expect(result.facets.counties).toEqual(["Kiambu", "Nairobi"]);
    expect(result.facets.estatesByCounty.Kiambu).toEqual(["Ruaka"]);
    expect(result.facets.estatesByCounty.Nairobi).toEqual([
      "Kasarani",
      "Kilimani",
      "Roysambu",
      "Umoja",
    ]);
    expect(result.facets.rentBounds).toEqual({ min: 5500, max: 32000 });
  });

  it("applies filters while preserving full unfiltered facets", async () => {
    const filters = parseHomeFilters({
      estate: "Roysambu",
      parking: "1",
    });
    const result = await getFilteredHomes(filters);

    expect(result.source).toBe("catalog");
    expect(result.homes).toHaveLength(0);
    expect(result.totalCount).toBe(5);
    expect(result.facets.allEstates).toHaveLength(5);
  });

  it("returns a catalog home with related listings excluding itself", async () => {
    const detail = await getHomeById("kasarani-one-bed");

    expect(detail).not.toBeNull();
    expect(detail?.source).toBe("catalog");
    expect(detail?.home.estate).toBe("Kasarani");
    expect(detail?.related.length).toBeGreaterThan(0);
    expect(detail?.related.length).toBeLessThanOrEqual(3);
    expect(
      detail?.related.every((item) => item.id !== "kasarani-one-bed"),
    ).toBe(true);
  });

  it("returns null for an unknown listing id", async () => {
    const detail = await getHomeById("does-not-exist");
    expect(detail).toBeNull();
  });
});
