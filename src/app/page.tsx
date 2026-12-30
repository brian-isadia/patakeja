import { FaqAccordion } from "@/components/landing/faq-accordion";
import { HomeExplorer } from "@/components/landing/home-explorer";
import { Motion } from "@/components/landing/motion";
import { NeighborhoodGrid } from "@/components/landing/neighborhood-grid";
import {
  FinalCtaSection,
  HeroSection,
  LandlordSection,
  ManifestoSection,
  Marquee,
  SiteFooter,
  StepsSection,
} from "@/components/landing/sections";
import { SiteHeader } from "@/components/landing/site-header";
import { SmoothScroll } from "@/components/landing/smooth-scroll";

export default function Home() {
  return (
    <>
      <noscript>
        <style>{`[data-hero-kicker],[data-hero-line],[data-hero-fade],[data-hero-card],[data-hero-cue],[data-reveal]{opacity:1!important;transform:none!important}`}</style>
      </noscript>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-cream focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-forest focus:shadow-lg"
      >
        Skip to content
      </a>
      <SmoothScroll />
      <Motion />
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <HeroSection />
        <Marquee />
        <ManifestoSection />
        <StepsSection />
        <HomeExplorer />
        <NeighborhoodGrid />
        <LandlordSection />
        <FaqAccordion />
        <FinalCtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
