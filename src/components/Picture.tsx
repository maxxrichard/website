"use client";
import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  width?: number;
  height?: number;
  eager?: boolean;
  /** Makes the frame a link. Decorative duplicates of a text link stay out of the tab order. */
  href?: string;
  /** Shown in the frame when the file cannot be loaded. Without it the frame is removed. */
  fallback?: React.ReactNode;
};

/**
 * A framed picture that copes with a missing file: uploads get deleted and addresses get
 * mistyped, and a broken-image icon in a rounded frame is worse than no picture.
 */
export default function Picture({ src, alt, className, imgClassName, width, height, eager, href, fallback }: Props) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);
  // An error that fired before hydration never reaches onError, so check once on mount.
  useEffect(() => { const img = ref.current; if (img && img.complete && img.naturalWidth === 0) setFailed(true); }, []);

  if (failed) return fallback ? <div className={className}>{fallback}</div> : null;
  // eslint-disable-next-line @next/next/no-img-element
  const img = <img ref={ref} src={src} alt={alt} width={width} height={height} loading={eager ? undefined : "lazy"} decoding="async" className={imgClassName} onError={() => setFailed(true)} />;
  return href
    ? <a className={className} href={href} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">{img}</a>
    : <div className={className}>{img}</div>;
}
