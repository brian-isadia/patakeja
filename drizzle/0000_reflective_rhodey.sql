CREATE TYPE "public"."listing_status" AS ENUM('available', 'booked', 'occupied');--> statement-breakpoint
CREATE TYPE "public"."property_type" AS ENUM('single_room', 'bedsitter', 'studio', 'one_bedroom', 'two_bedroom', 'three_bedroom', 'maisonette', 'bungalow');--> statement-breakpoint
CREATE TYPE "public"."room_type" AS ENUM('living_room', 'bedroom', 'kitchen', 'bathroom', 'exterior', 'balcony', 'other');--> statement-breakpoint
CREATE TYPE "public"."user_role" AS ENUM('tenant', 'landlord', 'caretaker', 'admin');--> statement-breakpoint
CREATE TYPE "public"."water_availability" AS ENUM('constant_borehole', 'council_scheduled', 'borehole_and_council', 'tank_storage');--> statement-breakpoint
CREATE TABLE "listing_images" (
	"id" serial PRIMARY KEY NOT NULL,
	"listing_id" integer NOT NULL,
	"image_url" text NOT NULL,
	"room_type" "room_type" DEFAULT 'other' NOT NULL,
	"is_primary" boolean DEFAULT false NOT NULL,
	"sort_order" integer NOT NULL,
	CONSTRAINT "chk_max_six_photos" CHECK ("listing_images"."sort_order" >= 0 AND "listing_images"."sort_order" <= 5)
);
--> statement-breakpoint
CREATE TABLE "listings" (
	"id" serial PRIMARY KEY NOT NULL,
	"owner_id" integer NOT NULL,
	"title" text NOT NULL,
	"description" text NOT NULL,
	"property_type" "property_type" NOT NULL,
	"status" "listing_status" DEFAULT 'available' NOT NULL,
	"county" text NOT NULL,
	"estate" text NOT NULL,
	"landmark" text,
	"monthly_rent_kes" integer NOT NULL,
	"deposit_kes" integer NOT NULL,
	"garbage_fee_kes" integer DEFAULT 0 NOT NULL,
	"water_availability" "water_availability" DEFAULT 'council_scheduled' NOT NULL,
	"has_prepaid_token" boolean DEFAULT true NOT NULL,
	"has_wifi" boolean DEFAULT false NOT NULL,
	"has_parking" boolean DEFAULT false NOT NULL,
	"is_gated" boolean DEFAULT true NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" serial PRIMARY KEY NOT NULL,
	"full_name" text NOT NULL,
	"phone_number" text NOT NULL,
	"email" text,
	"role" "user_role" DEFAULT 'tenant' NOT NULL,
	"is_verified" boolean DEFAULT false NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "users_phone_number_unique" UNIQUE("phone_number"),
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
ALTER TABLE "listing_images" ADD CONSTRAINT "listing_images_listing_id_listings_id_fk" FOREIGN KEY ("listing_id") REFERENCES "public"."listings"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "listings" ADD CONSTRAINT "listings_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "idx_listing_images_slot" ON "listing_images" USING btree ("listing_id","sort_order");--> statement-breakpoint
CREATE INDEX "idx_listings_estate" ON "listings" USING btree ("estate");--> statement-breakpoint
CREATE INDEX "idx_listings_rent" ON "listings" USING btree ("monthly_rent_kes");--> statement-breakpoint
CREATE INDEX "idx_listings_status" ON "listings" USING btree ("status");