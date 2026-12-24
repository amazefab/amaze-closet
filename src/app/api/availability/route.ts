import { NextResponse } from "next/server";
import { checkAvailability } from "@/lib/bookings";

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const result = await checkAvailability(
    q.get("productId") ?? "",
    q.get("size") ?? "",
    q.get("eventDate") ?? "",
    Number(q.get("durationDays") ?? 3),
  );
  return NextResponse.json(result);
}
