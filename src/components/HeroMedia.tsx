"use client";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

/**
 * The hero picture. The video starts only when the visitor has not asked for reduced
 * motion or data saving, and it can always be paused. Without script the poster shows.
 */
export default function HeroMedia({ video, poster }: { video: string | null; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    setReady(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) return;
    v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().then(() => setPlaying(true)).catch(() => {});
    else { v.pause(); setPlaying(false); }
  };

  return (
    <>
    <div className="hero-media" aria-hidden="true">
      {video ? (
        <video ref={ref} src={video} poster={poster} muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1} />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={poster} alt="" />
      )}
    </div>
      {video && ready && (
        <Button type="button" variant="secondary" size="icon" onClick={toggle} aria-label={playing ? "Pause video" : "Play video"}
          className="absolute right-[max(var(--gut),env(safe-area-inset-right,0px))] top-[calc(var(--nav)+16px)] z-[2] bg-black/50 backdrop-blur-sm">
          {playing
            ? <svg aria-hidden="true" viewBox="0 0 16 16" fill="currentColor" className="size-4"><rect x="3.5" y="3" width="3" height="10" rx="0.8" /><rect x="9.5" y="3" width="3" height="10" rx="0.8" /></svg>
            : <svg aria-hidden="true" viewBox="0 0 16 16" fill="currentColor" className="size-4"><path d="M4.5 2.8v10.4a.6.6 0 0 0 .92.5l8.2-5.2a.6.6 0 0 0 0-1L5.42 2.3a.6.6 0 0 0-.92.5Z" /></svg>}
        </Button>
      )}
    </>
  );
}
