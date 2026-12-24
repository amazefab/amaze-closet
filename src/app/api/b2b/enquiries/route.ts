import { NextResponse } from "next/server";
import { makeRef, readAll, writeAll } from "@/lib/db";

export type Enquiry = {
  id: string;
  enquiryRef: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  businessType: string;
  location: string;
  expectedVolume: string;
  eventDates?: string;
  message: string;
  requestedSkus: string[];
  status: string;
  createdAt: string;
};

export async function GET() {
  return NextResponse.json({ enquiries: await readAll<Enquiry>("enquiries") });
}

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  const need = ["companyName", "contactPerson", "email", "phone", "location", "message"];
  if (!b || need.some((k) => !String(b[k] ?? "").trim()) || !String(b.email).includes("@")) {
    return NextResponse.json({ error: "Please verify all required business fields." }, { status: 400 });
  }
  const enquiry: Enquiry = {
    id: crypto.randomUUID(),
    enquiryRef: makeRef("B2B"),
    companyName: b.companyName,
    contactPerson: b.contactPerson,
    email: b.email,
    phone: b.phone,
    businessType: b.businessType,
    location: b.location,
    expectedVolume: b.expectedVolume,
    eventDates: b.eventDates,
    message: b.message,
    requestedSkus: Array.isArray(b.requestedSkus) ? b.requestedSkus : [],
    status: "NEW",
    createdAt: new Date().toISOString(),
  };
  const all = await readAll<Enquiry>("enquiries");
  await writeAll("enquiries", [enquiry, ...all]);
  return NextResponse.json({ enquiry }, { status: 201 });
}
