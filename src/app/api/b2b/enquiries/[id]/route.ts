import { NextResponse } from "next/server";
import type { Enquiry } from "../route";
import { readAll, writeAll } from "@/lib/db";

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const body = await req.json().catch(() => ({}));
  const all = await readAll<Enquiry>("enquiries");
  const i = all.findIndex((e) => e.id === id);
  if (i < 0) return NextResponse.json({ error: "Not found." }, { status: 404 });
  if (typeof body.status === "string") all[i].status = body.status;
  await writeAll("enquiries", all);
  return NextResponse.json({ enquiry: all[i] });
}
