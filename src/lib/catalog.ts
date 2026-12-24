import { PRODUCTS, type Product } from "./products";

export const WOMEN_CATEGORIES = [
  "Bridal Lehengas",
  "Designer Sarees",
  "Wedding Gowns",
  "Reception Dresses",
  "Anarkali Suits",
  "Indo-Western Wear",
];
export const MEN_CATEGORIES = [
  "Designer Sherwanis",
  "Wedding Suits",
  "Tuxedos",
  "Jodhpuri Sets",
  "Kurta Sets",
  "Indo-Western Outfits",
];
export const ALL_CATEGORIES = [...WOMEN_CATEGORIES, ...MEN_CATEGORIES];
export const ALL_CATEGORIES_WOMEN = WOMEN_CATEGORIES;
export const ALL_CATEGORIES_MEN = MEN_CATEGORIES;
export const OCCASIONS = [
  "Wedding",
  "Reception",
  "Engagement",
  "Mehendi",
  "Sangeet",
  "Haldi",
  "Church Wedding",
  "Nikah",
  "Birthday",
  "Corporate Events",
  "Special Celebrations",
];
export const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "Custom"];
export const MAX_PRICE = 30000;
export const MIN_PRICE = 5000;

export type SortKey = "featured" | "newest" | "price_asc" | "price_desc";

export type Filters = {
  gender: string;
  category: string;
  occasion: string;
  collection: string;
  size: string;
  color: string;
  maxPrice: number;
  query: string;
  sort: SortKey;
};

export function filterProducts(f: Filters): Product[] {
  const q = f.query.trim().toLowerCase();
  const list = PRODUCTS.filter((p) => {
    if (f.gender !== "ALL" && p.gender !== f.gender) return false;
    if (f.category !== "ALL" && p.category !== f.category) return false;
    if (f.occasion !== "ALL" && !p.occasions.includes(f.occasion)) return false;
    // "The Groom" is the whole menswear edit; other collections follow the product's collection tag.
    if (f.collection === "The Groom") {
      if (p.gender !== "MEN") return false;
    } else if (f.collection !== "ALL" && p.collectionTag !== f.collection) return false;
    if (f.size !== "ALL" && !p.sizes.some((s) => s.size === f.size)) return false;
    if (f.color !== "ALL" && p.color !== f.color) return false;
    if (p.rentalPrice3Day > f.maxPrice) return false;
    if (q) {
      const hay = [p.name, p.designer, p.category, p.description, p.color, p.sku, p.collectionTag, ...p.occasions]
        .join(" ")
        .toLowerCase();
      if (!q.split(/\s+/).every((w) => hay.includes(w))) return false;
    }
    return true;
  });
  if (f.sort === "newest") list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  if (f.sort === "price_asc") list.sort((a, b) => a.rentalPrice3Day - b.rentalPrice3Day);
  if (f.sort === "price_desc") list.sort((a, b) => b.rentalPrice3Day - a.rentalPrice3Day);
  return list;
}
