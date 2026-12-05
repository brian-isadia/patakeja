import { sql, relations } from "drizzle-orm";
import {
  pgTable,
  pgEnum,
  serial,
  text,
  integer,
  boolean,
  timestamp,
  index,
  uniqueIndex,
  check,
} from "drizzle-orm/pg-core";

// ==========================================
// Enums
// ==========================================
export const userRoleEnum = pgEnum("user_role", [
  "tenant",
  "landlord",
  "caretaker",
  "admin",
]);

export const propertyTypeEnum = pgEnum("property_type", [
  "single_room",
  "bedsitter",
  "studio",
  "one_bedroom",
  "two_bedroom",
  "three_bedroom",
  "maisonette",
  "bungalow",
]);

export const listingStatusEnum = pgEnum("listing_status", [
  "available",
  "booked",
  "occupied",
]);

export const waterAvailabilityEnum = pgEnum("water_availability", [
  "constant_borehole",
  "council_scheduled",
  "borehole_and_council",
  "tank_storage",
]);

export const roomTypeEnum = pgEnum("room_type", [
  "living_room",
  "bedroom",
  "kitchen",
  "bathroom",
  "exterior",
  "balcony",
  "other",
]);

// ==========================================
// Tables
// ==========================================

// Users (Landlords, Caretakers, Tenants, Admins)
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  fullName: text("full_name").notNull(),
  phoneNumber: text("phone_number").notNull().unique(), // e.g., +2547XXXXXXXX
  email: text("email").unique(),
  role: userRoleEnum("role").default("tenant").notNull(),
  isVerified: boolean("is_verified").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Property Listings
export const listings = pgTable(
  "listings",
  {
    id: serial("id").primaryKey(),
    ownerId: integer("owner_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),

    title: text("title").notNull(),
    description: text("description").notNull(),
    propertyType: propertyTypeEnum("property_type").notNull(),
    status: listingStatusEnum("status").default("available").notNull(),

    // Location details
    county: text("county").notNull(), // e.g., "Nairobi", "Kiambu"
    estate: text("estate").notNull(), // e.g., "Umoja", "Kasarani", "Ruaka"
    landmark: text("landmark"), // e.g., "Near Quickmart"

    // Pricing in KES (whole numbers)
    monthlyRentKes: integer("monthly_rent_kes").notNull(),
    depositKes: integer("deposit_kes").notNull(),
    garbageFeeKes: integer("garbage_fee_kes").default(0).notNull(),

    // Kenyan rental essentials
    waterAvailability: waterAvailabilityEnum("water_availability")
      .default("council_scheduled")
      .notNull(),
    hasPrepaidToken: boolean("has_prepaid_token").default(true).notNull(),
    hasWifi: boolean("has_wifi").default(false).notNull(),
    hasParking: boolean("has_parking").default(false).notNull(),
    isGated: boolean("is_gated").default(true).notNull(),

    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [
    index("idx_listings_estate").on(table.estate),
    index("idx_listings_rent").on(table.monthlyRentKes),
    index("idx_listings_status").on(table.status),
  ],
);

// Listing Photos (max 6 per listing, enforced via sortOrder 0–5)
export const listingImages = pgTable(
  "listing_images",
  {
    id: serial("id").primaryKey(),
    listingId: integer("listing_id")
      .references(() => listings.id, { onDelete: "cascade" })
      .notNull(),
    imageUrl: text("image_url").notNull(),
    roomType: roomTypeEnum("room_type").default("other").notNull(),
    isPrimary: boolean("is_primary").default(false).notNull(),
    // 0 to 5 = maximum of 6 slots per listing
    sortOrder: integer("sort_order").notNull(),
  },
  (table) => [
    uniqueIndex("idx_listing_images_slot").on(table.listingId, table.sortOrder),
    check(
      "chk_max_six_photos",
      sql`${table.sortOrder} >= 0 AND ${table.sortOrder} <= 5`,
    ),
  ],
);

// ==========================================
// Relations (for Drizzle Relational Queries)
// ==========================================
export const usersRelations = relations(users, ({ many }) => ({
  listings: many(listings),
}));

export const listingsRelations = relations(listings, ({ one, many }) => ({
  owner: one(users, {
    fields: [listings.ownerId],
    references: [users.id],
  }),
  images: many(listingImages),
}));

export const listingImagesRelations = relations(listingImages, ({ one }) => ({
  listing: one(listings, {
    fields: [listingImages.listingId],
    references: [listings.id],
  }),
}));
