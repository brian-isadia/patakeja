# PataKeja

**PataKeja** is a house-hunting platform built to help Kenyans discover vacant houses—from bedsitters to family homes—without the endless legwork or unverified broker fees. By connecting house hunters directly with landlords and caretakers, PataKeja streamlines the search with transparent pricing, real-time availability, and location-based filtering so you can find your next home faster and with confidence.

## Features

- **Location & Budget Filtering:** Filter vacant units by estate/neighborhood, house type (bedsitter, 1-bedroom, 2-bedroom, etc.), and monthly rent range in KES.
- **Direct Landlord & Caretaker Listings:** Reduce middleman costs by connecting house hunters straight to verified property managers and owners.
- **Real-Time Vacancy Status:** Clear indicators for available, booked, or recently occupied units to prevent wasted viewing trips.
- **Listing Management Dashboard:** Simple portal for landlords and caretakers to post new vacancies, upload photos, and toggle availability.
- **Mobile-First Experience:** Responsive interface built for fast browsing on mobile data.

## Tech Stack

| Layer         | Technology           | Purpose                                                            |
| :------------ | :------------------- | :----------------------------------------------------------------- |
| **Framework** | Next.js (App Router) | Full-stack React framework, routing, and server actions/API routes |
| **Styling**   | Tailwind CSS         | Utility-first responsive UI styling                                |
| **ORM**       | Drizzle ORM          | Type-safe SQL query builder and schema migrations                  |
| **Database**  | PostgreSQL           | Relational data storage for listings, users, and locations         |

## Prerequisites

- Node.js (v20+ recommended)
- PostgreSQL (local instance or hosted provider such as Neon/Supabase)
- `npm`, `pnpm`, or `bun`
