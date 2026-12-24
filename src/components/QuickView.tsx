"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Heart, ShieldCheck, X } from "lucide-react";
import { cn, daysFromToday, formatINR } from "@/lib/format";
import type { Product } from "@/lib/products";
import { useApp } from "@/lib/store";

export default function QuickView({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const [picked, setPicked] = useState("");
  const { addToCart, toggleWishlist, isWishlisted } = useApp();

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [product, onClose]);

  if (!product) return null;
  const p = product;
  const size = picked || p.sizes[0]?.size || "M";

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-8">
      <div onClick={onClose} className="ac-fade-in absolute inset-0 bg-[#100D0D]/80 backdrop-blur-sm"></div>
      <div className="ac-rise-in relative grid w-full max-w-4xl grid-cols-1 md:grid-cols-2 overflow-hidden bg-[#F6F0E8] text-[#100D0D] border border-[#C6A36A]/40 shadow-2xl max-h-[90vh]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center bg-[#100D0D]/85 text-[#F6F0E8] hover:bg-[#431A28] transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="aspect-[3/4] md:aspect-auto bg-[#242020] overflow-hidden max-h-[420px] md:max-h-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.images[0]} alt={p.name} className="h-full w-full object-cover object-top" />
        </div>
        <div className="flex flex-col justify-between p-7 md:p-10 overflow-y-auto">
          <div className="space-y-4">
            <p className="eyebrow text-[#431A28]">{p.category}</p>
            <h2 className="font-editorial text-3xl md:text-4xl leading-tight text-[#100D0D]">{p.name}</h2>
            <p className="text-xs uppercase tracking-[0.2em] text-[#635B55]">{p.designer}</p>
            <div className="flex items-baseline gap-3 border-y border-[#100D0D]/12 py-4">
              <span className="font-editorial text-3xl text-[#100D0D]">{formatINR(p.rentalPrice3Day)}</span>
              <span className="text-xs text-[#635B55]">/ 3-Day Rental</span>
              <span className="ml-auto text-xs text-[#431A28]">Deposit: {formatINR(p.securityDeposit)}</span>
            </div>
            <p className="text-sm leading-relaxed text-[#423C38] font-light">{p.description}</p>
            <div className="space-y-2.5 pt-2">
              <p className="text-[0.65rem] uppercase tracking-[0.22em] text-[#635B55]">Select Size</p>
              <div className="flex flex-wrap gap-2">
                {p.sizes.map((s) => (
                  <button
                    key={s.size}
                    type="button"
                    onClick={() => setPicked(s.size)}
                    className={cn(
                      "min-w-12 border px-3.5 py-2 text-xs tracking-wider transition-colors cursor-pointer",
                      size === s.size
                        ? "border-[#100D0D] bg-[#100D0D] text-[#F6F0E8]"
                        : "border-[#100D0D]/20 text-[#100D0D] hover:border-[#431A28]",
                    )}
                  >
                    {s.size}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-7 space-y-3">
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => {
                  addToCart({
                    productId: p.id,
                    slug: p.slug,
                    name: p.name,
                    designer: p.designer,
                    image: p.images[0],
                    category: p.category,
                    size,
                    eventDate: daysFromToday(p.deliveryLeadDays + 7),
                    durationDays: 3,
                    rentalPrice: p.rentalPrice3Day,
                    securityDeposit: p.securityDeposit,
                  });
                  onClose();
                }}
                className="flex-1 bg-[#100D0D] py-3.5 text-[0.68rem] uppercase tracking-[0.24em] text-[#F6F0E8] hover:bg-[#431A28] transition-colors cursor-pointer"
              >
                Add to Rental Bag
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(p.id, p.name)}
                aria-label="Toggle wishlist"
                className="flex h-[46px] w-[46px] items-center justify-center border border-[#100D0D]/25 text-[#100D0D] hover:border-[#431A28] cursor-pointer"
              >
                <Heart className={`h-4 w-4 ${isWishlisted(p.id) ? "fill-[#431A28] text-[#431A28]" : ""}`} />
              </button>
            </div>
            <Link
              href={`/products/${p.slug}`}
              onClick={onClose}
              className="flex items-center justify-center gap-2 border border-[#100D0D]/25 py-3 text-[0.66rem] uppercase tracking-[0.22em] text-[#100D0D] hover:bg-[#C6A36A] hover:border-[#C6A36A] transition-colors"
            >
              Check Event Date &amp; Full Details
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <p className="flex items-center justify-center gap-2 text-[0.68rem] text-[#635B55] pt-1">
              <ShieldCheck className="h-3.5 w-3.5 text-[#431A28]" />
              Professional cleaning &amp; safe alterations included
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
