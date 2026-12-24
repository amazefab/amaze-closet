import { NextResponse } from "next/server";

export function GET(req: Request) {
  const url = new URL(req.url).searchParams.get("url") ?? "";
  if (!url.startsWith("/images/")) return new NextResponse("Not found", { status: 404 });
  return NextResponse.redirect(new URL(url, req.url));
}
