import { useEffect } from "react";

/**
 * Scroll-reveal: adds `.is-visible` to every `.reveal` element as it
 * enters the viewport. Elements already visible on load reveal at once.
 * Falls back to showing everything if IntersectionObserver is unavailable.
 * Re-runs when `dep` changes, because each game page mounts fresh
 * .reveal elements that a mount-once hook would never see.
 */
export function useScrollReveal(dep?: unknown) {
  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal")
    );

    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dep]);
}
