import { NextResponse } from "next/server";
import type { Block } from "@/lib/bookings";
import { readAll, writeAll } from "@/lib/db";

export async function GET() {
  return NextResponse.json({ blocks: await readAll<Block>("blocks") });
}

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b?.productId || !b.startDate || !b.endDate || b.endDate < b.startDate) {
    return NextResponse.json({ error: "Invalid block." }, { status: 400 });
  }
  const block: Block = {
    id: crypto.randomUUID(),
    productId: b.productId,
    size: b.size ?? "ALL",
    startDate: b.startDate,
    endDate: b.endDate,
    reason: b.reason || "Atelier Inspection & Maintenance",
  };
  await writeAll("blocks", [block, ...(await readAll<Block>("blocks"))]);
  return NextResponse.json({ block }, { status: 201 });
}

export async function DELETE(req: Request) {
  const id = new URL(req.url).searchParams.get("id");
  await writeAll("blocks", (await readAll<Block>("blocks")).filter((b) => b.id !== id));
  return NextResponse.json({ ok: true });
}
