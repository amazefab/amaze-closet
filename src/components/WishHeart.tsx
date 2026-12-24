"use client";

import { Heart } from "lucide-react";
import { cn } from "@/lib/format";
import { getProduct } from "@/lib/products";
import { useApp } from "@/lib/store";

export default function WishHeart({ slug }: { slug: string }) {
  const { toggleWishlist, isWishlisted } = useApp();
  const p = getProduct(slug);
  if (!p) return null;
  const wished = isWishlisted(p.id);
  return (
    <button
      type="button"
      onClick={() => toggleWishlist(p.id, p.name)}
      aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
      className="absolute right-2.5 top-2.5 flex h-11 w-11 items-center justify-center rounded-full bg-[#100D0D]/70 text-[#F6F0E8] backdrop-blur-sm border border-[#F6F0E8]/15 hover:border-[#C6A36A] hover:text-[#C6A36A] transition-all cursor-pointer"
    >
      <Heart className={cn("h-4 w-4 transition-transform duration-300", wished ? "fill-[#C6A36A] text-[#C6A36A] scale-110" : "stroke-[1.5]")} />
    </button>
  );
}
