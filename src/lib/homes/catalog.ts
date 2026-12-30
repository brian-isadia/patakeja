import roysambuSingleRoom from "../../../public/images/landing/roysambu-single-room.webp";
import umojaBedsitter from "../../../public/images/landing/umoja-bedsitter.webp";
import kasaraniBedroom from "../../../public/listings/kasarani-bedroom.jpg";
import kasaraniKitchen from "../../../public/listings/kasarani-kitchen.jpg";
import kasaraniLivingRoom from "../../../public/listings/kasarani-living-room.jpg";
import kilimaniBalcony from "../../../public/listings/kilimani-balcony.jpg";
import kilimaniLivingRoom from "../../../public/listings/kilimani-living-room.jpg";
import roysambuOther from "../../../public/listings/roysambu-other.jpg";
import ruakaBedroom from "../../../public/listings/ruaka-bedroom.jpg";
import ruakaExterior from "../../../public/listings/ruaka-exterior.jpg";
import ruakaKitchen from "../../../public/listings/ruaka-kitchen.jpg";
import ruakaLivingRoom from "../../../public/listings/ruaka-living-room.jpg";
import umojaBathroom from "../../../public/listings/umoja-bathroom.jpg";
import umojaOther from "../../../public/listings/umoja-other.jpg";
import {
  type HomeFacets,
  type HomeListing,
  PROPERTY_TYPES,
  type PropertyType,
} from "./types";

export const CATALOG_HOMES: HomeListing[] = [
  {
    id: "kilimani-studio",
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
    owner: {
      fullName: "Otieno Ochieng",
      role: "caretaker",
      isVerified: true,
      phoneNumber: "+254723456789",
    },
    cover: {
      src: kilimaniBalcony,
      alt: "Sunset over the Nairobi skyline from the Kilimani studio balcony",
      roomType: "balcony",
      isPrimary: true,
    },
    gallery: [
      {
        src: kilimaniBalcony,
        alt: "Sunset over the Nairobi skyline from the Kilimani studio balcony",
        roomType: "balcony",
        isPrimary: true,
      },
      {
        src: kilimaniLivingRoom,
        alt: "Lounge and dining corner with city views in the Kilimani studio",
        roomType: "living_room",
        isPrimary: false,
      },
    ],
    createdAt: "2026-03-05T09:00:00.000Z",
  },
  {
    id: "ruaka-two-bed",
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
    owner: {
      fullName: "Wanjiku Mwangi",
      role: "admin",
      isVerified: true,
      phoneNumber: "+254712345678",
    },
    cover: {
      src: ruakaLivingRoom,
      alt: "Spacious grey-and-cream living room with balcony access in the Ruaka two-bedroom apartment",
      roomType: "living_room",
      isPrimary: true,
    },
    gallery: [
      {
        src: ruakaLivingRoom,
        alt: "Spacious grey-and-cream living room with balcony access in the Ruaka two-bedroom apartment",
        roomType: "living_room",
        isPrimary: true,
      },
      {
        src: ruakaBedroom,
        alt: "Master bedroom with warm wood tones and ensuite access",
        roomType: "bedroom",
        isPrimary: false,
      },
      {
        src: ruakaKitchen,
        alt: "White kitchen with island, breakfast stools and city views",
        roomType: "kitchen",
        isPrimary: false,
      },
      {
        src: ruakaExterior,
        alt: "Apartment block exterior, gated entrance and landscaped driveway",
        roomType: "exterior",
        isPrimary: false,
      },
    ],
    createdAt: "2026-03-04T09:00:00.000Z",
  },
  {
    id: "kasarani-one-bed",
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
    owner: {
      fullName: "Otieno Ochieng",
      role: "caretaker",
      isVerified: true,
      phoneNumber: "+254723456789",
    },
    cover: {
      src: kasaraniLivingRoom,
      alt: "Open-plan living room with a grey sofa and balcony at the Kasarani one-bedroom apartment",
      roomType: "living_room",
      isPrimary: true,
    },
    gallery: [
      {
        src: kasaraniLivingRoom,
        alt: "Open-plan living room with a grey sofa and balcony at the Kasarani one-bedroom apartment",
        roomType: "living_room",
        isPrimary: true,
      },
      {
        src: kasaraniBedroom,
        alt: "Bedroom with a burgundy duvet and large sunlit window",
        roomType: "bedroom",
        isPrimary: false,
      },
      {
        src: kasaraniKitchen,
        alt: "White galley kitchen with modern appliances",
        roomType: "kitchen",
        isPrimary: false,
      },
    ],
    createdAt: "2026-03-03T09:00:00.000Z",
  },
  {
    id: "umoja-bedsitter",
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
    owner: {
      fullName: "Kamau Njoroge",
      role: "tenant",
      isVerified: false,
      phoneNumber: "+254734567890",
    },
    cover: {
      src: umojaBedsitter,
      alt: "Warm, neatly styled bedsitter with a double bed, desk and window light in Umoja",
      roomType: "other",
      isPrimary: true,
    },
    gallery: [
      {
        src: umojaBedsitter,
        alt: "Warm, neatly styled bedsitter with a double bed, desk and window light in Umoja",
        roomType: "other",
        isPrimary: true,
      },
      {
        src: umojaOther,
        alt: "Built-in wardrobe and study desk in the Umoja bedsitter",
        roomType: "other",
        isPrimary: false,
      },
      {
        src: umojaBathroom,
        alt: "Tiled bathroom with instant shower and hand basin",
        roomType: "bathroom",
        isPrimary: false,
      },
    ],
    createdAt: "2026-03-02T09:00:00.000Z",
  },
  {
    id: "roysambu-single-room",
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
    owner: {
      fullName: "Kamau Njoroge",
      role: "tenant",
      isVerified: false,
      phoneNumber: "+254734567890",
    },
    cover: {
      src: roysambuSingleRoom,
      alt: "Bright, tidy single room with a bed, study desk and woven rug in Roysambu",
      roomType: "other",
      isPrimary: true,
    },
    gallery: [
      {
        src: roysambuSingleRoom,
        alt: "Bright, tidy single room with a bed, study desk and woven rug in Roysambu",
        roomType: "other",
        isPrimary: true,
      },
      {
        src: roysambuOther,
        alt: "Single room with a wooden bed, desk and garden-facing window",
        roomType: "other",
        isPrimary: false,
      },
    ],
    createdAt: "2026-03-01T09:00:00.000Z",
  },
];

