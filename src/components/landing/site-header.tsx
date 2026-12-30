"use client";

import { useEffect, useRef, useState } from "react";

import { trapDialogTab } from "@/lib/focus";
import { scrollToId, setScrollLocked } from "@/lib/scroll";
import { BrandLockup } from "./brand";

const NAV_LINKS = [
  { href: "#homes", label: "Homes" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#neighbourhoods", label: "Neighbourhoods" },
  { href: "#landlords", label: "For landlords" },
  { href: "#faq", label: "FAQ" },
] as const;

const MENU_LINKS = [
  { href: "#homes", label: "Homes", index: "01" },
  { href: "#how-it-works", label: "How it works", index: "02" },
  { href: "#neighbourhoods", label: "Neighbourhoods", index: "03" },
  { href: "#landlords", label: "For landlords", index: "04" },
  { href: "#faq", label: "FAQ", index: "05" },
] as const;

function ArrowDownIcon() {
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
      <path d="M12 5v14" />
      <path d="m6 13 6 6 6-6" />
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

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const updateScrolled = () => {
      setScrolled(window.scrollY > 24);
    };

    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });

    return () => window.removeEventListener("scroll", updateScrolled);
  }, []);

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

  const handleMenuNavigate = (href: string) => {
    const dialog = menuDialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setScrollLocked(false);
    setMenuOpen(false);

    const id = href.slice(1);
    requestAnimationFrame(() => scrollToId(id));
  };

  const headerSurface = scrolled
    ? "border-forest/10 bg-paper/90 text-forest backdrop-blur-xl"
    : "border-transparent bg-transparent text-cream";

  const ctaSurface = scrolled
    ? "bg-clay text-cream hover:bg-clay-deep"
    : "bg-amber text-forest hover:bg-[#f2c987]";

  const menuButtonSurface = scrolled
    ? "border-forest/15 text-forest hover:border-forest/30"
    : "border-cream/30 text-cream hover:border-cream/60";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-20 border-b transition-[background-color,border-color,backdrop-filter,color] duration-500 ${headerSurface}`}
    >
      <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between px-6 md:px-10 lg:px-14">
        <a
          href="#top"
          aria-label="PataKeja — back to top"
          className="inline-flex min-h-11 items-center"
        >
          <BrandLockup />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative inline-flex min-h-11 items-center text-sm font-medium after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-clay-bright after:transition-transform after:duration-300 hover:after:scale-x-100 focus-visible:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#homes"
            className={`hidden h-11 items-center gap-2 rounded-full px-5 text-sm font-medium transition-colors duration-300 md:inline-flex ${ctaSurface}`}
          >
            Find a home
            <ArrowDownIcon />
          </a>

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
            <BrandLockup />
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
              onClick={() => handleMenuNavigate("#homes")}
              className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-amber px-6 text-sm font-medium text-forest transition-colors hover:bg-[#f2c987]"
            >
              Find a home
              <ArrowDownIcon />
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
