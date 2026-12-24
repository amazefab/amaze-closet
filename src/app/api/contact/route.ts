import { NextResponse } from "next/server";
import { readAll, writeAll } from "@/lib/db";

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b?.name?.trim() || !String(b.email ?? "").includes("@") || !b.message?.trim()) {
    return NextResponse.json({ error: "Please complete your name, email, and message." }, { status: 400 });
  }
  const all = await readAll<object>("contacts");
  await writeAll("contacts", [{ ...b, id: crypto.randomUUID(), createdAt: new Date().toISOString() }, ...all]);
  return NextResponse.json({ ok: true });
}
