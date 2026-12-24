import B2BClient from "@/components/B2BClient";
import { PRODUCTS } from "@/lib/products";

export default function Page() {
  return <B2BClient products={PRODUCTS} />;
}
