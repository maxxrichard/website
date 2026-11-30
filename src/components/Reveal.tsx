"use client";
import { useEffect, useRef } from "react";

/**
 * Unveils a picture once, the first time it scrolls into view. The element is only
 * hidden after this script has run and found it below the fold, so it is always
 * visible without script, and anything already on screen at load never animates.
 */
export default function Reveal({ children, className, "aria-hidden": ariaHidden }: { children: React.ReactNode; className?: string; "aria-hidden"?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    el.dataset.reveal = "pending";
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.dataset.reveal = "shown";
      io.disconnect();
    }, { rootMargin: "0px 0px -80px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={className} aria-hidden={ariaHidden}>{children}</div>;
}
