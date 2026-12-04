"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Scroll reveals for every [data-reveal] element. An element is only hidden once this
 * script has found it below the fold, so nothing is ever invisible without script and
 * nothing on screen at load flashes. Elements that arrive together are staggered.
 *
 * One observer lives for the whole visit. React keeps DOM nodes when two pages share
 * the same structure, so a node can carry its reveal state from one page to the next:
 * every route change re-checks all of them, otherwise a node still waiting on the
 * previous page would stay hidden for good.
 */
export default function RevealManager() {
  const pathname = usePathname();
  const rescan = useRef<(fresh: boolean) => void>(() => {});

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const show = (el: HTMLElement, order = 0) => {
      el.style.setProperty("--d", `${Math.min(order, 7) * 70}ms`);
      el.dataset.rs = "shown";
      io.unobserve(el);
      window.setTimeout(() => el.style.removeProperty("--d"), 1400);
    };
    const io = new IntersectionObserver((entries) => {
      let n = 0;
      for (const e of entries) if (e.isIntersecting) show(e.target as HTMLElement, n++);
    }, { rootMargin: "0px 0px -7% 0px", threshold: 0 });

    const scan = (fresh: boolean) => {
      const fold = window.innerHeight * 0.94;
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        const state = el.dataset.rs;
        if (state && !fresh) return;
        const top = el.getBoundingClientRect().top;
        if (top < fold) {
          // on screen (or above it): never hide, and release anything left waiting
          if (state === "pending") show(el); else if (!state) el.dataset.rs = "static";
          return;
        }
        el.dataset.rs = "pending";
        io.unobserve(el);
        io.observe(el);
      });
    };
    rescan.current = scan;
    scan(true);

    let queued = 0;
    const mo = new MutationObserver(() => {
      if (queued) return;
      queued = requestAnimationFrame(() => { queued = 0; scan(false); });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    // back/forward cache and tab restores can skip observer callbacks
    const onShow = () => scan(true);
    window.addEventListener("pageshow", onShow);
    return () => { io.disconnect(); mo.disconnect(); cancelAnimationFrame(queued); window.removeEventListener("pageshow", onShow); rescan.current = () => {}; };
  }, []);

  // New page: after Next has reset the scroll position, re-check every element.
  useEffect(() => {
    const a = requestAnimationFrame(() => rescan.current(true));
    const t = window.setTimeout(() => rescan.current(true), 250);
    return () => { cancelAnimationFrame(a); window.clearTimeout(t); };
  }, [pathname]);

  return null;
}
