"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  CircleCheck,
  CircleAlert,
  Heart,
  Ruler,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { cn, daysFromToday, formatDate, formatINR, rentalPrice, rentalWindow } from "@/lib/format";
import type { Product } from "@/lib/products";
import { useApp } from "@/lib/store";

type Tab = "details" | "care" | "delivery" | "terms";
const TABS: { id: Tab; label: string }[] = [
  { id: "details", label: "Story & Fabric" },
  { id: "care", label: "Care & Hygiene" },
  { id: "delivery", label: "Delivery / Pickup" },
  { id: "terms", label: "Rental Terms" },
];

export default function ProductDetail({ product: p, similar }: { product: Product; similar: Product[] }) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isWishlisted } = useApp();
  const [image, setImage] = useState(0);
  const [size, setSize] = useState(p.sizes[0]?.size ?? "M");
  const [days, setDays] = useState(3);
  const [eventDate, setEventDate] = useState(() => daysFromToday(p.deliveryLeadDays + 7));
  const [tab, setTab] = useState<Tab>("details");

  const price = rentalPrice(p, days);
  const win = rentalWindow(eventDate, days);
  const wished = isWishlisted(p.id);
  const selected = p.sizes.find((s) => s.size === size);
  const units = selected?.stockQty ?? 1;
  const available = units > 0;

  const reserve = () => {
    if (!available) return;
    router.push(
      `/booking?product=${encodeURIComponent(p.slug)}&size=${encodeURIComponent(size)}&date=${encodeURIComponent(eventDate)}&duration=${days}`,
    );
  };

  return (
    <div className="min-h-screen bg-[#100D0D] text-[#F6F0E8] pt-24 pb-24">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="flex items-center gap-3 text-[0.65rem] uppercase tracking-[0.22em] text-[#BFB5A7] py-6">
          <Link href="/collections" className="inline-flex items-center gap-1.5 hover:text-[#C6A36A]">
            <ArrowLeft className="h-3.5 w-3.5" />
            Collection
          </Link>
          <span>/</span>
          <span className="text-[#C6A36A]">{p.category}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[3/4] md:aspect-[4/5] w-full overflow-hidden bg-[#1D1818] border border-[#F6F0E8]/10">
              <Image
                src={p.images[image]}
                alt={`${p.name} — view ${image + 1}`}
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 58vw"
                className="object-cover object-top transition-all duration-700"
              />
              <button
                type="button"
                aria-label="Toggle wishlist"
                onClick={() => toggleWishlist(p.id, p.name)}
                className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#100D0D]/75 border border-[#C6A36A]/35 text-[#F6F0E8] hover:text-[#C6A36A] cursor-pointer"
              >
                <Heart className={cn("h-4 w-4", wished ? "fill-[#C6A36A] text-[#C6A36A]" : "stroke-[1.5]")} />
              </button>
            </div>
            {p.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1 sm:grid sm:grid-cols-4">
                {p.images.map((src, i) => (
                  <button
                    key={`${src}-${i}`}
                    type="button"
                    onClick={() => setImage(i)}
                    className={cn(
                      "relative w-20 sm:w-auto shrink-0 aspect-[3/4] overflow-hidden border transition-all cursor-pointer",
                      image === i
                        ? "border-[#C6A36A] opacity-100"
                        : "border-[#F6F0E8]/10 opacity-60 hover:opacity-100",
                    )}
                  >
                    <Image
                      src={src}
                      alt={`${p.name} thumbnail ${i + 1}`}
                      fill
                      sizes="(max-width: 639px) 80px, 16vw"
                      className="object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div className="space-y-2 border-b border-[#C6A36A]/20 pb-6">
              <div className="flex items-center justify-between gap-2 text-[0.62rem] uppercase tracking-[0.26em] text-[#C6A36A]">
                <span>{p.category}</span>
                <span className="text-[#BFB5A7]">{p.sku}</span>
              </div>
              <h1 className="font-editorial text-4xl md:text-5xl font-light leading-[1.06] text-[#F6F0E8]">{p.name}</h1>
              <p className="text-xs uppercase tracking-[0.2em] text-[#BFB5A7]">By {p.designer}</p>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 pt-4">
                <span className="font-numeral text-[2.4rem] text-[#DEC292]">{formatINR(price)}</span>
                <span className="text-xs uppercase tracking-[0.18em] text-[#BFB5A7]">/ {days}-Day Rental</span>
                <span className="ml-auto text-xs text-[#BFB5A7] line-through">Retail {formatINR(p.retailValue)}</span>
              </div>
              <p className="text-xs text-[#BFB5A7]">
                Refundable Security Deposit:{" "}
                <span className="text-[#F6F0E8] font-medium">{formatINR(p.securityDeposit)}</span> (returned after
                atelier inspection)
              </p>
            </div>

            <div className="space-y-2.5">
              <p className="text-[0.62rem] uppercase tracking-[0.24em] text-[#C6A36A]">Rental Duration</p>
              <div className="grid grid-cols-3 gap-2.5">
                {[3, 5, 7].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDays(d)}
                    className={cn(
                      "border py-3 text-center transition-colors cursor-pointer",
                      days === d
                        ? "border-[#C6A36A] bg-[#C6A36A]/15 text-[#F6F0E8]"
                        : "border-[#F6F0E8]/15 text-[#BFB5A7] hover:border-[#C6A36A]/50",
                    )}
                  >
                    <span className="block text-xs font-medium">{d} Days</span>
                    <span className="block text-[0.65rem] text-[#C6A36A] mt-0.5">{formatINR(rentalPrice(p, d))}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <p className="text-[0.62rem] uppercase tracking-[0.24em] text-[#C6A36A]">Select Size</p>
                <span className="inline-flex items-center gap-1 text-[0.65rem] text-[#BFB5A7]">
                  <Ruler className="h-3 w-3 text-[#C6A36A]" />
                  Safe alteration included
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {p.sizes.map((s) => (
                  <button
                    key={s.size}
                    type="button"
                    onClick={() => setSize(s.size)}
                    className={cn(
                      "min-w-12 border px-4 py-2.5 text-xs uppercase tracking-wider transition-colors cursor-pointer",
                      size === s.size
                        ? "border-[#C6A36A] bg-[#C6A36A] text-[#100D0D] font-medium"
                        : "border-[#F6F0E8]/20 text-[#F6F0E8] hover:border-[#C6A36A]",
                    )}
                  >
                    {s.size}
                  </button>
                ))}
              </div>
              {selected && (
                <div className="flex flex-wrap gap-4 text-[0.7rem] text-[#BFB5A7] pt-1">
                  {selected.chest && <span>Chest/Bust: {selected.chest}</span>}
                  {selected.waist && <span>Waist: {selected.waist}</span>}
                  {selected.hip && <span>Hip: {selected.hip}</span>}
                  {selected.length && <span>Length: {selected.length}</span>}
                </div>
              )}
            </div>

            <div className="space-y-2.5 border border-[#C6A36A]/25 bg-[#181414] p-5">
              <label className="flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.24em] text-[#C6A36A]">
                <CalendarDays className="h-3.5 w-3.5" />
                Select Event Date
              </label>
              <input
                type="date"
                min={daysFromToday(p.deliveryLeadDays)}
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="w-full border border-[#F6F0E8]/20 bg-[#100D0D] px-4 py-3 text-sm text-[#F6F0E8] focus:border-[#C6A36A] focus:outline-none [color-scheme:dark]"
              />
              <div className="flex items-center justify-between text-[0.7rem] text-[#BFB5A7] pt-1">
                <span>Window: {formatDate(win.rentalStartDate)}</span>
                <span>→ {formatDate(win.rentalEndDate)}</span>
              </div>
              {available ? (
                <div className="flex items-start gap-2 pt-2 text-xs text-emerald-300">
                  <CircleCheck className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>
                    Available in Size {size} ({units} unit{units > 1 ? "s" : ""} open for your dates)
                  </span>
                </div>
              ) : (
                <div className="flex items-start gap-2 pt-2 text-xs text-red-300">
                  <CircleAlert className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>Size {size} is fully reserved for these dates.</span>
                </div>
              )}
            </div>

            <div className="space-y-3 pt-1">
              <button
                type="button"
                onClick={reserve}
                disabled={!available}
                className="w-full bg-[#C6A36A] py-4 text-[0.72rem] font-medium uppercase tracking-[0.26em] text-[#100D0D] hover:bg-[#DEC292] transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                {available ? "Reserve This Look" : "Unavailable for Selected Dates"}
              </button>
              <button
                type="button"
                disabled={!available}
                onClick={() =>
                  addToCart({
                    productId: p.id,
                    slug: p.slug,
                    name: p.name,
                    designer: p.designer,
                    image: p.images[0],
                    category: p.category,
                    size,
                    eventDate,
                    durationDays: days,
                    rentalPrice: price,
                    securityDeposit: p.securityDeposit,
                  })
                }
                className="w-full border border-[#F6F0E8]/30 py-3.5 text-[0.68rem] uppercase tracking-[0.24em] text-[#F6F0E8] hover:border-[#C6A36A] hover:text-[#C6A36A] transition-colors disabled:opacity-40 cursor-pointer"
              >
                Add to Rental Bag
              </button>
            </div>

            <div className="pt-4">
              <div className="flex border-b border-[#F6F0E8]/15 gap-5 overflow-x-auto no-scrollbar">
                {TABS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={cn(
                      "pb-3 text-[0.62rem] uppercase tracking-[0.22em] border-b transition-colors whitespace-nowrap cursor-pointer",
                      tab === t.id
                        ? "border-[#C6A36A] text-[#C6A36A]"
                        : "border-transparent text-[#BFB5A7] hover:text-[#F6F0E8]",
                    )}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <div className="py-5 text-sm font-light leading-relaxed text-[#CFC6B8] space-y-3">
                {tab === "details" && (
                  <>
                    <p>{p.description}</p>
                    <p className="text-[#DEC292]/90 italic">{p.craftNotes}</p>
                    <p className="text-xs">
                      <span className="text-[#F6F0E8] font-medium">Fabric:</span> {p.fabric}
                    </p>
                    <div>
                      <p className="text-xs text-[#F6F0E8] font-medium mb-1.5">Included in Garment Vault:</p>
                      <ul className="space-y-1 text-xs">
                        {p.includes.map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <Sparkles className="h-3 w-3 text-[#C6A36A]" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                )}
                {tab === "care" && (
                  <div className="space-y-2.5">
                    <p className="flex items-start gap-2.5">
                      <ShieldCheck className="h-4 w-4 text-[#C6A36A] shrink-0 mt-0.5" />
                      {p.careInstructions}
                    </p>
                    <p className="text-xs text-[#BFB5A7]">
                      Every return undergoes multi-point embroidery inspection, specialist dry cleaning, and
                      odor-neutralizing steam finishing.
                    </p>
                  </div>
                )}
                {tab === "delivery" && (
                  <div className="space-y-2.5">
                    <p className="flex items-start gap-2.5">
                      <Truck className="h-4 w-4 text-[#C6A36A] shrink-0 mt-0.5" />
                      Dispatched to arrive the day prior to your event, or available for private showroom fitting &
                      collection by appointment.
                    </p>
                    <p className="text-xs text-[#BFB5A7]">
                      Minimum lead time: {p.deliveryLeadDays} days ahead of your occasion date.
                    </p>
                  </div>
                )}
                {tab === "terms" && (
                  <div className="space-y-2 text-xs text-[#BFB5A7]">
                    <p>
                      • Refundable security deposit ({formatINR(p.securityDeposit)}) is released within 2–4 business
                      days after return inspection.
                    </p>
                    <p>
                      • Free cancellation or date reschedule up to 10 days before the scheduled rental start date (see
                      full{" "}
                      <Link href="/policies/rental" className="text-[#C6A36A] underline">
                        Rental Policy
                      </Link>
                      ).
                    </p>
                    <p>
                      • Minor normal wear is covered; irreparable damage or missing dupatta/pieces may incur atelier
                      repair deductions.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {similar.length > 0 && (
          <section className="mt-24 pt-16 pb-20 lg:pb-0 border-t border-[#C6A36A]/20">
            <p className="eyebrow text-[#C6A36A] mb-2">Styled Pairings</p>
            <h2 className="font-editorial text-3xl md:text-5xl font-light mb-10">
              Similar <span className="italic text-[#DEC292]">Ensembles</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
              {similar.map((s, i) => (
                <ProductCard key={s.id} product={s} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t border-[#C6A36A]/30 bg-[#100D0D]/95 px-4 pt-3 backdrop-blur-md safe-pb lg:hidden">
        <div className="min-w-0">
          <p className="truncate font-editorial text-lg leading-tight text-[#F6F0E8]">{p.name}</p>
          <p className="text-xs text-[#C6A36A]">
            {formatINR(price)} <span className="text-[#BFB5A7]">/ {days}d</span>
          </p>
        </div>
        <button
          type="button"
          onClick={reserve}
          disabled={!available}
          className="shrink-0 min-h-[44px] bg-[#C6A36A] px-5 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[#100D0D] disabled:opacity-45 cursor-pointer"
        >
          Reserve
        </button>
      </div>
    </div>
  );
}
