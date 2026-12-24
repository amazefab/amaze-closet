import { NextResponse } from "next/server";
import { readAll, writeAll } from "@/lib/db";

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  const email = String(b?.email ?? "").trim();
  if (!email.includes("@")) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  const all = await readAll<{ email: string }>("newsletter");
  if (!all.some((x) => x.email.toLowerCase() === email.toLowerCase())) {
    await writeAll("newsletter", [{ email, createdAt: new Date().toISOString() }, ...all]);
  }
  return NextResponse.json({ ok: true });
}
