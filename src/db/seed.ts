import { config } from "dotenv";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { listingImages, listings, users } from "./schema";

// Load .env.local before reading DATABASE_URL
config({ path: ".env.local" });

if (process.env.NODE_ENV === "production") {
  throw new Error("Refusing to run seed script in production.");
}

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is not set in .env.local");
}

const conn = postgres(connectionString, { max: 1 });
const db = drizzle(conn);

type RoomType =
  | "living_room"
  | "bedroom"
  | "kitchen"
  | "bathroom"
  | "exterior"
  | "balcony"
  | "other";

function buildImages(
  listingId: number,
  photos: Array<{ imageUrl: string; roomType: RoomType }>,
) {
  return photos.map((photo, index) => ({
    listingId,
    imageUrl: photo.imageUrl,
    roomType: photo.roomType,
    isPrimary: index === 0,
    sortOrder: index, // Guaranteed 0..5 unique slots per listing
  }));
}

async function seed() {
  console.log("Seeding PataKeja database...");

  // 1. Insert users covering the allowed poster roles (tenant, landlord, caretaker, admin)
  const seededUsers = await db
    .insert(users)
    .values([
      {
        fullName: "Otieno Ochieng",
        phoneNumber: "+254723456789",
        email: "otieno@example.com",
        role: "caretaker",
        isVerified: true,
      },
      {
        fullName: "Wanjiku Mwangi",
        phoneNumber: "+254712345678",
        email: "wanjiku@example.com",
        role: "admin",
        isVerified: true,
      },
      {
        fullName: "Kamau Njoroge",
        phoneNumber: "+254734567890",
        email: "kamau@example.com",
        role: "tenant",
        isVerified: false,
      },
    ])
    .onConflictDoNothing()
    .returning();

  const activeUsers =
    seededUsers.length > 0 ? seededUsers : await db.select().from(users);

  const caretaker = activeUsers.find((u) => u.role === "caretaker");
  const admin = activeUsers.find((u) => u.role === "admin");
  const tenant = activeUsers.find((u) => u.role === "tenant");

  if (!caretaker || !admin || !tenant) {
    throw new Error("Expected caretaker, admin, and tenant users to exist.");
  }

  // 2. Insert sample listings
  const seededListings = await db
    .insert(listings)
    .values([
      {
        ownerId: tenant.id,
        title: "Spacious Bedsitter near Umoja Market",
        description:
          "Clean, tiled bedsitter with instant shower, inbuilt wardrobe, and reliable borehole water. 3 minutes from the main stage.",
        propertyType: "bedsitter",
        status: "available",
        county: "Nairobi",
        estate: "Umoja",
        landmark: "Near Umoja Market",
        monthlyRentKes: 9500,
        depositKes: 9500,
        garbageFeeKes: 300,
        waterAvailability: "constant_borehole",
        hasPrepaidToken: true,
        hasWifi: true,
        hasParking: false,
        isGated: true,
      },
      {
        ownerId: caretaker.id,
        title: "Modern 1-Bedroom Apartment in Kasarani",
        description:
          "Well-lit 1-bedroom unit with balcony, open-plan kitchen, and 24/7 security guard. Ready for immediate occupation.",
        propertyType: "one_bedroom",
        status: "available",
        county: "Nairobi",
        estate: "Kasarani",
        landmark: "Near TRM Drive",
        monthlyRentKes: 16000,
        depositKes: 16000,
        garbageFeeKes: 500,
        waterAvailability: "borehole_and_council",
        hasPrepaidToken: true,
        hasWifi: true,
        hasParking: true,
        isGated: true,
      },
      {
        ownerId: tenant.id,
        title: "Affordable Single Room in Roysambu",
        description:
          "Neat single room with shared clean washrooms, constant water storage tanks, and easy matatu access along Thika Road.",
        propertyType: "single_room",
        status: "available",
        county: "Nairobi",
        estate: "Roysambu",
        landmark: "Near Lumumba Drive",
        monthlyRentKes: 5500,
        depositKes: 5500,
        garbageFeeKes: 200,
        waterAvailability: "tank_storage",
        hasPrepaidToken: true,
        hasWifi: false,
        hasParking: false,
        isGated: true,
      },
      {
        ownerId: admin.id,
        title: "Executive 2-Bedroom Master Ensuite in Ruaka",
        description:
          "Spacious 2-bedroom apartment with ample parking, kids' play area, fiber internet ready, and perimeter electric fence.",
        propertyType: "two_bedroom",
        status: "booked",
        county: "Kiambu",
        estate: "Ruaka",
        landmark: "Near Two Rivers Mall",
        monthlyRentKes: 32000,
        depositKes: 32000,
        garbageFeeKes: 500,
        waterAvailability: "constant_borehole",
        hasPrepaidToken: true,
        hasWifi: true,
        hasParking: true,
        isGated: true,
      },
      {
        ownerId: caretaker.id,
        title: "Cozy Studio Apartment in Kilimani",
        description:
          "Modern studio with fitted cabinets, rooftop laundry area, backup generator, and biometric gate access.",
        propertyType: "studio",
        status: "available",
        county: "Nairobi",
        estate: "Kilimani",
        landmark: "Near Yaya Centre",
        monthlyRentKes: 28000,
        depositKes: 28000,
        garbageFeeKes: 1000,
        waterAvailability: "borehole_and_council",
        hasPrepaidToken: true,
        hasWifi: true,
        hasParking: true,
        isGated: true,
      },
    ])
    .returning();

  // 3. Attach room-labeled photos matching min/max rules
  const [umoja, kasarani, roysambu, ruaka, kilimani] = seededListings;

  const imageRows = [
    ...buildImages(umoja.id, [
      { imageUrl: "/images/landing/umoja-bedsitter.webp", roomType: "other" },
      { imageUrl: "/listings/umoja-other.jpg", roomType: "other" },
      { imageUrl: "/listings/umoja-bathroom.jpg", roomType: "bathroom" },
    ]),
    ...buildImages(kasarani.id, [
      {
        imageUrl: "/listings/kasarani-living-room.jpg",
        roomType: "living_room",
      },
      { imageUrl: "/listings/kasarani-bedroom.jpg", roomType: "bedroom" },
      { imageUrl: "/listings/kasarani-kitchen.jpg", roomType: "kitchen" },
    ]),
    ...buildImages(roysambu.id, [
      {
        imageUrl: "/images/landing/roysambu-single-room.webp",
        roomType: "other",
      },
      { imageUrl: "/listings/roysambu-other.jpg", roomType: "other" },
    ]),
    ...buildImages(ruaka.id, [
      { imageUrl: "/listings/ruaka-living-room.jpg", roomType: "living_room" },
      { imageUrl: "/listings/ruaka-bedroom.jpg", roomType: "bedroom" },
      { imageUrl: "/listings/ruaka-kitchen.jpg", roomType: "kitchen" },
      { imageUrl: "/listings/ruaka-exterior.jpg", roomType: "exterior" },
    ]),
    ...buildImages(kilimani.id, [
      { imageUrl: "/listings/kilimani-balcony.jpg", roomType: "balcony" },
      {
        imageUrl: "/listings/kilimani-living-room.jpg",
        roomType: "living_room",
      },
    ]),
  ];

  await db.insert(listingImages).values(imageRows);

  console.log(
    `Seeded ${activeUsers.length} users, ${seededListings.length} listings, and ${imageRows.length} room images.`,
  );
}

seed()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await conn.end();
  });
