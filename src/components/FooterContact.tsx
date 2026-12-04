"use client";
import { usePathname } from "next/navigation";

/** The contact page already shows these details, so the footer does not repeat them there. */
export default function FooterContact({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/contact") return null;
  return <>{children}</>;
}
