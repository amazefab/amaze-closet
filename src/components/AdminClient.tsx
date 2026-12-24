"use client";

import { useCallback, useEffect, useState } from "react";
import { Building2, CalendarOff, ChartColumn, ClipboardList, Package, Users } from "lucide-react";
import type { Enquiry } from "@/app/api/b2b/enquiries/route";
import type { Block, Booking } from "@/lib/bookings";
import { cn, formatDate, formatINR, statusLabel } from "@/lib/format";
import { PRODUCTS } from "@/lib/products";
import { useApp } from "@/lib/store";

type Overview = {
  metrics: Record<string, number>;
  categoryBreakdown: { category: string; revenue: number }[];
  customers: { name: string; email: string; phone: string; city: string; bookingsCount: number; totalSpent: number }[];
};
const TABS = [
  { id: "overview", label: "Overview", icon: ChartColumn },
  { id: "products", label: "Products", icon: Package },
  { id: "bookings", label: "Bookings", icon: ClipboardList },
  { id: "calendar", label: "Date Blocks", icon: CalendarOff },
  { id: "b2b", label: "B2B Partners", icon: Building2 },
  { id: "customers", label: "Customers", icon: Users },
];
const BOOKING_STATUS = ["CONFIRMED", "COMPLETED", "CANCELLED"];
const B2B_STATUS = ["NEW", "CONTACTED", "APPROVED", "DECLINED"];
const SEL = "border border-[#F6F0E8]/20 bg-[#100D0D] px-3 py-2 text-xs";

