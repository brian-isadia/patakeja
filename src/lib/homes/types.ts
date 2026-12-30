import type { StaticImageData } from "next/image";
import type { HomeFilterState } from "./filters";

export const PROPERTY_TYPES = [
  "single_room",
  "bedsitter",
  "studio",
  "one_bedroom",
  "two_bedroom",
  "three_bedroom",
  "maisonette",
  "bungalow",
] as const;

export type PropertyType = (typeof PROPERTY_TYPES)[number];

export const LISTING_STATUSES = ["available", "booked", "occupied"] as const;

export type ListingStatus = (typeof LISTING_STATUSES)[number];

export const WATER_AVAILABILITIES = [
  "constant_borehole",
  "borehole_and_council",
  "council_scheduled",
  "tank_storage",
] as const;

export type WaterAvailability = (typeof WATER_AVAILABILITIES)[number];

export const ROOM_TYPES = [
  "living_room",
  "bedroom",
  "kitchen",
  "bathroom",
  "exterior",
  "balcony",
  "other",
] as const;

export type RoomType = (typeof ROOM_TYPES)[number];

export const POSTER_ROLES = [
  "tenant",
  "landlord",
  "caretaker",
  "admin",
] as const;

export type PosterRole = (typeof POSTER_ROLES)[number];

export const HOME_SORT_OPTIONS = ["newest", "rent_asc", "rent_desc"] as const;

export type HomeSortOption = (typeof HOME_SORT_OPTIONS)[number];

export type HomeImage = {
  src: string | StaticImageData;
  alt: string;
  roomType: RoomType;
  isPrimary: boolean;
};

export type HomeOwner = {
  fullName: string;
  role: PosterRole;
  isVerified: boolean;
  phoneNumber: string;
};

export type HomeListing = {
  id: string;
  title: string;
  description: string;
  propertyType: PropertyType;
  status: ListingStatus;
  county: string;
  estate: string;
  landmark: string | null;
  monthlyRentKes: number;
  depositKes: number;
  garbageFeeKes: number;
  waterAvailability: WaterAvailability;
  hasPrepaidToken: boolean;
  hasWifi: boolean;
  hasParking: boolean;
  isGated: boolean;
  owner: HomeOwner;
  cover: HomeImage;
  gallery: HomeImage[];
  createdAt: string;
};

export type HomeFacets = {
  counties: string[];
  estatesByCounty: Record<string, string[]>;
  allEstates: string[];
  propertyTypes: PropertyType[];
  rentBounds: { min: number; max: number };
  totalCount: number;
};

export type ActiveFilterChip = {
  key: string;
  label: string;
  patch: Partial<HomeFilterState>;
};

export const PROPERTY_TYPE_LABELS: Record<PropertyType, string> = {
  single_room: "Single room",
  bedsitter: "Bedsitter",
  studio: "Studio",
  one_bedroom: "1-bedroom",
  two_bedroom: "2-bedroom",
  three_bedroom: "3-bedroom",
  maisonette: "Maisonette",
  bungalow: "Bungalow",
};

export const LISTING_STATUS_LABELS: Record<ListingStatus, string> = {
  available: "Available now",
  booked: "Booked",
  occupied: "Occupied",
};

export const WATER_AVAILABILITY_LABELS: Record<WaterAvailability, string> = {
  constant_borehole: "Constant borehole",
  borehole_and_council: "Borehole & council",
  council_scheduled: "Council scheduled",
  tank_storage: "Tank storage",
};

export const ROOM_TYPE_LABELS: Record<RoomType, string> = {
  living_room: "Living room",
  bedroom: "Bedroom",
  kitchen: "Kitchen",
  bathroom: "Bathroom",
  exterior: "Exterior",
  balcony: "Balcony",
  other: "Room",
};

export const POSTER_ROLE_LABELS: Record<PosterRole, string> = {
  landlord: "Landlord",
  caretaker: "Caretaker",
  tenant: "Current tenant",
  admin: "Verified manager",
};

export const SORT_LABELS: Record<HomeSortOption, string> = {
  newest: "Newest first",
  rent_asc: "Rent: Low to High",
  rent_desc: "Rent: High to Low",
};

export function formatKes(value: number): string {
  return `KES ${new Intl.NumberFormat("en-US").format(value)}`;
}

export function buildAmenityTags(
  home: Pick<
    HomeListing,
    | "waterAvailability"
    | "hasWifi"
    | "hasParking"
    | "isGated"
    | "hasPrepaidToken"
  >,
): string[] {
  const tags: string[] = [];

  if (home.hasWifi) tags.push("Wi-Fi");
  if (home.hasParking) tags.push("Parking");
  if (home.isGated) tags.push("Gated compound");
  if (home.hasPrepaidToken) tags.push("Prepaid token");

  tags.push(`${WATER_AVAILABILITY_LABELS[home.waterAvailability]} water`);

  return tags;
}

export function formatWhatsAppUrl(
  phoneNumber: string,
  homeTitle: string,
  estate: string,
): string {
  const cleaned = phoneNumber.replace(/[^\d]/g, "");
  const normalized = cleaned.startsWith("0")
    ? `254${cleaned.slice(1)}`
    : cleaned;
  const message = `Hi, I saw "${homeTitle}" in ${estate} on PataKeja and would like to arrange a viewing.`;

  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}
