"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronLeft,
  CircleAlert,
  CircleCheck,
  CreditCard,
  ShieldCheck,
} from "lucide-react";
import type { Booking, Availability } from "@/lib/bookings";
import { OCCASIONS } from "@/lib/catalog";
import { CITIES } from "@/lib/data";
import { daysFromToday, formatDate, formatINR, rentalPrice, rentalWindow } from "@/lib/format";
import type { Product } from "@/lib/products";
import { useApp } from "@/lib/store";

const STEPS = ["Outfit", "Dates", "Size & Fit", "Guest Details", "Review", "Confirmed"];
const INPUT =
  "w-full border border-[#F6F0E8]/20 bg-[#100D0D] px-4 py-3 text-sm text-[#F6F0E8] focus:border-[#C6A36A] focus:outline-none";
const LABEL = "text-[0.62rem] uppercase tracking-[0.2em]";
const MEASURES = [
  { key: "bustOrChest", label: "Bust / Chest (inches)" },
  { key: "waist", label: "Waist (inches)" },
  { key: "hip", label: "Hip (inches)" },
  { key: "garmentLength", label: "Preferred Length (inches)" },
  { key: "heelHeight", label: "Heel Height (if applicable)" },
];
const PAYMENTS = [
  { id: "RAZORPAY_DEMO", label: "Razorpay Checkout (Demo)" },
  { id: "UPI_DEMO", label: "UPI Transfer (Demo)" },
  { id: "CARD_DEMO", label: "Credit / Debit Card (Demo)" },
  { id: "PAY_AT_SHOWROOM", label: "Pay at Showroom Fitting" },
];

