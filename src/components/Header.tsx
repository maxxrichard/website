"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/nav";
import { Button, Arrow } from "@/components/ui/button";
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "@/components/ui/navigation-menu";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

export default function Header({ logo, name }: { logo: string | null; name: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const primary = NAV_ITEMS.filter((i) => i.href !== "/" && i.href !== "/contact");

  return (
    <header className="site-header dark !bg-transparent data-[scrolled=true]:!bg-[rgba(10,10,10,.86)]" data-scrolled={scrolled}>
      <div className="wrap">
        <a className="skip-link" href="#content">Skip to content</a>
        <Link href="/" prefetch className="brand" aria-label={`${name}, home`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {logo && <img src={logo} alt="" width={46} height={38} />}
          <span className="brand-name">{name}</span>
        </Link>

        <NavigationMenu className="hidden min-[1100px]:flex" aria-label="Main">
          <NavigationMenuList>
            {primary.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <NavigationMenuItem key={item.href}>
                  <NavigationMenuLink asChild active={active}>
                    <Link href={item.href} prefetch aria-current={active ? "page" : undefined}>{item.label}</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              );
            })}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="nav-actions">
          <Button asChild className="hidden sm:inline-flex">
            <Link href="/contact" prefetch aria-current={isActive(pathname, "/contact") ? "page" : undefined}>Contact <Arrow /></Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="secondary" size="icon" className="min-[1100px]:hidden" aria-label="Menu">
                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="size-5"><path d="M3 6.5h14M3 13.5h14" /></svg>
              </Button>
            </SheetTrigger>
            <SheetContent side="top" className="dark h-dvh gap-0 overflow-y-auto overscroll-contain border-0 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
              <SheetHeader className="flex h-[var(--nav)] flex-none flex-row items-center border-b border-line px-[var(--gut)] py-0">
                <SheetTitle className="font-display text-xl font-medium tracking-[-0.01em]">Menu</SheetTitle>
                <SheetDescription className="sr-only">Site navigation</SheetDescription>
              </SheetHeader>
              <nav className="sheet-links px-[var(--gut)] pb-8" aria-label="Main">
                {NAV_ITEMS.map((item) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <SheetClose asChild key={item.href}>
                      <Link href={item.href} prefetch aria-current={active ? "page" : undefined} className="arrow-row">
                        {item.label}
                        <Arrow className="size-5 text-muted-foreground" />
                      </Link>
                    </SheetClose>
                  );
                })}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
