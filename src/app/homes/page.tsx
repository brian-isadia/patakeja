import type { Metadata } from "next";
import { Suspense } from "react";
import { HomesDirectory } from "@/components/homes/homes-directory";
import { HomesDirectorySkeleton } from "@/components/homes/skeletons";
import { SiteFooter } from "@/components/landing/sections";
import { SiteHeader } from "@/components/landing/site-header";
import { parseHomeFilters } from "@/lib/homes/filters";
import { getFilteredHomes } from "@/lib/homes/repository";

export const metadata: Metadata = {
  title: "Homes for Rent in Kenya | PataKeja",
  description:
    "Filter vacant bedsitters, studios, 1-bedrooms, and family homes across Nairobi and Kiambu by rent, water reliability, and essentials.",
};

async function HomesResults({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolvedSearchParams = await searchParams;
  const filters = parseHomeFilters(resolvedSearchParams);
  const result = await getFilteredHomes(filters);

  return (
    <HomesDirectory
      homes={result.homes}
      facets={result.facets}
      filters={filters}
      totalCount={result.totalCount}
    />
  );
}

export default function HomesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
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
        <section
          id="top"
          className="border-b border-forest/10 bg-paper-deep/65 py-12 md:py-16"
        >
          <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10 lg:px-14">
            <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-clay-deep">
              <span
                aria-hidden="true"
                className="h-px w-7 bg-current opacity-50"
              />
              PATAKEJA DIRECTORY
            </p>
            <div className="mt-4 grid gap-6 lg:grid-cols-12 lg:items-end">
              <h1 className="font-display text-[clamp(2.4rem,5.2vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.03em] text-forest lg:col-span-7">
                Vacant homes, <em className="text-clay">honest rents.</em>
              </h1>
              <p className="max-w-lg text-base leading-[1.75] text-muted lg:col-span-5">
                Browse bedsitters, studios, apartments, and family homes across
                Kenya. Filter by monthly KES budget, water reliability, and
                everyday essentials — with zero broker fees.
              </p>
            </div>
          </div>
        </section>

        <section className="py-10 md:py-14">
          <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10 lg:px-14">
            <Suspense fallback={<HomesDirectorySkeleton />}>
              <HomesResults searchParams={searchParams} />
            </Suspense>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
