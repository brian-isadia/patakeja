"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { type MouseEvent, useEffect, useRef, useState } from "react";

import { trapDialogTab } from "@/lib/focus";
import { scrollToId, setScrollLocked } from "@/lib/scroll";
import { BrandLockup } from "./brand";

const NAV_LINKS = [
  { href: "/homes", label: "Homes" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#neighbourhoods", label: "Neighbourhoods" },
  { href: "/#landlords", label: "For landlords" },
  { href: "/#faq", label: "FAQ" },
] as const;

const MENU_LINKS = [
  { href: "/homes", label: "Homes", index: "01" },
  { href: "/#how-it-works", label: "How it works", index: "02" },
  { href: "/#neighbourhoods", label: "Neighbourhoods", index: "03" },
  { href: "/#landlords", label: "For landlords", index: "04" },
  { href: "/#faq", label: "FAQ", index: "05" },
] as const;

function ArrowRightIcon() {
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
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    >
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    >
      <path d="M4 8h16" />
      <path d="M4 16h16" />
    </svg>
  );
}

export function SiteHeader({
  variant = "overlay",
}: {
  variant?: "overlay" | "solid";
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuDialogRef = useRef<HTMLDialogElement>(null);

  const isHomePage = pathname === "/";
  const isHomesActive = pathname.startsWith("/homes");

  useEffect(() => {
    if (variant === "solid") {
      setScrolled(true);
      return;
    }

    const updateScrolled = () => {
      setScrolled(window.scrollY > 24);
    };

    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });

    return () => window.removeEventListener("scroll", updateScrolled);
  }, [variant]);

  useEffect(() => {
    return () => {
      const dialog = menuDialogRef.current;
      if (dialog?.open) {
        dialog.close();
      }
      setScrollLocked(false);
    };
  }, []);

  const openMenu = () => {
    const dialog = menuDialogRef.current;
    if (!dialog || dialog.open) return;

    setScrollLocked(true);
    setMenuOpen(true);
    dialog.showModal();
  };

  const closeMenu = () => {
    setScrollLocked(false);
    setMenuOpen(false);
    menuDialogRef.current?.close();
  };

  const handleMenuClose = () => {
    if (menuDialogRef.current?.open) return;

    setMenuOpen(false);
    setScrollLocked(false);
  };

  const handleMenuCancel = () => {
    setScrollLocked(false);
    setMenuOpen(false);
  };

  const handleAnchorClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (!isHomePage) return;
    if (href === "/") {
      event.preventDefault();
      scrollToId("top");
      return;
    }
    if (href.startsWith("/#")) {
      const id = href.slice(2);
      if (document.getElementById(id)) {
        event.preventDefault();
        scrollToId(id);
        history.replaceState(null, "", `#${id}`);
      }
    }
  };

  const handleMenuNavigate = (href: string) => {
    const dialog = menuDialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setScrollLocked(false);
    setMenuOpen(false);

    if (isHomePage && href.startsWith("/#")) {
      const id = href.slice(2);
      requestAnimationFrame(() => scrollToId(id));
      return;
    }

    router.push(href);
  };

  const isSolidSurface = variant === "solid" || scrolled;

  const headerSurface = isSolidSurface
    ? "border-forest/10 bg-paper/92 text-forest backdrop-blur-xl"
    : "border-transparent bg-transparent text-cream";

  const ctaSurface = isSolidSurface
    ? "bg-clay text-cream hover:bg-clay-deep"
    : "bg-amber text-forest hover:bg-[#f2c987]";

  const menuButtonSurface = isSolidSurface
    ? "border-forest/15 text-forest hover:border-forest/30"
    : "border-cream/30 text-cream hover:border-cream/60";

  const primaryCta = isHomesActive
    ? { href: "/#landlords", label: "List a home" }
    : { href: "/homes", label: "Find a home" };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-20 border-b transition-[background-color,border-color,backdrop-filter,color] duration-500 ${headerSurface}`}
    >
      <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between px-6 md:px-10 lg:px-14">
        <Link
          href="/"
          onClick={(event) => handleAnchorClick(event, "/")}
          aria-label={isHomePage ? "PataKeja — back to top" : "PataKeja — home"}
          className="inline-flex min-h-11 items-center"
        >
          <BrandLockup />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = link.href === "/homes" && isHomesActive;

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                onClick={(event) => handleAnchorClick(event, link.href)}
                className={`relative inline-flex min-h-11 items-center text-sm font-medium after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-clay-bright after:transition-transform after:duration-300 hover:after:scale-x-100 focus-visible:after:scale-x-100 ${
                  isActive ? "after:scale-x-100" : "after:scale-x-0"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={primaryCta.href}
            className={`hidden h-11 items-center gap-2 rounded-full px-5 text-sm font-medium transition-colors duration-300 md:inline-flex ${ctaSurface}`}
          >
            {primaryCta.label}
            <ArrowRightIcon />
          </Link>

          <button
            type="button"
            onClick={openMenu}
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className={`inline-flex h-11 items-center gap-2 rounded-full border px-4 text-xs font-medium uppercase tracking-[0.16em] transition-colors duration-300 lg:hidden ${menuButtonSurface}`}
          >
            Menu
            <MenuIcon />
          </button>
        </div>
      </div>

      <dialog
        id="mobile-menu"
        ref={menuDialogRef}
        aria-label="Site navigation"
        onClose={handleMenuClose}
        onCancel={handleMenuCancel}
        onKeyDown={trapDialogTab}
        className="menu-dialog fixed inset-0 m-0 h-[100svh] max-h-none w-screen max-w-none overflow-y-auto bg-forest p-0 text-cream backdrop:bg-forest/70 lg:hidden"
      >
        <div className="grain relative flex min-h-full flex-col px-6 pb-10 pt-6 md:px-10">
          <div className="flex h-14 items-center justify-between">
            <Link
              href="/"
              onClick={(event) => {
                event.preventDefault();
                handleMenuNavigate("/");
              }}
              className="inline-flex min-h-11 items-center"
            >
              <BrandLockup />
            </Link>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-cream/50"
            >
              <CloseIcon />
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-10 flex flex-col">
            {MENU_LINKS.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => handleMenuNavigate(link.href)}
                className="flex min-h-11 w-full items-baseline gap-4 border-b border-cream/10 py-5 text-left"
              >
                <span className="text-[11px] font-medium tracking-[0.2em] text-amber">
                  {link.index}
                </span>
                <span className="font-display text-[2.25rem] leading-none tracking-[-0.03em] text-cream">
                  {link.label}
                </span>
              </button>
            ))}
          </nav>

          <div className="mt-auto pt-10">
            <button
              type="button"
              onClick={() => handleMenuNavigate(primaryCta.href)}
              className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-amber px-6 text-sm font-medium text-forest transition-colors hover:bg-[#f2c987]"
            >
              {primaryCta.label}
              <ArrowRightIcon />
            </button>
            <p className="mt-4 text-center text-sm text-cream/65">
              Real photos. Honest rents. No broker fees.
            </p>
          </div>
        </div>
      </dialog>
    </header>
  );
}
