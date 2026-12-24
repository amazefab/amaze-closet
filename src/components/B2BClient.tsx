"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Building2, CircleCheck, Layers, PackageCheck, Users } from "lucide-react";
import type { Enquiry } from "@/app/api/b2b/enquiries/route";
import { formatINR, statusLabel } from "@/lib/format";
import type { Product } from "@/lib/products";
import { useApp } from "@/lib/store";

const TYPES = [
  "Wedding Planner",
  "Event Management Company",
  "Boutique / Multi-Designer Store",
  "Fashion Studio",
  "Photography / Production Studio",
  "Corporate Event Organiser",
];
const VOLUMES = ["5–10 outfits / event", "10–25 outfits / quarter", "25–50 outfits / season", "50+ outfits / recurring partnership"];
const FIELD = "border border-[#F6F0E8]/20 bg-[#181414] px-4 py-3 text-sm focus:border-[#C6A36A] focus:outline-none";
const EMPTY = {
  companyName: "", contactPerson: "", email: "", phone: "", businessType: TYPES[0], location: "",
  expectedVolume: VOLUMES[1], eventDates: "", message: "",
};
const PILLARS = [
  { icon: Layers, title: "Curated Capsules", desc: "Coordinated bridal party, groom entourage, and editorial lookbooks." },
  { icon: PackageCheck, title: "Priority Date Blocks", desc: "Hold outfits ahead of client approvals with dedicated logistics support." },
  { icon: Users, title: "Dedicated Desk", desc: "Single point of contact for sizing lists, fittings, and bulk dispatch." },
  { icon: Building2, title: "Partner Terms", desc: "Structured B2B rental schedules and consolidated invoice billing." },
];