export const CATALOG_HOME_IDS = CATALOG_HOMES.map((home) => home.id);

export function buildFacetsFromRows(
  rows: Array<{
    county: string;
    estate: string;
    propertyType: PropertyType;
    monthlyRentKes: number;
  }>,
): HomeFacets {
  const countySet = new Set<string>();
  const estatesByCountySets = new Map<string, Set<string>>();
  const allEstatesSet = new Set<string>();
  const typeSet = new Set<PropertyType>();

  let minRent = Number.POSITIVE_INFINITY;
  let maxRent = 0;

  for (const row of rows) {
    countySet.add(row.county);
    allEstatesSet.add(row.estate);
    typeSet.add(row.propertyType);

    let countyEstates = estatesByCountySets.get(row.county);
    if (!countyEstates) {
      countyEstates = new Set<string>();
      estatesByCountySets.set(row.county, countyEstates);
    }
    countyEstates.add(row.estate);

    if (row.monthlyRentKes < minRent) minRent = row.monthlyRentKes;
    if (row.monthlyRentKes > maxRent) maxRent = row.monthlyRentKes;
  }

  const counties = [...countySet].sort((a, b) => a.localeCompare(b));
  const estatesByCounty: Record<string, string[]> = {};
  for (const county of counties) {
    estatesByCounty[county] = [...(estatesByCountySets.get(county) ?? [])].sort(
      (a, b) => a.localeCompare(b),
    );
  }

  return {
    counties,
    estatesByCounty,
    allEstates: [...allEstatesSet].sort((a, b) => a.localeCompare(b)),
    propertyTypes: PROPERTY_TYPES.filter((type) => typeSet.has(type)),
    rentBounds:
      rows.length > 0 ? { min: minRent, max: maxRent } : { min: 0, max: 0 },
    totalCount: rows.length,
  };
}

export function getCatalogFacets(): HomeFacets {
  return buildFacetsFromRows(CATALOG_HOMES);
}
