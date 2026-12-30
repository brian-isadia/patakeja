import type { StaticImageData } from "next/image";

import heroArrivalImage from "../../public/images/landing/hero-arrival.webp";
import landlordKeysImage from "../../public/images/landing/landlord-keys.webp";
import manifestoDetailImage from "../../public/images/landing/manifesto-detail.webp";
import roysambuSingleRoom from "../../public/images/landing/roysambu-single-room.webp";
import umojaBedsitter from "../../public/images/landing/umoja-bedsitter.webp";
import kasaraniBedroom from "../../public/listings/kasarani-bedroom.jpg";
import kasaraniKitchen from "../../public/listings/kasarani-kitchen.jpg";
import kasaraniLivingRoom from "../../public/listings/kasarani-living-room.jpg";
import kilimaniBalcony from "../../public/listings/kilimani-balcony.jpg";
import kilimaniLivingRoom from "../../public/listings/kilimani-living-room.jpg";
import roysambuOther from "../../public/listings/roysambu-other.jpg";
import ruakaBedroom from "../../public/listings/ruaka-bedroom.jpg";
import ruakaExterior from "../../public/listings/ruaka-exterior.jpg";
import ruakaKitchen from "../../public/listings/ruaka-kitchen.jpg";
import ruakaLivingRoom from "../../public/listings/ruaka-living-room.jpg";
import umojaBathroom from "../../public/listings/umoja-bathroom.jpg";
import umojaOther from "../../public/listings/umoja-other.jpg";

export const EXPLORE_ESTATE_EVENT = "patakeja:explore-estate";

export type HomeType =
  | "single_room"
  | "bedsitter"
  | "studio"
  | "one_bedroom"
  | "two_bedroom";

export type HomeStatus = "available" | "booked";

export type NeighborhoodName =
  | "Kilimani"
  | "Ruaka"
  | "Kasarani"
  | "Umoja"
  | "Roysambu";

export type County = "Nairobi" | "Kiambu";

export type LandingHome = {
  id: string;
  title: string;
  description: string;
  estate: NeighborhoodName;
  county: County;
  landmark: string;
  propertyType: HomeType;
  typeLabel: string;
  status: HomeStatus;
  rentKes: number;
  depositKes: number;
  garbageFeeKes: number;
  amenities: string[];
  cover: StaticImageData;
  coverAlt: string;
  gallery: { src: StaticImageData; alt: string }[];
};

export type Neighborhood = {
  name: NeighborhoodName;
  county: County;
  tagline: string;
  fromRentKes: number;
  image: StaticImageData;
};

export const heroArrival = heroArrivalImage;
export const manifestoDetail = manifestoDetailImage;
export const landlordKeys = landlordKeysImage;

export function formatKes(value: number): string {
  return `KES ${new Intl.NumberFormat("en-US").format(value)}`;
}

