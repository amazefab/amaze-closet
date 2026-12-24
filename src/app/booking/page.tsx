import BookingWizard from "@/components/BookingWizard";
import { PRODUCTS } from "@/lib/products";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ product?: string; size?: string; date?: string; duration?: string }>;
}) {
  const q = await searchParams;
  return (
    <BookingWizard
      products={PRODUCTS}
      initialSlug={q.product}
      initialSize={q.size}
      initialDate={q.date}
      initialDuration={q.duration ? Number(q.duration) : undefined}
    />
  );
}