export default function AdminClient() {
  const { showToast } = useApp();
  const [tab, setTab] = useState("overview");
  const [ov, setOv] = useState<Overview | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [enq, setEnq] = useState<Enquiry[]>([]);
  const [blk, setBlk] = useState({ productId: PRODUCTS[0].id, size: "M", startDate: "2027-02-01", endDate: "2027-02-04", reason: "Atelier Inspection & Maintenance" });

  const load = useCallback(async () => {
    const [o, b, k, e] = await Promise.all([
      fetch("/api/admin/overview").then((r) => r.json()),
      fetch("/api/bookings").then((r) => r.json()),
      fetch("/api/admin/blocks").then((r) => r.json()),
      fetch("/api/b2b/enquiries").then((r) => r.json()),
    ]);
    setOv(o);
    setBookings(b.bookings ?? []);
    setBlocks(k.blocks ?? []);
    setEnq(e.enquiries ?? []);
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  const patch = async (url: string, body: object, ok: string) => {
    const r = await fetch(url, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (r.ok) {
      showToast(ok);
      load();
    }
  };
  const max = Math.max(1, ...(ov?.categoryBreakdown.map((c) => c.revenue) ?? [1]));
  const m = ov?.metrics;

  return (
    <div className="min-h-screen bg-[#100D0D] text-[#F6F0E8] pt-28 pb-24">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#C6A36A]/20 mb-8">
          <div>
            <p className="eyebrow text-[#C6A36A] mb-2">Atelier Operations Console</p>
            <h1 className="font-editorial text-4xl md:text-5xl font-light">
              Admin <span className="italic text-[#DEC292]">Dashboard</span>
            </h1>
            <p className="text-xs text-[#BFB5A7] mt-1 font-light">
              Manage outfits, inventory sizes, calendar blocks, bookings, inspections, and B2B partners.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={cn(
                  "inline-flex items-center gap-2 border px-4 py-2.5 text-[0.62rem] uppercase tracking-[0.18em] transition-colors cursor-pointer",
                  tab === t.id ? "border-[#C6A36A] bg-[#C6A36A] text-[#100D0D] font-medium" : "border-[#F6F0E8]/15 text-[#BFB5A7] hover:border-[#C6A36A]",
                )}
              >
                <t.icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            ))}
          </div>
        </header>

        {!ov ? (
          <div className="h-64 bg-[#161212] animate-pulse"></div>
        ) : (
          <>
            {tab === "overview" && m && (
              <div className="space-y-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                  {[
                    ["Rental Revenue", formatINR(m.rentalRevenue)],
                    ["Deposits Held", formatINR(m.depositsHeld)],
                    ["Active Bookings", String(m.activeBookingsCount)],
                    ["Archive Outfits", `${m.totalOutfits} (${m.totalUnits} units)`],
                    ["B2B Enquiries", String(m.b2bEnquiriesCount)],
                    ["Blocked Ranges", String(m.openBlocksCount)],
                    ["Unique Clients", String(m.uniqueCustomers)],
                    ["Journal Subscribers", String(m.newsletterCount)],
                  ].map(([l, v]) => (
                    <div key={l} className="border border-[#C6A36A]/20 bg-[#161212] p-6">
                      <p className="text-[0.6rem] uppercase tracking-[0.22em] text-[#BFB5A7]">{l}</p>
                      <p className="font-numeral text-3xl text-[#DEC292] mt-2">{v}</p>
                    </div>
                  ))}
                </div>
                <div className="border border-[#F6F0E8]/12 bg-[#161212] p-7 space-y-5">
                  <div className="flex items-center gap-2 text-[#C6A36A]">
                    <ChartColumn className="h-4 w-4" />
                    <h2 className="eyebrow">Revenue by Category</h2>
                  </div>
                  {ov.categoryBreakdown.length === 0 ? (
                    <p className="text-xs text-[#BFB5A7]">No revenue recorded yet.</p>
                  ) : (
                    <div className="space-y-4">
                      {ov.categoryBreakdown.map((c) => (
                        <div key={c.category} className="space-y-1.5">
                          <div className="flex justify-between text-xs">
                            <span className="text-[#F6F0E8]">{c.category}</span>
                            <span className="text-[#C6A36A]">{formatINR(c.revenue)}</span>
                          </div>
                          <div className="h-2 w-full bg-[#242020]">
                            <div className="h-full bg-[#C6A36A]" style={{ width: `${Math.max(8, (c.revenue / max) * 100)}%` }}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {tab === "products" && (
              <div className="space-y-6">
                <h2 className="font-editorial text-3xl">Catalogue & Inventory ({PRODUCTS.length})</h2>
                <div className="overflow-x-auto border border-[#F6F0E8]/12 bg-[#161212]">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-[#F6F0E8]/12 text-[0.6rem] uppercase tracking-[0.2em] text-[#C6A36A]">
                      <tr>
                        {["Outfit", "Category", "3-Day Rental", "Deposit", "Sizes / Stock"].map((h) => (
                          <th key={h} className="p-4">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F6F0E8]/8">
                      {PRODUCTS.map((p) => (
                        <tr key={p.id}>
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img src={p.images[0]} alt={p.name} className="h-14 w-10 object-cover object-top" />
                              <div>
                                <p className="font-editorial text-lg leading-none">{p.name}</p>
                                <p className="text-[0.62rem] text-[#C6A36A] mt-1">{p.sku}</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 text-[#BFB5A7]">{p.category}</td>
                          <td className="p-4">{formatINR(p.rentalPrice3Day)}</td>
                          <td className="p-4">{formatINR(p.securityDeposit)}</td>
                          <td className="p-4 text-[#BFB5A7]">{p.sizes.map((s) => `${s.size}(${s.stockQty})`).join(", ")}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {tab === "bookings" && (
              <div className="space-y-4">
                <h2 className="font-editorial text-3xl">Bookings, Returns & Deposit Tracking</h2>
                {bookings.length === 0 && <p className="text-xs text-[#BFB5A7]">No bookings yet.</p>}
                {bookings.map((b) => (
                  <div key={b.id} className="border border-[#F6F0E8]/12 bg-[#161212] p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                    <div className="space-y-1">
                      <p className="text-[0.6rem] uppercase tracking-[0.2em] text-[#C6A36A]">
                        {b.bookingRef} · {statusLabel(b.paymentStatus)} ({formatINR(b.totalAmount)})
                      </p>
                      <p className="font-editorial text-2xl">{b.productName}</p>
                      <p className="text-xs text-[#BFB5A7]">
                        {b.customerName} ({b.customerEmail}) · Size {b.size} · {formatDate(b.rentalStartDate)} → {formatDate(b.rentalEndDate)}
                      </p>
                      {b.inspection && (
                        <p className="text-xs text-emerald-300">
                          QC: {b.inspection.condition} · Refunded {formatINR(b.inspection.depositRefunded)}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <select
                        value={b.bookingStatus}
                        onChange={(e) =>
                          patch(`/api/bookings/${b.id}`, { bookingStatus: e.target.value, paymentStatus: e.target.value === "COMPLETED" ? "REFUNDED" : undefined }, `Booking updated to ${statusLabel(e.target.value)}.`)
                        }
                        className={SEL}
                      >
                        {BOOKING_STATUS.map((s) => (
                          <option key={s} value={s}>{statusLabel(s)}</option>
                        ))}
                      </select>
                      {b.bookingStatus !== "COMPLETED" && b.bookingStatus !== "CANCELLED" && (
                        <button
                          type="button"
                          onClick={() =>
                            patch(
                              `/api/bookings/${b.id}`,
                              {
                                bookingStatus: "COMPLETED",
                                paymentStatus: "REFUNDED",
                                inspection: { inspectedBy: "Atelier QC Admin", condition: "EXCELLENT", depositRefunded: b.securityDeposit, deductionAmount: 0, notes: "Passed post-event inspection. Full deposit released." },
                              },
                              `Inspection completed & ${formatINR(b.securityDeposit)} deposit released.`,
                            )
                          }
                          className="border border-[#C6A36A] px-4 py-2 text-[0.6rem] uppercase tracking-[0.2em] text-[#C6A36A] hover:bg-[#C6A36A] hover:text-[#100D0D] cursor-pointer"
                        >
                          Pass QC & Refund Deposit
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === "calendar" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <form
                  className="lg:col-span-5 border border-[#C6A36A]/25 bg-[#161212] p-6 space-y-4 h-fit"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const r = await fetch("/api/admin/blocks", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(blk) });
                    if (r.ok) {
                      showToast("Dates blocked on live availability calendar.");
                      load();
                    } else showToast("Could not create date block.", "error");
                  }}
                >
                  <h2 className="font-editorial text-2xl">Block Dates on Calendar</h2>
                  <select value={blk.productId} onChange={(e) => setBlk({ ...blk, productId: e.target.value })} className={SEL + " w-full"}>
                    {PRODUCTS.map((p) => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                  <select value={blk.size} onChange={(e) => setBlk({ ...blk, size: e.target.value })} className={SEL + " w-full"}>
                    {["ALL", "XS", "S", "M", "L", "XL"].map((s) => (
                      <option key={s} value={s}>{s === "ALL" ? "All Sizes" : s}</option>
                    ))}
                  </select>
                  <div className="grid grid-cols-2 gap-3">
                    <input type="date" value={blk.startDate} onChange={(e) => setBlk({ ...blk, startDate: e.target.value })} className={SEL + " [color-scheme:dark]"} />
                    <input type="date" value={blk.endDate} onChange={(e) => setBlk({ ...blk, endDate: e.target.value })} className={SEL + " [color-scheme:dark]"} />
                  </div>
                  <input value={blk.reason} onChange={(e) => setBlk({ ...blk, reason: e.target.value })} className={SEL + " w-full"} />
                  <button type="submit" className="bg-[#C6A36A] px-6 py-3 text-[0.65rem] font-medium uppercase tracking-[0.22em] text-[#100D0D] cursor-pointer">
                    Block Dates
                  </button>
                </form>
                <div className="lg:col-span-7 space-y-3">
                  <h2 className="font-editorial text-2xl">Active Blocks ({blocks.length})</h2>
                  {blocks.map((b) => (
                    <div key={b.id} className="border border-[#F6F0E8]/12 bg-[#161212] p-4 flex items-center justify-between gap-4 text-xs">
                      <div>
                        <p className="font-editorial text-lg">{PRODUCTS.find((p) => p.id === b.productId)?.name}</p>
                        <p className="text-[#BFB5A7]">
                          {b.size === "ALL" ? "All sizes" : `Size ${b.size}`} · {formatDate(b.startDate)} → {formatDate(b.endDate)} · {b.reason}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={async () => {
                          await fetch(`/api/admin/blocks?id=${encodeURIComponent(b.id)}`, { method: "DELETE" });
                          showToast("Date block released.");
                          load();
                        }}
                        className="border border-red-400/35 px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.2em] text-red-300 cursor-pointer"
                      >
                        Release
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "b2b" && (
              <div className="space-y-4">
                <h2 className="font-editorial text-3xl">B2B Partnership Enquiries ({enq.length})</h2>
                {enq.map((c) => (
                  <div key={c.id} className="border border-[#F6F0E8]/12 bg-[#161212] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-[0.6rem] uppercase tracking-[0.2em] text-[#C6A36A]">{c.enquiryRef} · {c.businessType} · {c.expectedVolume}</p>
                      <p className="font-editorial text-2xl">{c.companyName}</p>
                      <p className="text-xs text-[#BFB5A7]">{c.contactPerson} · {c.email} · {c.phone} · {c.location}</p>
                      <p className="text-xs text-[#CFC6B8] pt-1">{c.message}</p>
                    </div>
                    <select
                      value={c.status}
                      onChange={(e) => patch(`/api/b2b/enquiries/${c.id}`, { status: e.target.value }, `B2B enquiry marked ${statusLabel(e.target.value)}.`)}
                      className={SEL + " h-fit"}
                    >
                      {B2B_STATUS.map((s) => (
                        <option key={s} value={s}>{statusLabel(s)}</option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            )}

            {tab === "customers" && (
              <div className="overflow-x-auto border border-[#F6F0E8]/12 bg-[#161212]">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[#F6F0E8]/12 text-[0.6rem] uppercase tracking-[0.2em] text-[#C6A36A]">
                    <tr>
                      {["Client", "Email", "Phone", "City", "Bookings"].map((h) => (
                        <th key={h} className="p-4">{h}</th>
                      ))}
                      <th className="p-4 text-right">Rental Spend</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F6F0E8]/8">
                    {ov.customers.map((c) => (
                      <tr key={c.email}>
                        <td className="p-4 text-[#F6F0E8]">{c.name}</td>
                        <td className="p-4 text-[#BFB5A7]">{c.email}</td>
                        <td className="p-4 text-[#BFB5A7]">{c.phone}</td>
                        <td className="p-4 text-[#BFB5A7]">{c.city}</td>
                        <td className="p-4 text-[#F6F0E8]">{c.bookingsCount}</td>
                        <td className="p-4 text-right text-[#C6A36A]">{formatINR(c.totalSpent)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
