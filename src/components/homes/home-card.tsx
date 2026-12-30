import Image from "next/image";
import Link from "next/link";
import {
  buildAmenityTags,
  formatKes,
  type HomeListing,
  PROPERTY_TYPE_LABELS,
} from "@/lib/homes/types";
import { StatusPill } from "./status-pill";

function MapPinIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5 shrink-0"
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

function ArrowUpRightIcon() {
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
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

function CameraIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-3 w-3"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14.5 4h-5L7.5 6.5H4a2 2 0 0 0-2 2V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8.5a2 2 0 0 0-2-2h-3.5L14.5 4Z" />
      <circle cx="12" cy="13" r="3" />
    </svg>
  );
}

export function HomeCard({ home }: { home: HomeListing }) {
  const amenityTags = buildAmenityTags(home).slice(0, 4);
  const typeLabel = PROPERTY_TYPE_LABELS[home.propertyType];
  const isStaticCover = typeof home.cover.src !== "string";

  return (
    <article
      data-home-card
      className="group relative flex h-full flex-col rounded-[1.75rem]"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-forest/10">
        <Image
          src={home.cover.src}
          alt={home.cover.alt}
          fill
          sizes="(min-width: 1280px) 420px, (min-width: 768px) 50vw, 100vw"
          placeholder={isStaticCover ? "blur" : undefined}
          className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] group-focus-within:scale-[1.05]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100"
        />

        <div className="absolute left-3 top-3">
          <StatusPill status={home.status} />
        </div>

        <span className="absolute right-3 top-3 rounded-full bg-forest/75 px-3 py-1 text-[11px] font-medium text-cream backdrop-blur-sm">
          {typeLabel}
        </span>

        {home.gallery.length > 1 ? (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-forest/75 px-2.5 py-1 text-[11px] font-medium text-cream backdrop-blur-sm">
            <CameraIcon />
            {home.gallery.length} photos
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <p className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-clay-deep">
          <MapPinIcon />
          <span>
            {home.estate}, {home.county}
          </span>
        </p>

        {home.landmark ? (
          <p className="mt-1 text-xs text-muted">{home.landmark}</p>
        ) : null}

        <h3 className="mt-2.5 max-w-[94%] text-balance font-display text-[1.55rem] leading-[1.14] tracking-[-0.02em] text-forest">
          {home.title}
        </h3>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {amenityTags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-forest/10 bg-cream/85 px-2.5 py-1 text-[11px] text-forest/80"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-end justify-between gap-4 pt-5">
          <div>
            <p className="text-lg font-semibold tracking-[-0.01em] text-forest">
              {formatKes(home.monthlyRentKes)}
              <span className="text-xs font-normal tracking-normal text-muted">
                {" "}
                / month
              </span>
            </p>
            <p className="mt-0.5 text-xs text-muted">
              Deposit {formatKes(home.depositKes)}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="flex h-11 w-11 shrink-0 -rotate-45 items-center justify-center rounded-full border border-forest/20 text-forest transition-[color,background-color,border-color,rotate] duration-300 group-hover:rotate-0 group-hover:border-clay group-hover:bg-clay group-hover:text-cream group-focus-within:rotate-0 group-focus-within:border-clay group-focus-within:bg-clay group-focus-within:text-cream"
          >
            <ArrowUpRightIcon />
          </span>
        </div>
      </div>

      <Link
        href={`/homes/${home.id}`}
        aria-label={`View ${home.title}`}
        className="absolute inset-0 z-10 rounded-[1.75rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-clay-bright"
      />
    </article>
  );
}
