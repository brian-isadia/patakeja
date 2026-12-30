"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

export function Motion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      const heroTimeline = gsap.timeline({
        defaults: { ease: "power3.out" },
        delay: 0.08,
      });

      heroTimeline
        .to(
          "[data-hero-bg]",
          { scale: 1, duration: 1.9, ease: "power2.out" },
          0,
        )
        .to("[data-hero-kicker]", { autoAlpha: 1, y: 0, duration: 0.7 }, 0.15)
        .to(
          "[data-hero-line]",
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.05,
            ease: "power4.out",
            stagger: 0.12,
          },
          0.22,
        )
        .to(
          "[data-hero-fade]",
          { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.09 },
          0.7,
        )
        .to("[data-hero-card]", { autoAlpha: 1, y: 0, duration: 0.9 }, 0.95)
        .to("[data-hero-cue]", { autoAlpha: 1, y: 0, duration: 0.6 }, 1.25);

      gsap.to("#scroll-progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          start: 0,
          end: "max",
          scrub: 0.3,
        },
      });

      const revealElements = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      const viewportHeight = window.innerHeight;

      for (const element of revealElements) {
        if (element.getBoundingClientRect().top < viewportHeight * 0.9) {
          gsap.to(element, {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
          });
          continue;
        }

        ScrollTrigger.create({
          trigger: element,
          start: "top 88%",
          once: true,
          onEnter: () => {
            gsap.to(element, {
              autoAlpha: 1,
              y: 0,
              duration: 0.9,
              ease: "power3.out",
            });
          },
        });
      }

      const manifestoWords = gsap.utils.toArray<HTMLElement>(
        "[data-manifesto] .manifesto-word",
      );

      if (manifestoWords.length > 0) {
        gsap.set(manifestoWords, { opacity: 0.18 });
        gsap.to(manifestoWords, {
          opacity: 1,
          ease: "none",
          stagger: 0.06,
          scrollTrigger: {
            trigger: "[data-manifesto]",
            start: "top 78%",
            end: "bottom 55%",
            scrub: 0.5,
          },
        });
      }
    });

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const parallaxFrames = gsap.utils.toArray<HTMLElement>("[data-parallax]");

      for (const frame of parallaxFrames) {
        const layer = frame.querySelector<HTMLElement>("[data-parallax-layer]");
        if (!layer) continue;

        gsap.fromTo(
          layer,
          { yPercent: -3 },
          {
            yPercent: 3,
            ease: "none",
            scrollTrigger: {
              trigger: frame,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      }

      const hero = document.querySelector<HTMLElement>("[data-hero]");
      const heroImage =
        document.querySelector<HTMLElement>("[data-hero-bg] img");

      if (hero && heroImage) {
        gsap.fromTo(
          heroImage,
          { yPercent: -3 },
          {
            yPercent: 3,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      }
    });

    let cancelled = false;
    const refresh = () => {
      if (!cancelled) {
        ScrollTrigger.refresh();
      }
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(refresh).catch(() => {});
    }

    return () => {
      cancelled = true;
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <div
      id="scroll-progress"
      aria-hidden="true"
      style={{ transform: "scaleX(0)" }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-clay-bright"
    />
  );
}
