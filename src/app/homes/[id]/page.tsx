import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { HomeCard } from "@/components/homes/home-card";
import { HomeGallery } from "@/components/homes/home-gallery";
import { HomeDetailSkeleton } from "@/components/homes/skeletons";
import { StatusPill } from "@/components/homes/status-pill";
import { SiteFooter } from "@/components/landing/sections";
import { SiteHeader } from "@/components/landing/site-header";
import { CATALOG_HOME_IDS } from "@/lib/homes/catalog";
import { buildHomesHref } from "@/lib/homes/filters";
import { getHomeById } from "@/lib/homes/repository";
import {
  formatKes,
  formatWhatsAppUrl,
  POSTER_ROLE_LABELS,
  PROPERTY_TYPE_LABELS,
  WATER_AVAILABILITY_LABELS,
} from "@/lib/homes/types";

export function generateStaticParams() {
  return CATALOG_HOME_IDS.map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const result = await getHomeById(id);

  if (!result) {
    return {
      title: "Home Not Found | PataKeja",
      description:
        "This listing is no longer available or could not be found on PataKeja.",
    };
  }

  const { home } = result;
  const typeLabel = PROPERTY_TYPE_LABELS[home.propertyType];

  return {
    title: `${home.title} | PataKeja`,
    description: `${typeLabel} in ${home.estate}, ${home.county} for ${formatKes(home.monthlyRentKes)} / month. ${home.description}`,
  };
}

function ArrowLeftIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 12H5" />
      <path d="m12 19-7-7 7-7" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0 text-clay-deep"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 10c0 5.5-8 11-8 11S4 15.5 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m5 12 4.5 4.5L19 7" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

function MessageIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 6.5h14v9.5H9.5L5 19V6.5Z" />
      <path d="M9 10.5h6" />
      <path d="M9 13.5h3.5" />
    </svg>
  );
}

