"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function RevealOnScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.revealReady = "true";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const reveal = (el: HTMLElement, animate: boolean) => {
      el.classList.remove("reveal-pending");
      if (animate && !reduced) el.classList.add("reveal-animate");
      el.classList.add("is-visible");
    };

    const observer = reduced
      ? null
      : new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (!entry.isIntersecting) continue;
              reveal(entry.target as HTMLElement, true);
              observer?.unobserve(entry.target);
            }
          },
          { threshold: 0.12, rootMargin: "0px 0px -10% 0px" },
        );

    const wire = () => {
      document.querySelectorAll<HTMLElement>(".reveal").forEach((el) => {
        if (el.dataset.revealBound === "true") return;
        el.dataset.revealBound = "true";
        if (reduced) {
          reveal(el, false);
          return;
        }
        const rect = el.getBoundingClientRect();
        const inView = rect.top < window.innerHeight * 0.96 && rect.bottom > 20;
        if (inView) {
          reveal(el, false); // no hide-then-show flash above fold
        } else {
          el.classList.add("reveal-pending");
          observer?.observe(el);
        }
      });
    };

    const flushPending = () => {
      document.querySelectorAll<HTMLElement>(".reveal-pending:not(.is-visible)").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
          reveal(el, true);
          observer?.unobserve(el);
        }
      });
    };

    wire();
    flushPending();
    const onScroll = () => flushPending();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    const mo = new MutationObserver(() => {
      wire();
      flushPending();
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return null;
}
