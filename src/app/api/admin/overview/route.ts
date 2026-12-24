import { NextResponse } from "next/server";
import type { Block, Booking } from "@/lib/bookings";
import { readAll } from "@/lib/db";
import { PRODUCTS } from "@/lib/products";

export async function GET() {
  const bookings = await readAll<Booking>("bookings");
  const blocks = await readAll<Block>("blocks");
  const enquiries = await readAll<object>("enquiries");
  const news = await readAll<object>("newsletter");
  const live = bookings.filter((b) => b.bookingStatus !== "CANCELLED");
  const active = live.filter((b) => b.bookingStatus !== "COMPLETED");
  const rentalRevenue = live.reduce((s, b) => s + b.totalAmount - b.securityDeposit, 0);
  const depositsHeld = active.reduce((s, b) => s + b.securityDeposit, 0);

  const cat = new Map<string, number>();
  const products = new Map(PRODUCTS.map((p) => [p.id, p]));
  for (const b of live) {
    const c = products.get(b.productId)?.category ?? "Other";
    cat.set(c, (cat.get(c) ?? 0) + b.totalAmount - b.securityDeposit);
  }
  const cust = new Map<string, { name: string; email: string; phone: string; city: string; bookingsCount: number; totalSpent: number }>();
  for (const b of live) {
    const k = b.customerEmail.toLowerCase();
    const c = cust.get(k) ?? { name: b.customerName, email: b.customerEmail, phone: b.customerPhone, city: b.city, bookingsCount: 0, totalSpent: 0 };
    c.bookingsCount += 1;
    c.totalSpent += b.totalAmount - b.securityDeposit;
    cust.set(k, c);
  }
  return NextResponse.json({
    metrics: {
      rentalRevenue,
      depositsHeld,
      activeBookingsCount: active.length,
      totalOutfits: PRODUCTS.length,
      totalUnits: PRODUCTS.reduce((s, p) => s + p.sizes.reduce((a, z) => a + z.stockQty, 0), 0),
      b2bEnquiriesCount: enquiries.length,
      openBlocksCount: blocks.length,
      uniqueCustomers: cust.size,
      newsletterCount: news.length,
    },
    categoryBreakdown: [...cat].map(([category, revenue]) => ({ category, revenue })).sort((a, b) => b.revenue - a.revenue),
    customers: [...cust.values()],
  });
}
