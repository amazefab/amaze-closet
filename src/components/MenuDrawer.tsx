"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { X } from "lucide-react";
import { useApp } from "@/lib/store";

const MAIN = [
  { label: "Collections", href: "/collections" },
  { label: "Women", href: "/collections/women" },
  { label: "Men", href: "/collections/men" },
  { label: "Occasions", href: "/collections/occasions" },
  { label: "B2B Partners", href: "/b2b" },
];

const SERVICES = [
  { label: "Bridal Couture", href: "/collections/bridal" },
  { label: "The Groom Edit", href: "/collections/groom" },
  { label: "My Bookings", href: "/bookings" },
  { label: "About the Atelier", href: "/about" },
  { label: "Concierge & Contact", href: "/contact" },
  { label: "Rental FAQ", href: "/faq" },
  { label: "Admin Panel", href: "/admin" },
];

export default function MenuDrawer() {
  const { isMenuOpen, closeMenu } = useApp();

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeMenu();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isMenuOpen, closeMenu]);

  if (!isMenuOpen) return null;

  return (
    <div className="ac-fade-in fixed inset-0 z-[90] flex bg-[#100D0D] text-[#F6F0E8]">
      <div className="relative flex h-full w-full flex-col lg:flex-row overflow-y-auto">
        <div className="flex flex-1 flex-col justify-between px-8 py-8 md:px-14 lg:px-20 border-r border-[#C6A36A]/15">
          <div className="flex items-center justify-between">
            <div className="inline-flex flex-col items-start select-none group">
              <Image
                alt="AmazeCloset"
                width={1024}
                height={341}
                src="/images/logo-light.png"
                className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03] drop-shadow-[0_2px_10px_rgba(16,13,13,0.45)] h-12 sm:h-14 md:h-[60px] w-auto"
              />
              <span className="mt-1.5 pl-0.5 text-[0.55rem] font-medium uppercase tracking-[0.34em] opacity-90 whitespace-nowrap text-[#C6A36A]">
                Couture Rental Atelier
              </span>
            </div>
            <button
              type="button"
              aria-label="Close menu"
              onClick={closeMenu}
              className="flex items-center gap-2 border border-[#C6A36A]/35 px-4 py-2 text-[0.65rem] uppercase tracking-[0.24em] text-[#F6F0E8] hover:border-[#C6A36A] hover:text-[#C6A36A] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              Close
            </button>
          </div>

          <div className="my-12 grid gap-10 md:grid-cols-2 md:items-end">
            <div className="space-y-4">
              <p className="eyebrow text-[#C6A36A]">Curated Wardrobe</p>
              <ul className="space-y-3">
                {MAIN.map((l, i) => (
                  <li key={l.href} className="ac-rise-in" style={{ animationDelay: `${0.08 + i * 0.06}s` }}>
                    <Link
                      href={l.href}
                      onClick={closeMenu}
                      className="font-editorial text-4xl md:text-5xl font-light tracking-tight text-[#F6F0E8] hover:text-[#C6A36A] hover:italic transition-all"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4 border-t border-[#F6F0E8]/10 pt-8 md:border-t-0 md:pt-0">
              <p className="eyebrow text-[#BFB5A7]">Atelier &amp; Services</p>
              <ul className="space-y-2.5">
                {SERVICES.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onClick={closeMenu}
                      className="text-sm font-light tracking-wide text-[#F6F0E8]/80 hover:text-[#C6A36A] transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#C6A36A]/20 pt-6 text-[0.7rem] text-[#BFB5A7]">
            <span>B2C Private Rentals &amp; B2B Event Partnerships</span>
            <div className="flex gap-5 uppercase tracking-[0.2em]">
              <Link href="/policies/rental" onClick={closeMenu} className="hover:text-[#C6A36A]">
                Rental Policy
              </Link>
              <Link href="/booking" onClick={closeMenu} className="text-[#C6A36A] hover:underline">
                Book a Look
              </Link>
            </div>
          </div>
        </div>

        <div className="relative hidden w-[36%] xl:w-[40%] lg:block overflow-hidden bg-[#1A1315]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="AmazeCloset Couture Bridal Lehenga"
            className="h-full w-full object-cover object-top opacity-80"
            src="/images/bridal-burgundy-lehenga.jpg"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#100D0D] via-transparent to-[#100D0D]/40"></div>
          <div className="absolute bottom-12 left-10 right-10">
            <p className="eyebrow text-[#C6A36A]">Campaign Archive</p>
            <p className="font-editorial mt-2 text-2xl italic text-[#F6F0E8]">
              “Some moments are too beautiful to wear just once.”
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
