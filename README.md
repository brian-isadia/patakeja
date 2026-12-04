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

## Local Setup

1. **Clone the repository:**

```bash
git clone git@github.com:brian-isadia/patakeja.git
cd patakeja
```

2. **Install dependencies:**

```bash
bun install
```

3. **Configure environment variables:**
   Copy the example environment file and update your PostgreSQL connection string.

```bash
cp .env.example .env.local
```

Add the following to `.env.local`:

`DATABASE_URL="postgresql://username:password@localhost:5432/patakeja"`

4. **Sync the database schema:**
   Push your Drizzle schema to PostgreSQL:

```bash
bunx drizzle-kit push
```

(Optional) Open Drizzle Studio to inspect your tables in the browser:

```bash
bunx drizzle-kit studio
```

5. **Start the development server:**

```bash
bun run dev
```

Open http://localhost:3000 in your browser to view the app.