async function HomeDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const result = await getHomeById(id);

  if (!result) {
    notFound();
  }

  const { home, related } = result;
  const typeLabel = PROPERTY_TYPE_LABELS[home.propertyType];
  const moveInTotal =
    home.monthlyRentKes + home.depositKes + home.garbageFeeKes;
  const whatsappUrl = formatWhatsAppUrl(
    home.owner.phoneNumber,
    home.title,
    home.estate,
  );

  const essentials = [
    {
      label: "Water supply",
      value: WATER_AVAILABILITY_LABELS[home.waterAvailability],
      included: true,
    },
    {
      label: "Electricity",
      value: home.hasPrepaidToken ? "Prepaid KPLC token" : "Postpaid / shared",
      included: home.hasPrepaidToken,
    },
    {
      label: "Wi-Fi / Fiber",
      value: home.hasWifi ? "Available / fiber ready" : "Not installed",
      included: home.hasWifi,
    },
    {
      label: "Parking",
      value: home.hasParking ? "On-site parking" : "No dedicated parking",
      included: home.hasParking,
    },
    {
      label: "Security",
      value: home.isGated ? "Gated compound" : "Open access",
      included: home.isGated,
    },
  ];

  return (
    <div className="space-y-16">
      <div className="space-y-4">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-muted"
        >
          <Link href="/homes" className="transition-colors hover:text-forest">
            Homes
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href={buildHomesHref({ county: home.county })}
            className="transition-colors hover:text-forest"
          >
            {home.county}
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href={buildHomesHref({
              county: home.county,
              estate: home.estate,
            })}
            className="font-medium text-forest transition-colors hover:text-clay-deep"
          >
            {home.estate}
          </Link>
        </nav>

        <Link
          href="/homes"
          className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-clay-deep transition-colors hover:text-forest"
        >
          <ArrowLeftIcon />
          Back to all homes
        </Link>
      </div>

      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="space-y-10 lg:col-span-7">
          <HomeGallery images={home.gallery} title={home.title} />

          <section className="rounded-[2rem] border border-forest/10 bg-cream p-6 md:p-8">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-clay-deep">
              About this home
            </p>
            <p className="mt-4 text-base leading-[1.8] text-forest/85">
              {home.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-forest/10 pt-5 text-sm text-muted">
              <span className="inline-flex items-center gap-2 text-forest">
                <MapPinIcon />
                {home.estate}, {home.county}
              </span>
              {home.landmark ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{home.landmark}</span>
                </>
              ) : null}
            </div>
          </section>

          <section className="rounded-[2rem] border border-forest/10 bg-cream p-6 md:p-8">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-clay-deep">
              Kenyan rental essentials
            </p>
            <h2 className="mt-2 font-display text-2xl tracking-[-0.02em] text-forest">
              What comes with the unit
            </h2>

            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              {essentials.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3 rounded-2xl border border-forest/10 bg-paper/75 p-4"
                >
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                      item.included
                        ? "bg-clay/15 text-clay-deep"
                        : "bg-forest/8 text-muted"
                    }`}
                  >
                    {item.included ? (
                      <CheckIcon />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-current"
                      />
                    )}
                  </span>
                  <div>
                    <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-forest">
                      {item.value}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <StatusPill status={home.status} />
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-clay-deep">
                {typeLabel} · {home.estate}, {home.county}
              </span>
            </div>

            <h1 className="mt-4 font-display text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.06] tracking-[-0.03em] text-forest">
              {home.title}
            </h1>

            {home.landmark ? (
              <p className="mt-3 flex items-center gap-2 text-sm text-muted">
                <MapPinIcon />
                {home.landmark}
              </p>
            ) : null}
          </div>

          {home.status !== "available" ? (
            <div className="rounded-[1.5rem] border border-clay/25 bg-clay/[0.07] p-4 text-sm leading-relaxed text-forest/85">
              <strong className="font-semibold text-clay-deep">
                {home.status === "booked"
                  ? "Currently booked."
                  : "Currently occupied."}
              </strong>{" "}
              You can still reach out to confirm if a similar unit opens up, or
              browse available homes nearby.
            </div>
          ) : null}

          <div className="rounded-[2rem] border border-forest/10 bg-cream p-6 shadow-[0_24px_50px_-36px_rgba(17,39,31,0.38)]">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
                Monthly rent
              </p>
              <p className="font-display text-[2.25rem] leading-none tracking-[-0.03em] text-forest">
                {formatKes(home.monthlyRentKes)}
                <span className="font-sans text-xs font-normal tracking-normal text-muted">
                  {" "}
                  / month
                </span>
              </p>
            </div>

            <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-forest/10 pt-5 text-sm">
              <div>
                <dt className="text-xs text-muted">Security deposit</dt>
                <dd className="mt-1 font-medium text-forest">
                  {formatKes(home.depositKes)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Garbage fee</dt>
                <dd className="mt-1 font-medium text-forest">
                  {home.garbageFeeKes > 0
                    ? `${formatKes(home.garbageFeeKes)} / mo`
                    : "Included"}
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex items-baseline justify-between gap-4 border-t border-forest/10 pt-5">
              <div>
                <p className="text-sm font-medium text-forest">
                  Estimated move-in total
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  First month rent + deposit + garbage
                </p>
              </div>
              <p className="text-lg font-semibold text-forest">
                {formatKes(moveInTotal)}
              </p>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-muted">
              No PataKeja broker fee. Confirm water or service charges directly
              before paying any deposit.
            </p>
          </div>

          <div className="rounded-[2rem] border border-forest/10 bg-forest p-6 text-cream">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-amber">
                  Direct contact
                </p>
                <h2 className="mt-2 font-display text-2xl leading-tight text-cream">
                  {home.owner.fullName}
                </h2>
                <p className="mt-1 text-sm text-cream/70">
                  {POSTER_ROLE_LABELS[home.owner.role]}
                </p>
              </div>

              {home.owner.isVerified ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber/15 px-3 py-1 text-[11px] font-medium text-amber">
                  <CheckIcon />
                  Verified
                </span>
              ) : null}
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <a
                href={`tel:${home.owner.phoneNumber}`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-amber px-5 text-sm font-medium text-forest transition-colors hover:bg-[#f2c987]"
              >
                <PhoneIcon />
                Call {home.owner.phoneNumber}
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-cream/25 px-5 text-sm font-medium text-cream transition-colors hover:border-cream/60 hover:bg-cream/10"
              >
                <MessageIcon />
                WhatsApp inquiry
              </a>
            </div>
          </div>
        </aside>
      </div>

      {related.length > 0 ? (
        <section className="border-t border-forest/10 pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-clay-deep">
                MORE HOMES TO EXPLORE
              </p>
              <h2 className="mt-2 font-display text-3xl tracking-[-0.02em] text-forest">
                Other listings nearby
              </h2>
            </div>

            <Link
              href="/homes"
              className="inline-flex min-h-10 items-center text-sm font-medium text-clay-deep underline-offset-4 hover:underline"
            >
              View full directory
            </Link>
          </div>

          <div className="mt-8 grid gap-x-6 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
            {related.map((item) => (
              <HomeCard key={item.id} home={item} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

export default function HomeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-cream focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-forest focus:shadow-lg"
      >
        Skip to content
      </a>
      <SiteHeader variant="solid" />
      <main
        id="main-content"
        tabIndex={-1}
        className="min-h-screen bg-paper pt-20 outline-none"
      >
        <div
          id="top"
          className="mx-auto max-w-[1400px] px-6 py-10 md:px-10 md:py-14 lg:px-14"
        >
          <Suspense fallback={<HomeDetailSkeleton />}>
            <HomeDetailContent params={params} />
          </Suspense>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
