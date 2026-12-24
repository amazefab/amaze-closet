import { NextResponse } from "next/server";
import type { Booking } from "@/lib/bookings";
import { readAll, writeAll } from "@/lib/db";

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const body = await req.json().catch(() => ({}));
  const all = await readAll<Booking>("bookings");
  const i = all.findIndex((b) => b.id === id);
  if (i < 0) return NextResponse.json({ error: "Booking not found." }, { status: 404 });
  if (["CONFIRMED", "COMPLETED", "CANCELLED"].includes(body.bookingStatus)) all[i].bookingStatus = body.bookingStatus;
  if (typeof body.paymentStatus === "string") all[i].paymentStatus = body.paymentStatus;
  if (body.inspection) all[i].inspection = body.inspection;
  await writeAll("bookings", all);
  return NextResponse.json({ booking: all[i] });
}