export default function BookingWizard({
  products,
  initialSlug,
  initialSize,
  initialDate,
  initialDuration,
}: {
  products: Product[];
  initialSlug?: string;
  initialSize?: string;
  initialDate?: string;
  initialDuration?: number;
}) {
  const { account, clearCart, showToast } = useApp();
  const first = products.find((p) => p.slug === initialSlug) ?? products[0];
  const [step, setStep] = useState(0);
  const [pid, setPid] = useState(first?.id ?? "");
  const [size, setSize] = useState(initialSize || first?.sizes[0]?.size || "M");
  const [days, setDays] = useState(initialDuration === 5 ? 5 : initialDuration === 7 ? 7 : 3);
  const [date, setDate] = useState(initialDate || daysFromToday(10));
  const [occasion, setOccasion] = useState("Wedding");
  const [avail, setAvail] = useState<Availability & { checking: boolean }>({ checking: false, available: true });
  const [m, setM] = useState<Record<string, string>>({
    bustOrChest: "", waist: "", hip: "", garmentLength: "", heelHeight: "", notes: "",
  });
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Mumbai");
  const [delivery, setDelivery] = useState("DOORSTEP");
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("RAZORPAY_DEMO");
  const [agree, setAgree] = useState(true);
  const [special, setSpecial] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [done, setDone] = useState<Booking | null>(null);

  // Saved account details prefill after the browser state loads.
  useEffect(() => {
    setName((v) => v || account.name || "");
    setEmail((v) => v || account.email || "");
    setPhone((v) => v || account.phone || "");
    setCity(account.city || "Mumbai");
    setM((v) => ({ ...v, ...Object.fromEntries(Object.entries(account.measurements ?? {}).filter(([, x]) => x)) }));
  }, [account]);

  const product = products.find((p) => p.id === pid) ?? products[0];

  useEffect(() => {
    if (product && !product.sizes.some((s) => s.size === size)) setSize(product.sizes[0]?.size ?? "M");
  }, [product, size]);

  useEffect(() => {
    if (!pid || !size || !date) return;
    let off = false;
    setAvail((a) => ({ ...a, checking: true }));
    (async () => {
      try {
        const r = await fetch(
          `/api/availability?productId=${encodeURIComponent(pid)}&size=${encodeURIComponent(size)}&eventDate=${encodeURIComponent(date)}&durationDays=${days}`,
        );
        const j = await r.json();
        if (!off) setAvail({ checking: false, available: !!j.available, remainingUnits: j.remainingUnits, conflictReason: j.conflictReason });
      } catch {
        if (!off) setAvail({ checking: false, available: false });
      }
    })();
    return () => {
      off = true;
    };
  }, [pid, size, date, days]);

  if (!product) {
    return <div className="min-h-screen bg-[#100D0D] text-[#F6F0E8] flex items-center justify-center">No outfits available to book right now.</div>;
  }
  const rental = rentalPrice(product, days);
  const deposit = product.securityDeposit;
  const total = rental + deposit;
  const win = rentalWindow(date, days);

  const next = () => {
    if (step === 1 && !avail.available) return showToast("Please pick an open date or size before continuing.", "error");
    if (step === 3 && !(name.trim() && email.includes("@") && phone.length >= 8))
      return showToast("Please complete your name, email, and phone number.", "error");
    setStep((s) => s + 1);
  };

  const confirm = async () => {
    setErr("");
    if (!agree) return setErr("Please acknowledge the rental policy & deposit terms.");
    setBusy(true);
    try {
      const r = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id, customerName: name, customerEmail: email, customerPhone: phone, size,
          eventDate: date, durationDays: days, deliveryMethod: delivery,
          deliveryAddress: delivery === "DOORSTEP" ? address : undefined, city, occasion,
          paymentMethod: payment, measurements: m, notes: special,
        }),
      });
      const j = await r.json();
      if (!r.ok) return setErr(j.error ?? "Could not complete reservation.");
      setDone(j.booking);
      clearCart();
      setStep(5);
      showToast(`Reservation ${j.booking.bookingRef} confirmed!`);
    } catch {
      setErr("Network error while creating reservation.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#100D0D] text-[#F6F0E8] pt-28 pb-24">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <header className="mb-10 pb-8 border-b border-[#C6A36A]/20">
          <p className="eyebrow text-[#C6A36A] mb-2">Reservation Atelier</p>
          <h1 className="font-editorial text-4xl md:text-6xl font-light">
            Reserve Your <span className="italic text-[#DEC292]">Look</span>
          </h1>
          <p className="mt-3 text-xs md:text-sm text-[#BFB5A7] font-light">
            Live calendar conflict prevention, transparent refundable deposit, and non-destructive custom alteration support.
          </p>
        </header>

        <div className="mb-12 flex items-center justify-between gap-2 overflow-x-auto no-scrollbar pb-2">
          {STEPS.map((s, i) => {
            const past = step > i;
            const cur = step === i;
            return (
              <div key={s} className="flex items-center gap-3 shrink-0">
                <div
                  className={`flex h-7 w-7 items-center justify-center rounded-full border text-[0.65rem] ${
                    past ? "border-[#C6A36A] bg-[#C6A36A] text-[#100D0D]" : cur ? "border-[#C6A36A] text-[#C6A36A]" : "border-[#F6F0E8]/20 text-[#BFB5A7]"
                  }`}
                >
                  {past ? <Check className="h-3.5 w-3.5" /> : i + 1}
                </div>
                <span className={`text-[0.62rem] uppercase tracking-[0.2em] ${cur ? "text-[#C6A36A]" : "text-[#BFB5A7]"}`}>{s}</span>
                {i < STEPS.length - 1 && <span className="hidden sm:block h-px w-8 md:w-14 bg-[#F6F0E8]/15"></span>}
              </div>
            );
          })}
        </div>

        {step === 5 && done ? (
          <div className="mx-auto max-w-2xl border border-[#C6A36A]/45 bg-[#181414] p-8 md:p-12 text-center space-y-6">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#C6A36A] bg-[#C6A36A]/15 text-[#C6A36A]">
              <CircleCheck className="h-7 w-7" />
            </div>
            <p className="eyebrow text-[#C6A36A]">Reservation Confirmed</p>
            <h2 className="font-editorial text-4xl md:text-5xl font-light text-[#F6F0E8]">Your Masterpiece Awaits</h2>
            <p className="text-sm text-[#BFB5A7] font-light">
              Booking Reference: <span className="text-[#C6A36A] font-medium tracking-wider">{done.bookingRef}</span>
            </p>
            <div className="border-y border-[#F6F0E8]/12 py-6 text-left grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <p className="text-[#BFB5A7] uppercase tracking-[0.18em]">Outfit</p>
                <p className="text-[#F6F0E8] mt-1 font-editorial text-xl">{done.productName}</p>
              </div>
              <div>
                <p className="text-[#BFB5A7] uppercase tracking-[0.18em]">Event Date</p>
                <p className="text-[#F6F0E8] mt-1">{formatDate(done.eventDate)} (Size {done.size})</p>
              </div>
              <div>
                <p className="text-[#BFB5A7] uppercase tracking-[0.18em]">Rental Window</p>
                <p className="text-[#F6F0E8] mt-1">{formatDate(done.rentalStartDate)} → {formatDate(done.rentalEndDate)}</p>
              </div>
              <div>
                <p className="text-[#BFB5A7] uppercase tracking-[0.18em]">Total Recorded</p>
                <p className="text-[#C6A36A] mt-1 font-medium">{formatINR(done.totalAmount)} ({done.paymentStatus})</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
              <Link href="/bookings" className="bg-[#C6A36A] px-7 py-3.5 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-[#100D0D] hover:bg-[#DEC292]">
                View My Bookings
              </Link>
              <Link href="/collections" className="border border-[#F6F0E8]/25 px-7 py-3.5 text-[0.68rem] uppercase tracking-[0.22em] text-[#F6F0E8] hover:border-[#C6A36A]">
                Continue Browsing
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 border border-[#F6F0E8]/12 bg-[#161212] p-6 md:p-10 space-y-8">
              {step === 0 && (
                <div className="space-y-6">
                  <div>
                    <p className="eyebrow text-[#C6A36A]">Step 1</p>
                    <h2 className="font-editorial text-3xl mt-1">Select Your Outfit</h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[520px] overflow-y-auto pr-2">
                    {products.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPid(p.id)}
                        className={`flex gap-4 border p-3 text-left transition-all cursor-pointer ${
                          p.id === pid ? "border-[#C6A36A] bg-[#C6A36A]/10" : "border-[#F6F0E8]/12 hover:border-[#C6A36A]/50"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.images[0]} alt={p.name} className="h-24 w-16 object-cover object-top shrink-0" />
                        <div className="min-w-0">
                          <p className="text-[0.6rem] uppercase tracking-[0.2em] text-[#C6A36A]">{p.category}</p>
                          <p className="font-editorial text-lg leading-snug text-[#F6F0E8] truncate">{p.name}</p>
                          <p className="text-xs text-[#BFB5A7] mt-1">{formatINR(p.rentalPrice3Day)} / 3 days</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <p className="eyebrow text-[#C6A36A]">Steps 2–4</p>
                    <h2 className="font-editorial text-3xl mt-1">Event Date, Availability & Duration</h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className={`flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.22em] text-[#C6A36A]`}>
                        <CalendarDays className="h-3.5 w-3.5" /> Event Date
                      </label>
                      <input type="date" min={daysFromToday(product.deliveryLeadDays)} value={date} onChange={(e) => setDate(e.target.value)} className={INPUT + " [color-scheme:dark]"} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[0.65rem] uppercase tracking-[0.22em] text-[#C6A36A] block">Occasion</label>
                      <select value={occasion} onChange={(e) => setOccasion(e.target.value)} className={INPUT}>
                        {OCCASIONS.map((o) => (
                          <option key={o} value={o}>{o}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2.5">
                    <p className="text-[0.65rem] uppercase tracking-[0.22em] text-[#C6A36A]">Select Rental Duration</p>
                    <div className="grid grid-cols-3 gap-3">
                      {[3, 5, 7].map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setDays(d)}
                          className={`border p-4 text-center cursor-pointer transition-colors ${
                            days === d ? "border-[#C6A36A] bg-[#C6A36A]/15 text-[#F6F0E8]" : "border-[#F6F0E8]/15 text-[#BFB5A7] hover:border-[#C6A36A]/50"
                          }`}
                        >
                          <p className="text-sm font-medium">{d} Days</p>
                          <p className="text-xs text-[#C6A36A] mt-1">{formatINR(rentalPrice(product, d))}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2.5">
                    <p className="text-[0.65rem] uppercase tracking-[0.22em] text-[#C6A36A]">Select Size (to check live calendar)</p>
                    <div className="flex flex-wrap gap-2">
                      {product.sizes.map((s) => (
                        <button
                          key={s.size}
                          type="button"
                          onClick={() => setSize(s.size)}
                          className={`border px-4 py-2 text-xs uppercase cursor-pointer ${
                            size === s.size ? "border-[#C6A36A] bg-[#C6A36A] text-[#100D0D] font-medium" : "border-[#F6F0E8]/20 text-[#F6F0E8]"
                          }`}
                        >
                          {s.size}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div
                    className={`border p-4 text-xs flex items-start gap-2.5 ${
                      avail.available ? "border-emerald-400/35 bg-emerald-950/25 text-emerald-200" : "border-red-400/40 bg-red-950/30 text-red-200"
                    }`}
                  >
                    {avail.available ? <CircleCheck className="h-4 w-4 shrink-0 mt-0.5" /> : <CircleAlert className="h-4 w-4 shrink-0 mt-0.5" />}
                    <div>
                      {avail.checking ? (
                        <span>Checking calendar conflicts...</span>
                      ) : avail.available ? (
                        <span>
                          Confirmed open for Size {size} from {formatDate(win.rentalStartDate)} to {formatDate(win.rentalEndDate)} ({avail.remainingUnits ?? 1} unit available).
                        </span>
                      ) : (
                        <span>{avail.conflictReason}</span>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <p className="eyebrow text-[#C6A36A]">Steps 5–6</p>
                    <h2 className="font-editorial text-3xl mt-1">Size & Optional Measurements</h2>
                    <p className="text-xs text-[#BFB5A7] mt-1 font-light">
                      Leave fields blank if you prefer standard Size {size} measurements. All atelier adjustments are temporary and fabric-safe.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {MEASURES.map((f) => (
                      <div key={f.key} className="space-y-1.5">
                        <label className={LABEL + " text-[#BFB5A7]"}>{f.label}</label>
                        <input type="text" value={m[f.key] ?? ""} onChange={(e) => setM((v) => ({ ...v, [f.key]: e.target.value }))} placeholder="e.g. 34" className={INPUT} />
                      </div>
                    ))}
                  </div>
                  <div className="space-y-1.5">
                    <label className={LABEL + " text-[#BFB5A7]"}>Fitting / Styling Notes</label>
                    <textarea rows={3} value={m.notes ?? ""} onChange={(e) => setM((v) => ({ ...v, notes: e.target.value }))} placeholder="Any blouse neckline, sleeve, or draping preference..." className={INPUT} />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <p className="eyebrow text-[#C6A36A]">Step 7</p>
                    <h2 className="font-editorial text-3xl mt-1">Client Details & Delivery</h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className={LABEL + " text-[#C6A36A]"}>Full Name *</label>
                      <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" className={INPUT} />
                    </div>
                    <div className="space-y-1.5">
                      <label className={LABEL + " text-[#C6A36A]"}>Email Address *</label>
                      <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={INPUT} />
                    </div>
                    <div className="space-y-1.5">
                      <label className={LABEL + " text-[#C6A36A]"}>Phone / WhatsApp *</label>
                      <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98765 43210" className={INPUT} />
                    </div>
                    <div className="space-y-1.5">
                      <label className={LABEL + " text-[#C6A36A]"}>City *</label>
                      <select value={city} onChange={(e) => setCity(e.target.value)} className={INPUT}>
                        {CITIES.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {["DOORSTEP", "SHOWROOM_PICKUP"].map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setDelivery(d)}
                        className={`border p-4 text-left cursor-pointer ${delivery === d ? "border-[#C6A36A] bg-[#C6A36A]/12" : "border-[#F6F0E8]/15"}`}
                      >
                        <p className="text-xs uppercase tracking-[0.2em] text-[#F6F0E8]">
                          {d === "DOORSTEP" ? "Doorstep Delivery" : "Showroom Fitting & Pickup"}
                        </p>
                        <p className="text-[0.7rem] text-[#BFB5A7] mt-1 font-light">
                          {d === "DOORSTEP" ? "Dispatched in archival garment vault prior to event." : "Private fitting & collection by appointment."}
                        </p>
                      </button>
                    ))}
                  </div>
                  {delivery === "DOORSTEP" && (
                    <div className="space-y-1.5">
                      <label className={LABEL + " text-[#BFB5A7]"}>Delivery Address</label>
                      <textarea rows={2} value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Street, apartment, landmark, pincode" className={INPUT} />
                    </div>
                  )}
                  <div className="space-y-1.5">
                    <label className={LABEL + " text-[#BFB5A7]"}>Special Requests</label>
                    <input type="text" value={special} onChange={(e) => setSpecial(e.target.value)} placeholder="Optional note for our concierge team" className={INPUT} />
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-6">
                  <div>
                    <p className="eyebrow text-[#C6A36A]">Steps 8–9</p>
                    <h2 className="font-editorial text-3xl mt-1">Review Charges & Payment</h2>
                  </div>
                  <div className="border border-[#C6A36A]/30 bg-[#100D0D] p-5 space-y-2.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-[#BFB5A7]">{product.name} ({days} Days, Size {size})</span>
                      <span className="text-[#F6F0E8]">{formatINR(rental)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#BFB5A7]">Refundable Security Deposit</span>
                      <span className="text-[#F6F0E8]">{formatINR(deposit)}</span>
                    </div>
                    <div className="flex justify-between border-t border-[#F6F0E8]/12 pt-3 text-base">
                      <span className="font-editorial text-xl">Total Payable</span>
                      <span className="text-[#C6A36A] font-medium">{formatINR(total)}</span>
                    </div>
                  </div>
                  <div className="space-y-2.5">
                    <p className="flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.22em] text-[#C6A36A]">
                      <CreditCard className="h-3.5 w-3.5" />
                      Payment Method (Demo Mode — Razorpay Ready)
                    </p>
                    <p className="text-[0.7rem] text-[#BFB5A7] font-light">
                      Live Razorpay gateway activates automatically once <code className="text-[#C6A36A]">RAZORPAY_KEY_ID</code> and{" "}
                      <code className="text-[#C6A36A]">RAZORPAY_KEY_SECRET</code> are supplied in <code className="text-[#C6A36A]">.env.local</code>.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      {PAYMENTS.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setPayment(p.id)}
                          className={`border px-4 py-3 text-left text-xs uppercase tracking-[0.16em] cursor-pointer ${
                            payment === p.id ? "border-[#C6A36A] bg-[#C6A36A]/15 text-[#F6F0E8]" : "border-[#F6F0E8]/15 text-[#BFB5A7]"
                          }`}
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <label className="flex items-start gap-3 text-xs text-[#BFB5A7] cursor-pointer">
                    <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 accent-[#C6A36A]" />
                    <span>
                      I acknowledge the{" "}
                      <Link href="/policies/rental" className="text-[#C6A36A] underline">Rental Policy</Link>, cancellation window, and refundable security deposit inspection terms.
                    </span>
                  </label>
                  {err && (
                    <div className="border border-red-400/40 bg-red-950/30 p-3.5 text-xs text-red-200 flex items-center gap-2">
                      <CircleAlert className="h-4 w-4 shrink-0" />
                      {err}
                    </div>
                  )}
                </div>
              )}

              <div className="flex items-center justify-between pt-6 border-t border-[#F6F0E8]/10">
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  disabled={step === 0}
                  className="inline-flex items-center gap-2 border border-[#F6F0E8]/20 px-5 py-3 text-[0.65rem] uppercase tracking-[0.2em] text-[#F6F0E8] disabled:opacity-30 cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Back
                </button>
                {step < 4 ? (
                  <button
                    type="button"
                    onClick={next}
                    className="inline-flex items-center gap-2 bg-[#C6A36A] px-7 py-3 text-[0.65rem] font-medium uppercase tracking-[0.22em] text-[#100D0D] hover:bg-[#DEC292] cursor-pointer"
                  >
                    Continue
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={confirm}
                    disabled={busy || !avail.available}
                    className="inline-flex items-center gap-2 bg-[#C6A36A] px-8 py-3.5 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-[#100D0D] hover:bg-[#DEC292] disabled:opacity-50 cursor-pointer"
                  >
                    {busy ? "Confirming..." : "Confirm Reservation"}
                    <Check className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-24 border border-[#C6A36A]/25 bg-[#161212] p-6 space-y-5">
                <p className="eyebrow text-[#C6A36A]">Booking Summary</p>
                <div className="flex gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={product.images[0]} alt={product.name} className="h-28 w-20 object-cover object-top shrink-0" />
                  <div className="space-y-1">
                    <p className="text-[0.6rem] uppercase tracking-[0.2em] text-[#C6A36A]">{product.category}</p>
                    <p className="font-editorial text-xl leading-snug text-[#F6F0E8]">{product.name}</p>
                    <p className="text-xs text-[#BFB5A7]">Size {size} • {days} Days</p>
                    <p className="text-xs text-[#BFB5A7]">{formatDate(date)}</p>
                  </div>
                </div>
                <div className="space-y-2 border-t border-[#F6F0E8]/10 pt-4 text-xs">
                  <div className="flex justify-between text-[#BFB5A7]">
                    <span>Rental Charge</span>
                    <span className="text-[#F6F0E8]">{formatINR(rental)}</span>
                  </div>
                  <div className="flex justify-between text-[#BFB5A7]">
                    <span>Refundable Deposit</span>
                    <span className="text-[#F6F0E8]">{formatINR(deposit)}</span>
                  </div>
                  <div className="flex justify-between border-t border-[#F6F0E8]/10 pt-3 text-sm font-medium">
                    <span>Estimated Total</span>
                    <span className="text-[#C6A36A]">{formatINR(total)}</span>
                  </div>
                </div>
                <p className="flex items-start gap-2 text-[0.68rem] text-[#BFB5A7] leading-relaxed">
                  <ShieldCheck className="h-4 w-4 text-[#C6A36A] shrink-0 mt-0.5" />
                  Includes professional dry cleaning, steaming, and non-destructive fit refinement.
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
