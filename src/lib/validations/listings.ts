import { z } from "zod";

export const MULTI_ROOM_TYPES = [
  "one_bedroom",
  "two_bedroom",
  "three_bedroom",
  "maisonette",
  "bungalow",
] as const;

export const ALLOWED_POSTER_ROLES = [
  "tenant",
  "landlord",
  "caretaker",
  "admin",
] as const;

const listingImageSchema = z.object({
  imageUrl: z.url("Must be a valid image URL"),
  roomType: z.enum([
    "living_room",
    "bedroom",
    "kitchen",
    "bathroom",
    "exterior",
    "balcony",
    "other",
  ]),
  isPrimary: z.boolean().default(false),
});

export const createListingSchema = z
  .object({
    title: z.string().min(5),
    description: z.string().min(20),
    propertyType: z.enum([
      "single_room",
      "bedsitter",
      "studio",
      "one_bedroom",
      "two_bedroom",
      "three_bedroom",
      "maisonette",
      "bungalow",
    ]),
    county: z.string().min(2),
    estate: z.string().min(2),
    landmark: z.string().optional(),
    monthlyRentKes: z.number().int().positive(),
    depositKes: z.number().int().nonnegative(),
    garbageFeeKes: z.number().int().nonnegative().default(0),
    waterAvailability: z.enum([
      "constant_borehole",
      "council_scheduled",
      "borehole_and_council",
      "tank_storage",
    ]),
    hasPrepaidToken: z.boolean().default(true),
    hasWifi: z.boolean().default(false),
    hasParking: z.boolean().default(false),
    isGated: z.boolean().default(true),
    images: z
      .array(listingImageSchema)
      .max(6, "A listing can have up to 6 photos"),
  })
  .superRefine((data, ctx) => {
    const isMultiRoom = (MULTI_ROOM_TYPES as readonly string[]).includes(
      data.propertyType,
    );
    const minPhotos = isMultiRoom ? 2 : 1;

    if (data.images.length < minPhotos) {
      ctx.addIssue({
        code: "custom",
        path: ["images"],
        message: `${data.propertyType.replace("_", " ")} listings require at least ${minPhotos} photo(s).`,
      });
    }
  });
