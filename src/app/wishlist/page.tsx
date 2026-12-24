"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/lib/products";
import { useApp } from "@/lib/store";

export default function WishlistPage() {
  const { wishlist } = useApp();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const items = wishlist.map((id) => PRODUCTS.find((p) => p.id === id)).filter((p) => !!p);

  return (
    <div className="min-h-screen bg-[#100D0D] text-[#F6F0E8] pt-28 pb-24">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <header className="pb-10 border-b border-[#C6A36A]/20 mb-12">
          <p className="eyebrow text-[#C6A36A] mb-2">Saved Curation</p>
          <h1 className="font-editorial text-4xl md:text-6xl font-light">
            Your <span className="italic text-[#DEC292]">Wishlist</span> ({items.length})
          </h1>
        </header>

        {!mounted ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[0, 1, 2].map((i) => (
              <div key={i} className="aspect-[3/4] bg-[#1B1717] animate-pulse"></div>
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="border border-[#F6F0E8]/12 bg-[#161212] p-16 text-center space-y-5">
            <Heart className="mx-auto h-10 w-10 text-[#C6A36A]/60 stroke-[1.2]" />
            <p className="font-editorial text-3xl">No saved outfits yet</p>
            <p className="text-sm text-[#BFB5A7] font-light max-w-md mx-auto">
              Tap the heart icon on any bridal lehenga, saree, or sherwani to curate your personal celebration
              moodboard.
            </p>
            <Link
              href="/collections"
              className="inline-block bg-[#C6A36A] px-7 py-3.5 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-[#100D0D]"
            >
              Explore Archive
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {items.map((p, i) => (
              <ProductCard key={p.id} product={p} tone="dark" index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
