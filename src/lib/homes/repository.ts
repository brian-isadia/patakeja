import { and, asc, desc, eq, gte, ilike, lte, ne, or } from "drizzle-orm";
import { getDb } from "@/db";
import { listings } from "@/db/schema";
import {
  buildFacetsFromRows,
  CATALOG_HOMES,
  getCatalogFacets,
} from "./catalog";
import { filterAndSortCatalogHomes, type HomeFilterState } from "./filters";
import {
  type HomeFacets,
  type HomeImage,
  type HomeListing,
  ROOM_TYPE_LABELS,
} from "./types";

export type DataSource = "database" | "catalog";

export type FilteredHomesResult = {
  homes: HomeListing[];
  facets: HomeFacets;
  totalCount: number;
  source: DataSource;
};

export type HomeDetailResult = {
  home: HomeListing;
  related: HomeListing[];
  source: DataSource;
};

let hasWarnedDbError = false;

function warnDbFallback(context: string, error: unknown): void {
  if (hasWarnedDbError) return;
  hasWarnedDbError = true;
  console.warn(
    `[PataKeja] Database query failed during ${context}; falling back to local catalog.`,
    error,
  );
}

function escapeLike(value: string): string {
  return value.replace(/[\\%_]/g, (char) => `\\${char}`);
}

type DbListingRow = {
  id: number;
  title: string;
  description: string;
  propertyType: HomeListing["propertyType"];
  status: HomeListing["status"];
  county: string;
  estate: string;
  landmark: string | null;
  monthlyRentKes: number;
  depositKes: number;
  garbageFeeKes: number;
  waterAvailability: HomeListing["waterAvailability"];
  hasPrepaidToken: boolean;
  hasWifi: boolean;
  hasParking: boolean;
  isGated: boolean;
  createdAt: Date;
  owner: {
    fullName: string;
    role: HomeListing["owner"]["role"];
    isVerified: boolean;
    phoneNumber: string;
  };
  images: Array<{
    imageUrl: string;
    roomType: HomeImage["roomType"];
    isPrimary: boolean;
    sortOrder: number;
  }>;
};

function mapDbRowToHomeListing(row: DbListingRow): HomeListing {
  const sortedImages = [...row.images].sort(
    (a, b) => a.sortOrder - b.sortOrder,
  );

  const gallery: HomeImage[] =
    sortedImages.length > 0
      ? sortedImages.map((img) => ({
          src: img.imageUrl,
          alt: `${row.title} — ${ROOM_TYPE_LABELS[img.roomType]}`,
          roomType: img.roomType,
          isPrimary: img.isPrimary,
        }))
      : [
          {
            src: "/images/landing/hero-arrival.webp",
            alt: row.title,
            roomType: "other",
            isPrimary: true,
          },
        ];

  const cover = gallery.find((img) => img.isPrimary) ?? gallery[0];

  return {
    id: String(row.id),
    title: row.title,
    description: row.description,
    propertyType: row.propertyType,
    status: row.status,
    county: row.county,
    estate: row.estate,
    landmark: row.landmark,
    monthlyRentKes: row.monthlyRentKes,
    depositKes: row.depositKes,
    garbageFeeKes: row.garbageFeeKes,
    waterAvailability: row.waterAvailability,
    hasPrepaidToken: row.hasPrepaidToken,
    hasWifi: row.hasWifi,
    hasParking: row.hasParking,
    isGated: row.isGated,
    owner: {
      fullName: row.owner.fullName,
      role: row.owner.role,
      isVerified: row.owner.isVerified,
      phoneNumber: row.owner.phoneNumber,
    },
    cover,
    gallery,
    createdAt: row.createdAt.toISOString(),
  };
}

function selectRelatedCatalogHomes(home: HomeListing): HomeListing[] {
  return CATALOG_HOMES.filter((candidate) => candidate.id !== home.id)
    .sort((a, b) => {
      const aRank =
        a.estate === home.estate ? 0 : a.county === home.county ? 1 : 2;
      const bRank =
        b.estate === home.estate ? 0 : b.county === home.county ? 1 : 2;
      return aRank - bRank || Date.parse(b.createdAt) - Date.parse(a.createdAt);
    })
    .slice(0, 3);
}

