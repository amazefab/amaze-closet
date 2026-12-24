"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye, Heart } from "lucide-react";
import Reveal from "@/components/Reveal";
import { cn, formatINR } from "@/lib/format";
import type { Product } from "@/lib/products";
import { useApp } from "@/lib/store";

type Props = {
  product: Product;
  tone?: "dark" | "light";
  onQuickView?: (p: Product) => void;
  index?: number;
  reveal?: boolean;
};

export default function ProductCard({ product: p, tone = "dark", onQuickView, reveal = true }: Props) {
  const { isWishlisted, toggleWishlist } = useApp();
  const wished = isWishlisted(p.id);
  const stock = p.sizes.reduce((sum, s) => sum + s.stockQty, 0);
  const dark = tone === "dark";

  return (
    <Reveal
      as="article"
      from={reveal ? { opacity: 0.001, transform: "translateY(26px)" } : {}}
      className="group relative flex flex-col"
    >
      <div
        data-cursor="VIEW"
        className={cn(
          "relative aspect-[3/4] w-full overflow-hidden editorial-image-zoom",
          dark ? "bg-[#1B1717]" : "bg-[#E9DFD2]",
        )}
      >
        <Link href={`/products/${p.slug}`} className="relative block h-full w-full">
          <Image
            src={p.images[0]}
            alt={p.name}
            fill
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
            className="object-cover object-top"
          />
        </Link>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#100D0D]/70 via-[#100D0D]/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95"></div>
        <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-2">
          {p.isNewArrival && (
            <span className="bg-[#100D0D]/80 px-2.5 py-1 text-[0.55rem] uppercase tracking-[0.22em] text-[#C6A36A] backdrop-blur-sm border border-[#C6A36A]/30">
              New
            </span>
          )}
          {stock > 0 ? (
            <span className="bg-[#100D0D]/70 px-2.5 py-1 text-[0.55rem] uppercase tracking-[0.2em] text-[#F6F0E8]/90 backdrop-blur-sm">
              Available
            </span>
          ) : (
            <span className="bg-[#431A28]/90 px-2.5 py-1 text-[0.55rem] uppercase tracking-[0.2em] text-[#F6F0E8]">
              Waitlist
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => toggleWishlist(p.id, p.name)}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute right-2.5 top-2.5 flex h-11 w-11 items-center justify-center rounded-full bg-[#100D0D]/70 text-[#F6F0E8] backdrop-blur-sm border border-[#F6F0E8]/15 hover:border-[#C6A36A] hover:text-[#C6A36A] transition-all cursor-pointer"
        >
          <Heart
            className={cn(
              "h-4 w-4 transition-transform duration-300",
              wished ? "fill-[#C6A36A] text-[#C6A36A] scale-110" : "stroke-[1.5]",
            )}
          />
        </button>
        <div className="absolute inset-x-3.5 bottom-3.5 flex items-center gap-2 translate-y-2 opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100">
          <Link
            href={`/products/${p.slug}`}
            className="flex-1 inline-flex items-center justify-center min-h-[44px] bg-[#F6F0E8]/95 text-center text-[0.6rem] font-medium uppercase tracking-[0.22em] text-[#100D0D] hover:bg-[#C6A36A] transition-colors"
          >
            View Details
          </Link>
          {onQuickView && (
            <button
              type="button"
              onClick={() => onQuickView(p)}
              aria-label={`Quick view ${p.name}`}
              className="flex h-11 w-11 items-center justify-center bg-[#100D0D]/85 text-[#F6F0E8] border border-[#C6A36A]/40 hover:bg-[#C6A36A] hover:text-[#100D0D] transition-colors cursor-pointer"
            >
              <Eye className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
      <div className="pt-4 space-y-1.5">
        <div className="flex items-center justify-between gap-2 text-[0.62rem] uppercase tracking-[0.22em]">
          <span className={dark ? "text-[#C6A36A]" : "text-[#431A28]"}>{p.category}</span>
          <span className={dark ? "text-[#BFB5A7]/70" : "text-[#635B55]"}>
            {p.sizes
              .map((s) => s.size)
              .slice(0, 4)
              .join(" · ")}
          </span>
        </div>
        <Link
          href={`/products/${p.slug}`}
          className={cn(
            "block font-editorial text-[1.4rem] leading-tight transition-colors",
            dark ? "text-[#F6F0E8] group-hover:text-[#C6A36A]" : "text-[#100D0D] group-hover:text-[#431A28]",
          )}
        >
          {p.name}
        </Link>
        <div className="flex items-baseline justify-between pt-1">
          <p className={cn("text-sm", dark ? "text-[#F6F0E8]" : "text-[#1C1818]")}>
            <span className="font-medium">{formatINR(p.rentalPrice3Day)}</span>
            <span className={cn("ml-1.5 text-[0.7rem] font-light", dark ? "text-[#BFB5A7]" : "text-[#635B55]")}>
              / 3 days
            </span>
          </p>
          <p className={cn("text-[0.68rem] font-light", dark ? "text-[#BFB5A7]/75" : "text-[#635B55]")}>
            Retail {formatINR(p.retailValue)}
          </p>
        </div>
      </div>
    </Reveal>
  );
}
