import { ALL_CATEGORIES_MEN, ALL_CATEGORIES_WOMEN, OCCASIONS } from "./catalog";

const w = (params: Record<string, string>) => `/collections?${new URLSearchParams(params).toString()}`;

export type MegaColumn = { title: string; links: { label: string; href: string }[] };
export type MegaFeature = { image: string; title: string; note: string; href: string };
export type NavItem = { label: string; href: string; columns?: MegaColumn[]; features?: MegaFeature[] };

export const NAV: NavItem[] = [
  { label: "New In", href: w({ sort: "newest" }) },
  {
    label: "Bridal",
    href: "/collections/bridal",
    columns: [
      {
        title: "The Bride",
        links: [
          { label: "Bridal Lehengas", href: w({ category: "Bridal Lehengas" }) },
          { label: "Wedding Gowns", href: w({ category: "Wedding Gowns" }) },
          { label: "Designer Sarees", href: w({ category: "Designer Sarees" }) },
          { label: "Reception Dresses", href: w({ category: "Reception Dresses" }) },
          { label: "View all bridal", href: "/collections/bridal" },
        ],
      },
    ],
    features: [
      { image: "/images/bridal-burgundy-lehenga.jpg", title: "Bridal Couture Archive", note: "Zardozi lehengas for the vows", href: "/collections/bridal" },
      { image: "/images/hero-bride-twilight.jpg", title: "Reserve a fitting", note: "Private trials at the atelier", href: "/booking" },
    ],
  },
  {
    label: "Groom",
    href: "/collections/groom",
    columns: [
      {
        title: "The Groom",
        links: [
          { label: "Designer Sherwanis", href: w({ category: "Designer Sherwanis" }) },
          { label: "Jodhpuri Sets", href: w({ category: "Jodhpuri Sets" }) },
          { label: "Tuxedos", href: w({ category: "Tuxedos" }) },
          { label: "Wedding Suits", href: w({ category: "Wedding Suits" }) },
          { label: "View all groom", href: "/collections/groom" },
        ],
      },
    ],
    features: [
      { image: "/images/groom-ivory-sherwani.jpg", title: "The Groom Edit", note: "Raw silk sherwanis and bandhgalas", href: "/collections/groom" },
      { image: "/images/tuxedo-midnight-bandhgala.jpg", title: "Midnight velvet", note: "For the reception and the last dance", href: w({ category: "Tuxedos" }) },
    ],
  },
  {
    label: "Womenswear",
    href: "/collections/women",
    columns: [
      {
        title: "Shop by category",
        links: [
          ...ALL_CATEGORIES_WOMEN.map((a) => ({ label: a, href: w({ gender: "women", category: a }) })),
          { label: "View all womenswear", href: "/collections/women" },
        ],
      },
    ],
    features: [
      { image: "/images/saree-banarasi-gold.jpg", title: "Banarasi silk", note: "Handwoven sarees for wedding guests", href: w({ category: "Designer Sarees" }) },
      { image: "/images/anarkali-emerald-velvet.jpg", title: "The Celebration Edit", note: "Anarkalis for mehendi and sangeet", href: w({ collection: "The Celebration Edit" }) },
    ],
  },
  {
    label: "Menswear",
    href: "/collections/men",
    columns: [
      {
        title: "Shop by category",
        links: [
          ...ALL_CATEGORIES_MEN.map((a) => ({ label: a, href: w({ gender: "men", category: a }) })),
          { label: "View all menswear", href: "/collections/men" },
        ],
      },
    ],
    features: [
      { image: "/images/jodhpuri-burgundy-royal.jpg", title: "Royal Jodhpuris", note: "Tailored for engagements", href: w({ category: "Jodhpuri Sets" }) },
      { image: "/images/tuxedo-midnight-bandhgala.jpg", title: "Black tie", note: "Tuxedos and velvet bandhgalas", href: w({ category: "Tuxedos" }) },
    ],
  },
  {
    label: "Occasions",
    href: "/collections/occasions",
    columns: [
      { title: "Ceremonies", links: OCCASIONS.slice(0, 6).map((a) => ({ label: a, href: w({ occasion: a }) })) },
      {
        title: "Celebrations",
        links: [
          ...OCCASIONS.slice(6).map((a) => ({ label: a, href: w({ occasion: a }) })),
          { label: "All occasions", href: "/collections/occasions" },
        ],
      },
    ],
    features: [
      { image: "/images/gown-champagne-reception.jpg", title: "Reception", note: "Couture gowns and evening drama", href: w({ occasion: "Reception" }) },
    ],
  },
  { label: "B2B Partners", href: "/b2b" },
  { label: "Our Story", href: "/about" },
];

export const searchHref = (q: string) => (q ? w({ q }) : "/collections");
