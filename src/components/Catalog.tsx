"use client";

import { useMemo, useState } from "react";
import { CalendarDays, Search, SlidersHorizontal, X } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import QuickView from "@/components/QuickView";
import {
  ALL_CATEGORIES,
  MAX_PRICE,
  MEN_CATEGORIES,
  MIN_PRICE,
  OCCASIONS,
  SIZES,
  WOMEN_CATEGORIES,
  filterProducts,
  type SortKey,
} from "@/lib/catalog";
import { cn, daysFromToday } from "@/lib/format";
import { PRODUCTS, type Product } from "@/lib/products";

type Props = {
  title: string;
  eyebrow: string;
  description: string;
  presetGender?: string;
  presetCollection?: string;
  presetOccasion?: string;
  presetCategory?: string;
  presetQuery?: string;
  presetSort?: SortKey;
  hideGenderFilter?: boolean;
};

export default function Catalog({
  title,
  eyebrow,
  description,
  presetGender = "ALL",
  presetCollection = "ALL",
  presetOccasion = "ALL",
  presetCategory = "ALL",
  presetQuery = "",
  presetSort = "featured",
  hideGenderFilter = false,
}: Props) {
  const [quick, setQuick] = useState<Product | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [gender, setGender] = useState(presetGender);
  const [category, setCategory] = useState(presetCategory);
  const [occasion, setOccasion] = useState(presetOccasion);
  const [size, setSize] = useState("ALL");
  const [color, setColor] = useState("ALL");
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [eventDate, setEventDate] = useState("");
  const [query, setQuery] = useState(presetQuery);
  const [sort, setSort] = useState<SortKey>(presetSort);

  const colors = useMemo(() => Array.from(new Set(PRODUCTS.map((p) => p.color))), []);
  const categories = gender === "WOMEN" ? WOMEN_CATEGORIES : gender === "MEN" ? MEN_CATEGORIES : ALL_CATEGORIES;

  const products = useMemo(
    () => filterProducts({ gender, category, occasion, collection: presetCollection, size, color, maxPrice, query, sort }),
    [gender, category, occasion, presetCollection, size, color, maxPrice, query, sort],
  );

  const reset = () => {
    setGender(presetGender);
    setCategory("ALL");
    setOccasion(presetOccasion);
    setSize("ALL");
    setColor("ALL");
    setMaxPrice(MAX_PRICE);
    setEventDate("");
    setQuery("");
    setSort("featured");
  };

  const active =
    +(category !== "ALL") + +(occasion !== "ALL") + +(size !== "ALL") + +(color !== "ALL") + +(maxPrice < MAX_PRICE) + +!!eventDate;

  const filters = (
    <div className="space-y-8 text-xs">
      <div className="space-y-2.5 border-b border-[#F6F0E8]/10 pb-6">
        <label className="flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.24em] text-[#C6A36A]">
          <CalendarDays className="h-3.5 w-3.5" />
          Check Event Date Availability
        </label>
        <input
          type="date"
          min={daysFromToday(3)}
          value={eventDate}
          onChange={(e) => setEventDate(e.target.value)}
          className="w-full border border-[#F6F0E8]/20 bg-[#1B1717] px-3 py-2.5 text-xs text-[#F6F0E8] focus:border-[#C6A36A] focus:outline-none [color-scheme:dark]"
        />
        {eventDate && (
          <button
            type="button"
            onClick={() => setEventDate("")}
            className="text-[0.62rem] uppercase tracking-[0.2em] text-[#BFB5A7] hover:text-[#C6A36A] cursor-pointer"
          >
            Clear Date
          </button>
        )}
      </div>

      {!hideGenderFilter && (
        <div className="space-y-3 border-b border-[#F6F0E8]/10 pb-6">
          <p className="text-[0.62rem] uppercase tracking-[0.24em] text-[#C6A36A]">Department</p>
          <div className="flex flex-wrap gap-2">
            {["ALL", "WOMEN", "MEN"].map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => {
                  setGender(g);
                  setCategory("ALL");
                }}
                className={cn(
                  "border px-3.5 py-2 text-[0.62rem] uppercase tracking-[0.18em] transition-colors cursor-pointer",
                  gender === g
                    ? "border-[#C6A36A] bg-[#C6A36A] text-[#100D0D] font-medium"
                    : "border-[#F6F0E8]/15 text-[#BFB5A7] hover:border-[#C6A36A]",
                )}
              >
                {g === "ALL" ? "All" : g}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-3 border-b border-[#F6F0E8]/10 pb-6">
        <p className="text-[0.62rem] uppercase tracking-[0.24em] text-[#C6A36A]">Category</p>
        <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
          <button
            type="button"
            onClick={() => setCategory("ALL")}
            className={cn(
              "block w-full text-left py-1 transition-colors cursor-pointer",
              category === "ALL" ? "text-[#C6A36A]" : "text-[#BFB5A7] hover:text-[#F6F0E8]",
            )}
          >
            All Categories
          </button>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={cn(
                "block w-full text-left py-1 transition-colors cursor-pointer",
                category === c ? "text-[#C6A36A]" : "text-[#BFB5A7] hover:text-[#F6F0E8]",
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3 border-b border-[#F6F0E8]/10 pb-6">
        <p className="text-[0.62rem] uppercase tracking-[0.24em] text-[#C6A36A]">Occasion</p>
        <select
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
          className="w-full border border-[#F6F0E8]/20 bg-[#1B1717] px-3 py-2.5 text-xs text-[#F6F0E8] focus:border-[#C6A36A] focus:outline-none"
        >
          <option value="ALL">All Occasions</option>
          {OCCASIONS.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-3 border-b border-[#F6F0E8]/10 pb-6">
        <p className="text-[0.62rem] uppercase tracking-[0.24em] text-[#C6A36A]">Size</p>
        <div className="flex flex-wrap gap-2">
          {["ALL", ...SIZES].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSize(s)}
              className={cn(
                "border px-3 py-1.5 text-[0.62rem] uppercase cursor-pointer",
                size === s
                  ? "border-[#C6A36A] bg-[#C6A36A] text-[#100D0D]"
                  : "border-[#F6F0E8]/15 text-[#BFB5A7] hover:border-[#C6A36A]",
              )}
            >
              {s === "ALL" ? "All" : s}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3 border-b border-[#F6F0E8]/10 pb-6">
        <p className="text-[0.62rem] uppercase tracking-[0.24em] text-[#C6A36A]">Palette</p>
        <select
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className="w-full border border-[#F6F0E8]/20 bg-[#1B1717] px-3 py-2.5 text-xs text-[#F6F0E8] focus:border-[#C6A36A] focus:outline-none"
        >
          <option value="ALL">All Colours</option>
          {colors.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-[0.62rem] uppercase tracking-[0.24em] text-[#C6A36A]">Max 3-Day Rental</p>
          <span className="text-[#F6F0E8]">₹{maxPrice.toLocaleString("en-IN")}</span>
        </div>
        <input
          type="range"
          min={MIN_PRICE}
          max={MAX_PRICE}
          step={1000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#C6A36A]"
        />
      </div>

      {active > 0 && (
        <button
          type="button"
          onClick={reset}
          className="w-full border border-[#C6A36A]/45 py-2.5 text-[0.62rem] uppercase tracking-[0.24em] text-[#C6A36A] hover:bg-[#C6A36A] hover:text-[#100D0D] transition-colors cursor-pointer"
        >
          Reset All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#100D0D] text-[#F6F0E8] pt-28 pb-24">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <header className="pb-12 border-b border-[#C6A36A]/20 mb-10">
          <p className="eyebrow text-[#C6A36A] mb-3">{eyebrow}</p>
          <h1 className="font-editorial text-[clamp(2.6rem,5.5vw,4.8rem)] font-light leading-[1.03]">{title}</h1>
          <p className="mt-4 max-w-2xl text-sm md:text-base font-light leading-relaxed text-[#BFB5A7]">{description}</p>
        </header>

        <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between mb-10">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#C6A36A]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search lehenga, sherwani, designer, occasion..."
              className="w-full border border-[#F6F0E8]/20 bg-[#1B1717] pl-10 pr-4 py-3 text-xs text-[#F6F0E8] placeholder:text-[#BFB5A7]/55 focus:border-[#C6A36A] focus:outline-none"
            />
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawer(true)}
              className="lg:hidden flex items-center gap-2 border border-[#C6A36A]/40 px-4 py-3 text-[0.65rem] uppercase tracking-[0.2em] text-[#C6A36A] cursor-pointer"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Filters {active > 0 ? `(${active})` : ""}
            </button>
            <span className="hidden sm:inline text-xs text-[#BFB5A7]">
              {products.length} {products.length === 1 ? "look" : "looks"}
            </span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              aria-label="Sort outfits"
              className="border border-[#F6F0E8]/20 bg-[#1B1717] px-4 py-3 text-xs text-[#F6F0E8] focus:border-[#C6A36A] focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: Newest Arrivals</option>
              <option value="price_asc">Rental: Low to High</option>
              <option value="price_desc">Rental: High to Low</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <aside className="hidden lg:block lg:col-span-3 pr-4 border-r border-[#F6F0E8]/10">
            <div className="sticky top-28">{filters}</div>
          </aside>
          <div className="lg:col-span-9">
            {products.length === 0 ? (
              <div className="border border-[#C6A36A]/25 bg-[#171313] p-12 text-center space-y-4">
                <p className="font-editorial text-3xl text-[#F6F0E8]">No ensembles match these criteria</p>
                <p className="text-sm text-[#BFB5A7] font-light max-w-md mx-auto">
                  Try widening your price window, choosing a different celebration date, or clearing one of your active
                  filters.
                </p>
                <button
                  type="button"
                  onClick={reset}
                  className="mt-2 bg-[#C6A36A] px-6 py-3 text-[0.65rem] font-medium uppercase tracking-[0.22em] text-[#100D0D] cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-7 gap-y-12">
                {products.map((p, i) => (
                  <ProductCard key={p.id} product={p} tone="dark" index={i} onQuickView={setQuick} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {drawer && (
        <div className="fixed inset-0 z-[100] flex lg:hidden">
          <div onClick={() => setDrawer(false)} className="absolute inset-0 bg-[#100D0D]/75 backdrop-blur-sm"></div>
          <div className="relative ml-auto flex h-full w-full max-w-xs flex-col bg-[#100D0D] border-l border-[#C6A36A]/25 p-6 overflow-y-auto">
            <div className="flex items-center justify-between pb-5 border-b border-[#F6F0E8]/10 mb-6">
              <p className="eyebrow text-[#C6A36A]">Refine Archive</p>
              <button type="button" onClick={() => setDrawer(false)} className="text-[#F6F0E8]" aria-label="Close filters">
                <X className="h-5 w-5" />
              </button>
            </div>
            {filters}
          </div>
        </div>
      )}

      <QuickView product={quick} onClose={() => setQuick(null)} />
    </div>
  );
}
