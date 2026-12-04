"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Scroll reveals for every [data-reveal] element. An element is only hidden once this
 * script has found it below the fold, so nothing is ever invisible without script and
 * nothing on screen at load flashes. Elements that arrive together are staggered.
 */
export default function RevealManager() {
  const pathname = usePathname();
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) => {
      let n = 0;
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        el.style.setProperty("--d", `${Math.min(n++, 7) * 70}ms`);
        el.dataset.rs = "shown";
        io.unobserve(el);
        window.setTimeout(() => el.style.removeProperty("--d"), 1400);
      }
    }, { rootMargin: "0px 0px -7% 0px", threshold: 0.05 });
    const scan = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-rs])").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.94) { el.dataset.rs = "static"; return; }
        el.dataset.rs = "pending";
        io.observe(el);
      });
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [pathname]);
  return null;
}