export default function B2BClient({ products }: { products: Product[] }) {
  const { showToast } = useApp();
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [mode, setMode] = useState<"register" | "dashboard">("register");
  const [tab, setTab] = useState("profile");
  const [f, setF] = useState(EMPTY);
  const [skus, setSkus] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [ref, setRef] = useState<string | null>(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    fetch("/api/b2b/enquiries")
      .then((r) => r.json())
      .then((j) => setEnquiries(j.enquiries ?? []))
      .catch(() => {});
  }, []);
  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF({ ...f, [k]: e.target.value });
  const modeBtn = (m: "register" | "dashboard", label: string) => (
    <button
      type="button"
      onClick={() => setMode(m)}
      className={`px-7 py-3.5 text-[0.68rem] uppercase tracking-[0.22em] transition-colors cursor-pointer ${
        mode === m ? "bg-[#C6A36A] text-[#100D0D] font-medium" : "border border-[#F6F0E8]/35 text-[#F6F0E8] hover:border-[#C6A36A]"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-[#100D0D] text-[#F6F0E8]">
      <section className="relative pt-36 pb-20 border-b border-[#C6A36A]/20 overflow-hidden bg-[#2C1019]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/b2b-couture-showroom.jpg" alt="AmazeCloset B2B couture partner salon" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#100D0D] via-[#2C1019]/75 to-[#100D0D]/80"></div>
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <p className="eyebrow text-[#C6A36A] mb-3">AmazeCloset For Business</p>
          <h1 className="font-editorial text-[clamp(2.8rem,6vw,5.4rem)] font-light leading-[1.03] max-w-4xl">
            Luxury Wardrobes.<span className="block italic text-[#DEC292]">Business Possibilities.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-sm md:text-base font-light leading-relaxed text-[#F6F0E8]/85">
            A dedicated wardrobe partnership desk for wedding planners, boutiques, event management companies, fashion studios, photographers, and corporate event organisers.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            {modeBtn("register", "Partner Registration & Bulk Enquiry")}
            {modeBtn("dashboard", "B2B Partner Dashboard Preview")}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 py-14 border-b border-[#F6F0E8]/10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PILLARS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="space-y-2.5 border-l border-[#C6A36A]/35 pl-5">
              <Icon className="h-5 w-5 text-[#C6A36A]" />
              <h3 className="font-editorial text-2xl">{title}</h3>
              <p className="text-xs font-light text-[#BFB5A7] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="dashboard" className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 py-16">
        {mode === "register" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7">
              <h2 className="font-editorial text-3xl md:text-4xl mb-2">Partnership & Bulk Rental Enquiry</h2>
              <p className="text-xs text-[#BFB5A7] font-light mb-8">
                Share your company details and upcoming schedule. Enquiries are saved directly to our partner desk for review.
              </p>
              {ref ? (
                <div className="border border-[#C6A36A]/45 bg-[#181414] p-10 space-y-4">
                  <CircleCheck className="h-9 w-9 text-[#C6A36A]" />
                  <h3 className="font-editorial text-3xl">Enquiry Registered</h3>
                  <p className="text-sm text-[#BFB5A7] font-light">
                    Reference ID: <span className="text-[#C6A36A] font-medium">{ref}</span>. Our B2B partnerships team can review it inside the Partner Dashboard and Admin Console.
                  </p>
                  <div className="flex gap-3 pt-2">
                    <button type="button" onClick={() => setRef(null)} className="border border-[#C6A36A] px-6 py-2.5 text-[0.65rem] uppercase tracking-[0.2em] text-[#C6A36A] cursor-pointer">
                      Submit Another
                    </button>
                    <button type="button" onClick={() => { setMode("dashboard"); setTab("enquiries"); }} className="bg-[#C6A36A] px-6 py-2.5 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[#100D0D] cursor-pointer">
                      Track Enquiry Status
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  className="space-y-5"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    setErr("");
                    setBusy(true);
                    try {
                      const r = await fetch("/api/b2b/enquiries", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ ...f, requestedSkus: skus }),
                      });
                      const j = await r.json();
                      if (!r.ok) return setErr(j.error ?? "Please verify all required business fields.");
                      setEnquiries((a) => [j.enquiry, ...a]);
                      setRef(j.enquiry.enquiryRef);
                      setF(EMPTY);
                      setSkus([]);
                      showToast(`Partnership enquiry ${j.enquiry.enquiryRef} received.`);
                    } catch {
                      setErr("Network error. Please try again.");
                    } finally {
                      setBusy(false);
                    }
                  }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input required type="text" placeholder="Company / Studio Name *" value={f.companyName} onChange={set("companyName")} className={FIELD} />
                    <input required type="text" placeholder="Contact Person *" value={f.contactPerson} onChange={set("contactPerson")} className={FIELD} />
                    <input required type="email" placeholder="Business Email *" value={f.email} onChange={set("email")} className={FIELD} />
                    <input required type="tel" placeholder="Phone / WhatsApp *" value={f.phone} onChange={set("phone")} className={FIELD} />
                    <select value={f.businessType} onChange={set("businessType")} className={FIELD}>
                      {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                    <input required type="text" placeholder="Operating City / Location *" value={f.location} onChange={set("location")} className={FIELD} />
                    <select value={f.expectedVolume} onChange={set("expectedVolume")} className={FIELD}>
                      {VOLUMES.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                    <input type="text" placeholder="Event / Shoot Dates (Optional)" value={f.eventDates} onChange={set("eventDates")} className={FIELD} />
                  </div>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your colour palette, sizing mix, bulk rental volume, or editorial requirements *"
                    value={f.message}
                    onChange={set("message")}
                    className={"w-full " + FIELD}
                  />
                  {skus.length > 0 && <p className="text-xs text-[#C6A36A]">Shortlisted SKUs ({skus.length}): {skus.join(", ")}</p>}
                  {err && <p className="text-xs text-red-300">{err}</p>}
                  <button type="submit" disabled={busy} className="inline-flex items-center gap-2 bg-[#C6A36A] px-9 py-4 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-[#100D0D] hover:bg-[#DEC292] disabled:opacity-50 cursor-pointer">
                    {busy ? "Submitting..." : "Submit Partnership Request"}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </form>
              )}
            </div>
            <aside className="lg:col-span-5 space-y-5">
              <div className="border border-[#C6A36A]/25 bg-[#161212] p-6">
                <p className="eyebrow text-[#C6A36A] mb-1">Optional Lookbook Shortlist</p>
                <p className="text-xs text-[#BFB5A7] font-light mb-5">Tap outfits below to attach SKUs directly to your bulk rental enquiry.</p>
                <div className="space-y-3 max-h-[460px] overflow-y-auto pr-2">
                  {products.slice(0, 8).map((p) => {
                    const on = skus.includes(p.sku);
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSkus((a) => (a.includes(p.sku) ? a.filter((x) => x !== p.sku) : [...a, p.sku]))}
                        className={`flex w-full items-center gap-3 border p-2.5 text-left transition-colors cursor-pointer ${
                          on ? "border-[#C6A36A] bg-[#C6A36A]/12" : "border-[#F6F0E8]/10 hover:border-[#C6A36A]/45"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.images[0]} alt={p.name} className="h-16 w-12 object-cover object-top" />
                        <div className="flex-1 min-w-0">
                          <p className="font-editorial text-lg leading-none truncate">{p.name}</p>
                          <p className="text-[0.62rem] text-[#C6A36A] mt-1">{p.sku}</p>
                        </div>
                        <span className="text-[0.6rem] uppercase tracking-[0.18em] text-[#BFB5A7]">{on ? "Added" : "+ Add"}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <aside className="lg:col-span-3 space-y-2 border-r border-[#F6F0E8]/10 pr-4">
              <p className="eyebrow text-[#C6A36A] mb-4">Partner Workspace</p>
              {[
                { id: "profile", label: "Business Profile" },
                { id: "catalogue", label: "Partner Catalogue" },
                { id: "enquiries", label: `Enquiry Status (${enquiries.length})` },
                { id: "account", label: "Account & Billing" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`block w-full text-left px-4 py-3 text-xs uppercase tracking-[0.2em] border-l-2 transition-colors cursor-pointer ${
                    tab === t.id ? "border-[#C6A36A] bg-[#1A1515] text-[#C6A36A]" : "border-transparent text-[#BFB5A7] hover:text-[#F6F0E8]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </aside>
            <div className="lg:col-span-9 border border-[#F6F0E8]/12 bg-[#161212] p-6 md:p-8">
              {tab === "profile" && (
                <div className="space-y-5">
                  <p className="eyebrow text-[#C6A36A]">Sample Partner Account</p>
                  <h3 className="font-editorial text-3xl">Veda Weddings & Hospitality</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div className="border border-[#F6F0E8]/10 p-4">
                      <p className="text-[#BFB5A7] uppercase tracking-[0.18em]">Partner Tier</p>
                      <p className="text-[#C6A36A] text-base font-editorial mt-1">Signature Partner</p>
                    </div>
                    <div className="border border-[#F6F0E8]/10 p-4">
                      <p className="text-[#BFB5A7] uppercase tracking-[0.18em]">Business Type</p>
                      <p className="text-[#F6F0E8] text-base font-editorial mt-1">Wedding Planner</p>
                    </div>
                    <div className="border border-[#F6F0E8]/10 p-4">
                      <p className="text-[#BFB5A7] uppercase tracking-[0.18em]">Active Requests</p>
                      <p className="text-[#F6F0E8] text-base font-numeral mt-1">{enquiries.length}</p>
                    </div>
                  </div>
                </div>
              )}
              {tab === "catalogue" && (
                <div className="space-y-5">
                  <h3 className="font-editorial text-3xl">Bulk Rental Catalogue</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {products.slice(0, 6).map((p) => (
                      <div key={p.id} className="border border-[#F6F0E8]/10 bg-[#100D0D] p-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.images[0]} alt={p.name} className="aspect-[3/4] w-full object-cover object-top" />
                        <p className="text-[0.6rem] text-[#C6A36A] mt-2">{p.sku}</p>
                        <p className="font-editorial text-lg leading-snug">{p.name}</p>
                        <p className="text-xs text-[#BFB5A7] mt-1">Base {formatINR(p.rentalPrice3Day)} (Volume tier via enquiry)</p>
                        <Link href={`/products/${p.slug}`} className="mt-2 inline-block text-[0.6rem] uppercase tracking-[0.2em] text-[#C6A36A]">
                          Inspect Look →
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {tab === "enquiries" && (
                <div className="space-y-4">
                  <h3 className="font-editorial text-3xl">Enquiry & Bulk Booking Tracker</h3>
                  {enquiries.map((q) => (
                    <div key={q.id} className="border border-[#F6F0E8]/12 bg-[#100D0D] p-5 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-editorial text-2xl text-[#F6F0E8]">{q.companyName}</p>
                        <span className="border border-[#C6A36A]/45 px-2.5 py-1 text-[0.58rem] uppercase tracking-[0.2em] text-[#C6A36A]">{statusLabel(q.status)}</span>
                      </div>
                      <p className="text-xs text-[#BFB5A7]">Ref: {q.enquiryRef} · {q.businessType} · {q.location} · {q.expectedVolume}</p>
                      <p className="text-xs text-[#CFC6B8] font-light">{q.message}</p>
                    </div>
                  ))}
                </div>
              )}
              {tab === "account" && (
                <div className="space-y-4 text-sm font-light text-[#BFB5A7]">
                  <h3 className="font-editorial text-3xl text-[#F6F0E8]">Account Management</h3>
                  <p>Configure verified GST details, partner invoicing address, and authorized stylist seats once PostgreSQL + NextAuth credentials are connected in production.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