export async function getFilteredHomes(
  filters: HomeFilterState,
): Promise<FilteredHomesResult> {
  const db = getDb();

  if (db) {
    try {
      const conditions = [];

      if (filters.q) {
        const pattern = `%${escapeLike(filters.q)}%`;
        conditions.push(
          or(
            ilike(listings.title, pattern),
            ilike(listings.description, pattern),
            ilike(listings.estate, pattern),
            ilike(listings.county, pattern),
            ilike(listings.landmark, pattern),
          ),
        );
      }

      if (filters.county) {
        conditions.push(ilike(listings.county, escapeLike(filters.county)));
      }

      if (filters.estate) {
        conditions.push(ilike(listings.estate, escapeLike(filters.estate)));
      }

      if (filters.type) {
        conditions.push(eq(listings.propertyType, filters.type));
      }

      if (filters.status) {
        conditions.push(eq(listings.status, filters.status));
      }

      if (filters.water) {
        conditions.push(eq(listings.waterAvailability, filters.water));
      }

      if (filters.minRent !== null) {
        conditions.push(gte(listings.monthlyRentKes, filters.minRent));
      }

      if (filters.maxRent !== null) {
        conditions.push(lte(listings.monthlyRentKes, filters.maxRent));
      }

      if (filters.wifi) conditions.push(eq(listings.hasWifi, true));
      if (filters.parking) conditions.push(eq(listings.hasParking, true));
      if (filters.gated) conditions.push(eq(listings.isGated, true));
      if (filters.token) conditions.push(eq(listings.hasPrepaidToken, true));

      const orderBy =
        filters.sort === "rent_asc"
          ? [
              asc(listings.monthlyRentKes),
              desc(listings.createdAt),
              desc(listings.id),
            ]
          : filters.sort === "rent_desc"
            ? [
                desc(listings.monthlyRentKes),
                desc(listings.createdAt),
                desc(listings.id),
              ]
            : [desc(listings.createdAt), desc(listings.id)];

      const [matchedRows, facetRows] = await Promise.all([
        db.query.listings.findMany({
          where: conditions.length > 0 ? and(...conditions) : undefined,
          orderBy,
          with: {
            owner: {
              columns: {
                fullName: true,
                role: true,
                isVerified: true,
                phoneNumber: true,
              },
            },
            images: {
              columns: {
                imageUrl: true,
                roomType: true,
                isPrimary: true,
                sortOrder: true,
              },
              orderBy: (image, { asc: ascSort }) => [ascSort(image.sortOrder)],
            },
          },
        }),
        db
          .select({
            county: listings.county,
            estate: listings.estate,
            propertyType: listings.propertyType,
            monthlyRentKes: listings.monthlyRentKes,
          })
          .from(listings),
      ]);

      const facets = buildFacetsFromRows(facetRows);
      return {
        homes: matchedRows.map(mapDbRowToHomeListing),
        facets,
        totalCount: facets.totalCount,
        source: "database",
      };
    } catch (error) {
      warnDbFallback("getFilteredHomes", error);
    }
  }

  const catalogFacets = getCatalogFacets();
  return {
    homes: filterAndSortCatalogHomes(CATALOG_HOMES, filters),
    facets: catalogFacets,
    totalCount: catalogFacets.totalCount,
    source: "catalog",
  };
}

export async function getHomeById(
  id: string,
): Promise<HomeDetailResult | null> {
  const db = getDb();

  if (db && /^[1-9]\d*$/.test(id)) {
    try {
      const numericId = Number.parseInt(id, 10);

      const row = await db.query.listings.findFirst({
        where: eq(listings.id, numericId),
        with: {
          owner: {
            columns: {
              fullName: true,
              role: true,
              isVerified: true,
              phoneNumber: true,
            },
          },
          images: {
            columns: {
              imageUrl: true,
              roomType: true,
              isPrimary: true,
              sortOrder: true,
            },
            orderBy: (image, { asc: ascSort }) => [ascSort(image.sortOrder)],
          },
        },
      });

      if (!row) {
        return null;
      }

      const candidateRows = await db.query.listings.findMany({
        where: ne(listings.id, numericId),
        orderBy: [desc(listings.createdAt), desc(listings.id)],
        limit: 24,
        with: {
          owner: {
            columns: {
              fullName: true,
              role: true,
              isVerified: true,
              phoneNumber: true,
            },
          },
          images: {
            columns: {
              imageUrl: true,
              roomType: true,
              isPrimary: true,
              sortOrder: true,
            },
            orderBy: (image, { asc: ascSort }) => [ascSort(image.sortOrder)],
          },
        },
      });

      const home = mapDbRowToHomeListing(row);
      const related = candidateRows
        .map(mapDbRowToHomeListing)
        .sort((a, b) => {
          const aRank =
            a.estate.toLowerCase() === home.estate.toLowerCase()
              ? 0
              : a.county.toLowerCase() === home.county.toLowerCase()
                ? 1
                : 2;
          const bRank =
            b.estate.toLowerCase() === home.estate.toLowerCase()
              ? 0
              : b.county.toLowerCase() === home.county.toLowerCase()
                ? 1
                : 2;
          return (
            aRank - bRank || Date.parse(b.createdAt) - Date.parse(a.createdAt)
          );
        })
        .slice(0, 3);

      return {
        home,
        related,
        source: "database",
      };
    } catch (error) {
      warnDbFallback("getHomeById", error);
    }
  }

  const catalogHome = CATALOG_HOMES.find((item) => item.id === id);
  if (!catalogHome) {
    return null;
  }

  return {
    home: catalogHome,
    related: selectRelatedCatalogHomes(catalogHome),
    source: "catalog",
  };
}
