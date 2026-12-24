"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import BagDrawer from "@/components/BagDrawer";
import MenuDrawer from "@/components/MenuDrawer";
import { cn } from "@/lib/format";
import { NAV, searchHref } from "@/lib/nav";
import { useApp } from "@/lib/store";

const ICON_BTN =
  "relative inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[#F6F0E8]/90 hover:text-[#C6A36A] transition-colors cursor-pointer";

function Badge({ n }: { n: number }) {
  if (!n) return null;
  return (
    <span className="font-numeral absolute right-1.5 top-2 flex h-4 min-w-4 items-center justify-center bg-[#C6A36A] px-1 text-[0.55rem] font-semibold text-[#100D0D]">
      {n}
    </span>
  );
}

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { openMenu, closeMenu, openCart, cart, wishlist } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close overlays whenever the route changes.
  useEffect(() => {
    closeMenu();
    setOpen(null);
    setSearchOpen(false);
  }, [pathname, closeMenu]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const solid = !isHome || scrolled;
  const isActive = (href: string) => {
    if (href.includes("?")) return false;
    return pathname === href || pathname.startsWith(href + "/");
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(searchHref(q.trim()));
    setSearchOpen(false);
  };
  const mega = NAV.find((n) => n.label === open && n.columns);

  return (
    <>
      <header
        onMouseLeave={() => setOpen(null)}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-700 ease-out safe-pt",
          solid
            ? "bg-[#100D0D]/95 backdrop-blur-md border-b border-[#C6A36A]/20"
            : "bg-gradient-to-b from-[#100D0D]/85 via-[#100D0D]/45 to-transparent border-b border-transparent",
        )}
      >
        <div
          className={cn(
            "mx-auto grid max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 sm:px-6 md:px-10 lg:px-14 transition-[padding] duration-500",
            scrolled ? "py-1 lg:py-1.5" : "py-1.5 lg:py-3",
          )}
        >
          <div className="flex items-center gap-2 lg:gap-6">
            <button
              type="button"
              onClick={openMenu}
              aria-label="Open menu"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center sm:justify-start gap-2.5 text-[#F6F0E8] hover:text-[#C6A36A] transition-colors cursor-pointer"
            >
              <Menu className="h-5 w-5 stroke-[1.4]" />
              <span className="hidden sm:inline text-[0.62rem] uppercase tracking-[0.26em]">Menu</span>
            </button>
            <form
              onSubmit={submit}
              role="search"
              className="hidden lg:flex items-center gap-2.5 border-b border-[#F6F0E8]/25 focus-within:border-[#C6A36A] transition-colors w-[min(17rem,22vw)]"
            >
              <Search className="h-4 w-4 shrink-0 stroke-[1.5] text-[#F6F0E8]/70" aria-hidden="true" />
              <label htmlFor="nav-search" className="sr-only">
                Search the collection
              </label>
              <input
                id="nav-search"
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search lehengas, sherwanis, gowns"
                className="min-h-[40px] w-full bg-transparent text-[0.8rem] font-light text-[#F6F0E8] placeholder:text-[#F6F0E8]/50 focus:outline-none"
              />
            </form>
          </div>

          <Link className="flex shrink-0 items-center justify-center" aria-label="AmazeCloset Home" href="/">
            <div className="inline-flex flex-col items-start select-none group">
              <Image
                alt="AmazeCloset"
                width={1024}
                height={341}
                priority
                src="/images/logo-light.png"
                className={cn(
                  "object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03] drop-shadow-[0_2px_10px_rgba(16,13,13,0.45)] w-auto",
                  scrolled ? "h-9 sm:h-10 md:h-11" : "h-10 sm:h-11 md:h-[52px]",
                )}
              />
            </div>
          </Link>

          <div className="flex items-center justify-end gap-0.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label={searchOpen ? "Close search" : "Search"}
              aria-expanded={searchOpen}
              className={cn(ICON_BTN, "lg:hidden")}
            >
              {searchOpen ? (
                <X className="h-[18px] w-[18px] stroke-[1.4]" />
              ) : (
                <Search className="h-[18px] w-[18px] stroke-[1.4]" />
              )}
            </button>
            <Link href="/account" aria-label="Account" className={cn(ICON_BTN, "hidden sm:inline-flex")}>
              <User className="h-[18px] w-[18px] stroke-[1.4]" />
            </Link>
            <Link href="/wishlist" aria-label="Wishlist" className={ICON_BTN}>
              <Heart className="h-[18px] w-[18px] stroke-[1.4]" />
              <Badge n={wishlist.length} />
            </Link>
            <button type="button" onClick={openCart} aria-label="Open rental bag" className={ICON_BTN}>
              <ShoppingBag className="h-[18px] w-[18px] stroke-[1.4]" />
              <Badge n={cart.length} />
            </button>
            <Link
              href="/booking"
              className="ml-3 hidden xl:inline-flex min-h-[40px] items-center border border-[#C6A36A]/60 px-4 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-[#DEC292] hover:bg-[#C6A36A] hover:text-[#100D0D] transition-colors"
            >
              Book a Fitting
            </Link>
          </div>
        </div>

        {searchOpen && (
          <form onSubmit={submit} role="search" className="overflow-hidden lg:hidden">
            <div className="mx-3 sm:mx-6 md:mx-10 mb-2 flex items-center gap-2.5 border-b border-[#C6A36A]/60">
              <Search className="h-4 w-4 shrink-0 text-[#C6A36A]" aria-hidden="true" />
              <label htmlFor="nav-search-m" className="sr-only">
                Search the collection
              </label>
              <input
                id="nav-search-m"
                type="search"
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search lehengas, sherwanis, gowns"
                className="min-h-[44px] w-full bg-transparent text-base font-light text-[#F6F0E8] placeholder:text-[#F6F0E8]/50 focus:outline-none"
              />
            </div>
          </form>
        )}

        <nav aria-label="Categories" className="border-t border-[#F6F0E8]/10">
          <ul className="mx-auto hidden max-w-[1440px] items-center justify-center gap-x-[clamp(1.25rem,2.6vw,2.75rem)] px-14 lg:flex">
            {NAV.map((n) => {
              const hasMenu = !!n.columns;
              const expanded = open === n.label && hasMenu;
              const active = isActive(n.href);
              return (
                <li key={n.label} onMouseEnter={() => setOpen(hasMenu ? n.label : null)} className="relative">
                  <Link
                    href={n.href}
                    onFocus={() => setOpen(hasMenu ? n.label : null)}
                    aria-expanded={hasMenu ? expanded : undefined}
                    aria-haspopup={hasMenu ? "true" : undefined}
                    className={cn(
                      "group relative flex min-h-[44px] items-center gap-1 text-[0.72rem] font-medium uppercase tracking-[0.2em] transition-colors",
                      active || expanded ? "text-[#DEC292]" : "text-[#F6F0E8]/90 hover:text-[#DEC292]",
                    )}
                  >
                    {n.label}
                    {hasMenu && (
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          "h-3 w-3 stroke-[1.6] opacity-70 transition-transform duration-300",
                          expanded && "rotate-180",
                        )}
                      />
                    )}
                    <span
                      className={cn(
                        "absolute inset-x-0 bottom-[9px] h-px origin-left bg-[#C6A36A] transition-transform duration-500",
                        active || expanded ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                      )}
                    ></span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="no-scrollbar flex gap-6 overflow-x-auto px-4 sm:px-6 md:px-10 lg:hidden [mask-image:linear-gradient(90deg,transparent,#000_16px,#000_calc(100%-28px),transparent)]">
            {NAV.map((n) => {
              const active = isActive(n.href);
              return (
                <Link
                  key={n.label}
                  href={n.href}
                  data-active={active}
                  className={cn(
                    "relative flex min-h-[42px] shrink-0 items-center text-[0.66rem] font-medium uppercase tracking-[0.18em] transition-colors",
                    active ? "text-[#DEC292]" : "text-[#F6F0E8]/85",
                  )}
                >
                  {n.label}
                  {active && <span className="absolute inset-x-0 bottom-2 h-px bg-[#C6A36A]"></span>}
                </Link>
              );
            })}
          </div>
        </nav>

        {mega && mega.columns && mega.features && (
          <div
            key={mega.label}
            onMouseEnter={() => setOpen(mega.label)}
            onMouseLeave={() => setOpen(null)}
            className="ac-rise-in absolute inset-x-0 top-full hidden lg:block border-t border-[#C6A36A]/40 bg-[#F6F0E8] text-[#100D0D] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]"
          >
            <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-10 px-14 py-10">
              <div className={cn("grid gap-10", mega.columns.length > 1 ? "col-span-5 grid-cols-2" : "col-span-4")}>
                {mega.columns.map((col) => (
                  <div key={col.title}>
                    <p className="eyebrow text-[#431A28]">{col.title}</p>
                    <ul className="mt-5 space-y-1">
                      {col.links.map((l) => (
                        <li key={l.label}>
                          <Link
                            href={l.href}
                            onClick={() => setOpen(null)}
                            className={cn(
                              "group inline-flex min-h-[34px] items-center gap-2 text-[0.95rem] transition-colors hover:text-[#431A28]",
                              l.label.startsWith("View all") || l.label === "All occasions"
                                ? "mt-2 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-[#431A28] underline underline-offset-[6px] decoration-[#C6A36A]"
                                : "font-light text-[#2A2321]",
                            )}
                          >
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className={cn("grid gap-6", mega.columns.length > 1 ? "col-span-7 grid-cols-2" : "col-span-8 grid-cols-2")}>
                {mega.features.map((f, i) => (
                  <Link
                    key={f.title}
                    href={f.href}
                    onClick={() => setOpen(null)}
                    className={cn(
                      "group relative block overflow-hidden bg-[#D9CBBB] editorial-image-zoom",
                      mega.features!.length === 1 ? "col-span-2 aspect-[16/7]" : "aspect-[5/4]",
                      i === 1 && "hidden xl:block",
                    )}
                  >
                    <Image
                      src={f.image}
                      alt=""
                      fill
                      sizes="(min-width: 1280px) 30vw, 40vw"
                      className="object-cover object-[50%_22%]"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-[#100D0D]/80 via-[#100D0D]/10 to-transparent" />
                    <span className="absolute inset-x-5 bottom-5 text-[#F6F0E8]">
                      <span className="font-editorial block text-2xl leading-tight">{f.title}</span>
                      <span className="mt-1 block text-xs font-light text-[#F6F0E8]/80">{f.note}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>
      <MenuDrawer />
      <BagDrawer />
      {!isHome && <div aria-hidden="true" className="h-[43px] lg:h-[45px]"></div>}
    </>
  );
}
