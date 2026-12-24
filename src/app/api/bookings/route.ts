import { NextResponse } from "next/server";
import { checkAvailability, type Booking } from "@/lib/bookings";
import { makeRef, readAll, writeAll } from "@/lib/db";
import { rentalPrice, rentalWindow } from "@/lib/format";
import { PRODUCTS } from "@/lib/products";

export async function GET(req: Request) {
  const email = new URL(req.url).searchParams.get("email")?.trim().toLowerCase();
  let bookings = await readAll<Booking>("bookings");
  if (email) bookings = bookings.filter((b) => b.customerEmail.toLowerCase() === email);
  bookings.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return NextResponse.json({ bookings });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const product = PRODUCTS.find((p) => p.id === body?.productId);
  if (!product) return NextResponse.json({ error: "Please choose an outfit to reserve." }, { status: 400 });
  const name = String(body.customerName ?? "").trim();
  const email = String(body.customerEmail ?? "").trim();
  const phone = String(body.customerPhone ?? "").trim();
  if (!name || !email.includes("@") || phone.length < 8) {
    return NextResponse.json({ error: "Please provide your name, a valid email, and phone number." }, { status: 400 });
  }
  const days = [3, 5, 7].includes(Number(body.durationDays)) ? Number(body.durationDays) : 3;
  const avail = await checkAvailability(product.id, body.size, body.eventDate, days);
  if (!avail.available) {
    return NextResponse.json({ error: avail.conflictReason ?? "These dates are unavailable." }, { status: 409 });
  }
  const win = rentalWindow(body.eventDate, days);
  const total = rentalPrice(product, days) + product.securityDeposit;
  const demoPaid = ["RAZORPAY_DEMO", "UPI_DEMO", "CARD_DEMO"].includes(body.paymentMethod);
  const booking: Booking = {
    id: crypto.randomUUID(),
    bookingRef: makeRef("AC"),
    productId: product.id,
    productSlug: product.slug,
    productName: product.name,
    productImage: product.images[0],
    customerName: name,
    customerEmail: email,
    customerPhone: phone,
    size: body.size,
    eventDate: body.eventDate,
    durationDays: days,
    ...win,
    bookingStatus: "CONFIRMED",
    paymentStatus: demoPaid ? "PAID" : "PENDING",
    paymentMethod: body.paymentMethod ?? "RAZORPAY_DEMO",
    totalAmount: total,
    securityDeposit: product.securityDeposit,
    deliveryMethod: body.deliveryMethod ?? "DOORSTEP",
    deliveryAddress: body.deliveryAddress,
    city: body.city ?? "Mumbai",
    occasion: body.occasion ?? "Wedding",
    measurements: body.measurements,
    notes: body.notes,
    createdAt: new Date().toISOString(),
  };
  const all = await readAll<Booking>("bookings");
  await writeAll("bookings", [booking, ...all]);
  return NextResponse.json({ booking }, { status: 201 });
}
