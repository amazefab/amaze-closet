import { daysFromToday, rentalWindow } from "./format";
import { readAll } from "./db";
import { getProduct } from "./products";

export type Booking = {
  id: string;
  bookingRef: string;
  productId: string;
  productSlug: string;
  productName: string;
  productImage: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  size: string;
  eventDate: string;
  durationDays: number;
  rentalStartDate: string;
  rentalEndDate: string;
  bookingStatus: "CONFIRMED" | "COMPLETED" | "CANCELLED";
  paymentStatus: string;
  paymentMethod: string;
  totalAmount: number;
  securityDeposit: number;
  deliveryMethod: string;
  deliveryAddress?: string;
  city: string;
  occasion: string;
  measurements?: Record<string, string>;
  notes?: string;
  inspection?: { inspectedBy: string; condition: string; depositRefunded: number; deductionAmount: number; notes: string };
  createdAt: string;
};

export type Block = { id: string; productId: string; size: string; startDate: string; endDate: string; reason: string };

export type Availability = { available: boolean; remainingUnits?: number; conflictReason?: string };

export async function checkAvailability(
  productId: string,
  size: string,
  eventDate: string,
  durationDays: number,
): Promise<Availability> {
  const product = [...(await import("./products")).PRODUCTS].find((p) => p.id === productId);
  if (!product) return { available: false, conflictReason: "This look could not be found." };
  const stock = product.sizes.find((s) => s.size === size);
  if (!stock) return { available: false, conflictReason: `Size ${size} is not offered for this look.` };
  if (eventDate < daysFromToday(product.deliveryLeadDays)) {
    return {
      available: false,
      conflictReason: `This look needs at least ${product.deliveryLeadDays} days of lead time before your event.`,
    };
  }
  const win = rentalWindow(eventDate, durationDays);
  const bookings = await readAll<Booking>("bookings");
  const used = bookings.filter(
    (b) =>
      b.productId === productId &&
      b.size === size &&
      b.bookingStatus !== "CANCELLED" &&
      b.rentalStartDate <= win.rentalEndDate &&
      b.rentalEndDate >= win.rentalStartDate,
  ).length;
  const blocks = await readAll<Block>("blocks");
  const blocked = blocks.find(
    (b) =>
      b.productId === productId &&
      (b.size === "ALL" || b.size === size) &&
      b.startDate <= win.rentalEndDate &&
      b.endDate >= win.rentalStartDate,
  );
  if (blocked) {
    return { available: false, remainingUnits: 0, conflictReason: `Blocked by the atelier: ${blocked.reason}.` };
  }
  const remaining = stock.stockQty - used;
  if (remaining <= 0) {
    return { available: false, remainingUnits: 0, conflictReason: `Size ${size} is fully reserved for these dates.` };
  }
  return { available: true, remainingUnits: remaining };
}

export { getProduct };
