import Catalog from "@/components/Catalog";
import type { SortKey } from "@/lib/catalog";

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function CollectionsPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  return (
    <Catalog
      eyebrow="The AmazeCloset Archive"
      title="Curated Couture Rentals"
      description="Filter by occasion, silhouette, size, palette, or live event-date availability. Every piece arrives restored, steamed, and ready for your celebration."
      presetGender={one(sp.gender)?.toUpperCase()}
      presetCategory={one(sp.category)}
      presetOccasion={one(sp.occasion)}
      presetCollection={one(sp.collection)}
      presetQuery={one(sp.q)}
      presetSort={one(sp.sort) as SortKey | undefined}
    />
  );
}
