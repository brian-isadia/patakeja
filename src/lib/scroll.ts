import type Lenis from "lenis";

let lenisInstance: Lenis | null = null;
let isScrollLocked = false;
let previousHtmlOverflow = "";

export function registerLenis(instance: Lenis | null): void {
  lenisInstance = instance;
}

export function getLenis(): Lenis | null {
  return lenisInstance;
}

export function scrollToId(id: string, offset = -88): void {
  if (typeof window === "undefined") return;

  const target = document.getElementById(id);
  if (!target) return;

  const resolvedOffset = id === "top" || id === "main-content" ? 0 : offset;

  if (lenisInstance) {
    lenisInstance.scrollTo(target, {
      offset: resolvedOffset,
      duration: 1.25,
      easing: (t) => 1 - (1 - t) ** 4,
    });
    return;
  }

  target.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
    block: "start",
  });
}

export function setScrollLocked(locked: boolean): void {
  if (typeof document === "undefined") return;
  if (locked === isScrollLocked) return;

  isScrollLocked = locked;

  if (locked) {
    previousHtmlOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    lenisInstance?.stop();
    return;
  }

  document.documentElement.style.overflow = previousHtmlOverflow;
  previousHtmlOverflow = "";
  lenisInstance?.start();
}
