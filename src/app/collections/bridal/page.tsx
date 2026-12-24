import Catalog from "@/components/Catalog";

export default function Page() {
  return (
    <Catalog
      eyebrow="The Bride"
      title="Bridal Couture Archive"
      description="Hand-embroidered burgundy velvet lehengas, luminous ivory champagne ensembles, and cathedral-train reception gowns crafted to turn vows into timeless cinema."
      presetGender="WOMEN"
      presetCollection="The Bride"
      hideGenderFilter
    />
  );
}