export const homes: LandingHome[] = [
  {
    id: "kilimani-studio",
    title: "Cozy Studio Apartment in Kilimani",
    description:
      "Modern studio with fitted cabinets, rooftop laundry area, backup generator, and biometric gate access.",
    estate: "Kilimani",
    county: "Nairobi",
    landmark: "Near Yaya Centre",
    propertyType: "studio",
    typeLabel: "Studio",
    status: "available",
    rentKes: 28000,
    depositKes: 28000,
    garbageFeeKes: 1000,
    amenities: [
      "Wi-Fi",
      "Parking",
      "Gated compound",
      "Prepaid token",
      "Borehole & council water",
    ],
    cover: kilimaniBalcony,
    coverAlt:
      "Sunset over the Nairobi skyline from the Kilimani studio balcony",
    gallery: [
      {
        src: kilimaniBalcony,
        alt: "Sunset over the Nairobi skyline from the Kilimani studio balcony",
      },
      {
        src: kilimaniLivingRoom,
        alt: "Lounge and dining corner with city views in the Kilimani studio",
      },
    ],
  },
  {
    id: "ruaka-two-bed",
    title: "Executive 2-Bedroom Master Ensuite in Ruaka",
    description:
      "Spacious 2-bedroom apartment with ample parking, kids' play area, fiber internet ready, and perimeter electric fence.",
    estate: "Ruaka",
    county: "Kiambu",
    landmark: "Near Two Rivers Mall",
    propertyType: "two_bedroom",
    typeLabel: "2-bedroom",
    status: "booked",
    rentKes: 32000,
    depositKes: 32000,
    garbageFeeKes: 500,
    amenities: [
      "Wi-Fi",
      "Parking",
      "Gated compound",
      "Prepaid token",
      "Constant borehole water",
    ],
    cover: ruakaLivingRoom,
    coverAlt:
      "Spacious grey-and-cream living room with balcony access in the Ruaka two-bedroom apartment",
    gallery: [
      {
        src: ruakaLivingRoom,
        alt: "Spacious grey-and-cream living room with balcony access in the Ruaka two-bedroom apartment",
      },
      {
        src: ruakaBedroom,
        alt: "Master bedroom with warm wood tones and ensuite access",
      },
      {
        src: ruakaKitchen,
        alt: "White kitchen with island, breakfast stools and city views",
      },
      {
        src: ruakaExterior,
        alt: "Apartment block exterior, gated entrance and landscaped driveway",
      },
    ],
  },
  {
    id: "kasarani-one-bed",
    title: "Modern 1-Bedroom Apartment in Kasarani",
    description:
      "Well-lit 1-bedroom unit with balcony, open-plan kitchen, and 24/7 security guard. Ready for immediate occupation.",
    estate: "Kasarani",
    county: "Nairobi",
    landmark: "Near TRM Drive",
    propertyType: "one_bedroom",
    typeLabel: "1-bedroom",
    status: "available",
    rentKes: 16000,
    depositKes: 16000,
    garbageFeeKes: 500,
    amenities: [
      "Wi-Fi",
      "Parking",
      "Gated compound",
      "Prepaid token",
      "Borehole & council water",
    ],
    cover: kasaraniLivingRoom,
    coverAlt:
      "Open-plan living room with a grey sofa and balcony at the Kasarani one-bedroom apartment",
    gallery: [
      {
        src: kasaraniLivingRoom,
        alt: "Open-plan living room with a grey sofa and balcony at the Kasarani one-bedroom apartment",
      },
      {
        src: kasaraniBedroom,
        alt: "Bedroom with a burgundy duvet and large sunlit window",
      },
      {
        src: kasaraniKitchen,
        alt: "White galley kitchen with modern appliances",
      },
    ],
  },
  {
    id: "umoja-bedsitter",
    title: "Spacious Bedsitter near Umoja Market",
    description:
      "Clean, tiled bedsitter with instant shower, inbuilt wardrobe, and reliable borehole water. 3 minutes from the main stage.",
    estate: "Umoja",
    county: "Nairobi",
    landmark: "Near Umoja Market",
    propertyType: "bedsitter",
    typeLabel: "Bedsitter",
    status: "available",
    rentKes: 9500,
    depositKes: 9500,
    garbageFeeKes: 300,
    amenities: [
      "Wi-Fi",
      "Gated compound",
      "Prepaid token",
      "Constant borehole water",
    ],
    cover: umojaBedsitter,
    coverAlt:
      "Warm, neatly styled bedsitter with a double bed, desk and window light in Umoja",
    gallery: [
      {
        src: umojaBedsitter,
        alt: "Warm, neatly styled bedsitter with a double bed, desk and window light in Umoja",
      },
      {
        src: umojaOther,
        alt: "Built-in wardrobe and study desk in the Umoja bedsitter",
      },
      {
        src: umojaBathroom,
        alt: "Tiled bathroom with instant shower and hand basin",
      },
    ],
  },
  {
    id: "roysambu-single-room",
    title: "Affordable Single Room in Roysambu",
    description:
      "Neat single room with shared clean washrooms, constant water storage tanks, and easy matatu access along Thika Road.",
    estate: "Roysambu",
    county: "Nairobi",
    landmark: "Near Lumumba Drive",
    propertyType: "single_room",
    typeLabel: "Single room",
    status: "available",
    rentKes: 5500,
    depositKes: 5500,
    garbageFeeKes: 200,
    amenities: ["Gated compound", "Prepaid token", "Tank storage water"],
    cover: roysambuSingleRoom,
    coverAlt:
      "Bright, tidy single room with a bed, study desk and woven rug in Roysambu",
    gallery: [
      {
        src: roysambuSingleRoom,
        alt: "Bright, tidy single room with a bed, study desk and woven rug in Roysambu",
      },
      {
        src: roysambuOther,
        alt: "Single room with a wooden bed, desk and garden-facing window",
      },
    ],
  },
];

export const neighborhoods: Neighborhood[] = [
  {
    name: "Kilimani",
    county: "Nairobi",
    tagline: "City energy, studio calm",
    fromRentKes: 28000,
    image: kilimaniBalcony,
  },
  {
    name: "Ruaka",
    county: "Kiambu",
    tagline: "Space for the whole family",
    fromRentKes: 32000,
    image: ruakaLivingRoom,
  },
  {
    name: "Kasarani",
    county: "Nairobi",
    tagline: "Easy starts, quick connections",
    fromRentKes: 16000,
    image: kasaraniLivingRoom,
  },
  {
    name: "Umoja",
    county: "Nairobi",
    tagline: "Good value, great neighbours",
    fromRentKes: 9500,
    image: umojaBedsitter,
  },
  {
    name: "Roysambu",
    county: "Nairobi",
    tagline: "Simple living, well connected",
    fromRentKes: 5500,
    image: roysambuSingleRoom,
  },
];

export const faqs: { question: string; answer: string }[] = [
  {
    question: "What does PataKeja do?",
    answer:
      "PataKeja is a house-hunting platform that connects renters directly with landlords and caretakers. Filter vacant homes by neighbourhood, home type, and monthly rent in KES — and see real photos before you travel.",
  },
  {
    question: "How much does it cost to use PataKeja?",
    answer:
      "Nothing. PataKeja is free for house hunters, and there are no broker fees. You deal directly with the landlord or caretaker.",
  },
  {
    question: "Who posts the listings?",
    answer:
      "Listings are posted directly by landlords, caretakers, and property managers. Every home includes real room photos and clear costs, so you know what you are getting before you visit.",
  },
  {
    question: "What do the costs mean?",
    answer:
      "Monthly rent is paid each month in KES. The deposit is held at the start of your tenancy, and the garbage fee is the monthly waste-collection charge. Confirm any other charges directly with your landlord or caretaker.",
  },
  {
    question: "How do I know a home is still available?",
    answer:
      "Every listing shows its current status: available, booked, or occupied. Landlords and caretakers update availability, so check the badge before planning a viewing.",
  },
  {
    question: "Can I list my property on PataKeja?",
    answer:
      "Yes. Landlords and caretakers can post vacant homes with photos, rent, deposit, and amenities, then update details and toggle availability as units fill up.",
  },
];
