import Link from "next/link";
import { SiteFooter } from "@/components/landing/sections";
import { SiteHeader } from "@/components/landing/site-header";

export default function HomeNotFound() {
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
        className="flex min-h-[75svh] items-center bg-paper pt-20 outline-none"
      >
        <div
          id="top"
          className="mx-auto max-w-2xl px-6 py-24 text-center md:px-10"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-clay-deep">
            LISTING NOT FOUND
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.25rem,5vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.03em] text-forest">
            We couldn’t find that home.
          </h1>
          <p className="mx-auto mt-5 max-w-md text-base leading-[1.75] text-muted">
            It may have been taken down or the link might be mistyped. Browse
            our current vacant homes across Nairobi and Kiambu instead.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/homes"
              className="inline-flex h-12 items-center justify-center rounded-full bg-clay px-7 text-sm font-medium text-cream transition-colors hover:bg-clay-deep"
            >
              Browse all homes
            </Link>
            <Link
              href="/"
              className="inline-flex h-12 items-center justify-center rounded-full border border-forest/20 px-7 text-sm font-medium text-forest transition-colors hover:border-forest/40"
            >
              Return home
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
