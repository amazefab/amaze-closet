"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { CalendarDays, Search } from "lucide-react";
import type { Booking } from "@/lib/bookings";
import { formatDate, formatINR, statusLabel } from "@/lib/format";
import { useApp } from "@/lib/store";

export default function BookingsList() {
  const { showToast } = useApp();
  const [rows, setRows] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const url = email.trim() ? `/api/bookings?email=${encodeURIComponent(email.trim())}` : "/api/bookings";
      setRows((await (await fetch(url)).json()).bookings ?? []);
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  const filter = async () => {
    setLoading(true);
    try {
      const url = email.trim() ? `/api/bookings?email=${encodeURIComponent(email.trim())}` : "/api/bookings";
      setRows((await (await fetch(url)).json()).bookings ?? []);
    } finally {
      setLoading(false);
    }
  };

  const cancel = async (id: string) => {
    const r = await fetch(`/api/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookingStatus: "CANCELLED", cancellationNote: "Cancelled by client via My Bookings portal." }),
    });
    if (r.ok) {
      showToast("Reservation cancelled and dates released.");
      filter();
    }
  };

  return (
    <div className="min-h-screen bg-[#100D0D] text-[#F6F0E8] pt-28 pb-24">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <header className="pb-10 border-b border-[#C6A36A]/20 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-[#C6A36A] mb-2">Reservation History</p>
            <h1 className="font-editorial text-4xl md:text-6xl font-light">
              My <span className="italic text-[#DEC292]">Bookings</span>
            </h1>
          </div>
          <div className="flex gap-2 max-w-sm w-full">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#C6A36A]" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Filter by booking email..."
                className="w-full border border-[#F6F0E8]/20 bg-[#181414] pl-9 pr-3 py-2.5 text-xs text-[#F6F0E8] focus:border-[#C6A36A] focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={filter}
              className="border border-[#C6A36A] px-4 py-2.5 text-[0.62rem] uppercase tracking-[0.2em] text-[#C6A36A] hover:bg-[#C6A36A] hover:text-[#100D0D] cursor-pointer"
            >
              Filter
            </button>
          </div>
        </header>

        {loading ? (
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div key={i} className="h-36 bg-[#181414] animate-pulse"></div>
            ))}
          </div>
        ) : rows.length === 0 ? (
          <div className="border border-[#F6F0E8]/12 bg-[#161212] p-14 text-center space-y-4">
            <p className="font-editorial text-3xl">No bookings found</p>
            <Link
              href="/booking"
              className="inline-block bg-[#C6A36A] px-7 py-3 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-[#100D0D]"
            >
              Reserve a Look
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            {rows.map((b) => (
              <div
                key={b.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 border border-[#F6F0E8]/12 bg-[#161212] p-5 md:p-6 items-center"
              >
                <div className="md:col-span-2">
                  <Link href={`/products/${b.productSlug}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={b.productImage} alt={b.productName} className="h-32 w-24 object-cover object-top" />
                  </Link>
                </div>
                <div className="md:col-span-5 space-y-1.5">
                  <p className="text-[0.6rem] uppercase tracking-[0.22em] text-[#C6A36A]">Ref: {b.bookingRef}</p>
                  <Link href={`/products/${b.productSlug}`} className="font-editorial text-2xl text-[#F6F0E8] hover:text-[#DEC292]">
                    {b.productName}
                  </Link>
                  <p className="text-xs text-[#BFB5A7]">
                    {b.customerName} · Size {b.size} · {b.durationDays} Days
                  </p>
                  <p className="flex items-center gap-1.5 text-xs text-[#BFB5A7]">
                    <CalendarDays className="h-3.5 w-3.5 text-[#C6A36A]" />
                    Event: {formatDate(b.eventDate)} ({formatDate(b.rentalStartDate)} → {formatDate(b.rentalEndDate)})
                  </p>
                </div>
                <div className="md:col-span-3 space-y-1 text-xs">
                  <span className="inline-block border border-[#C6A36A]/45 px-2.5 py-1 text-[0.58rem] uppercase tracking-[0.2em] text-[#C6A36A]">
                    {statusLabel(b.bookingStatus)}
                  </span>
                  <p className="text-[#F6F0E8] pt-1 font-medium">
                    {formatINR(b.totalAmount)}{" "}
                    <span className="text-[#BFB5A7] font-light">({statusLabel(b.paymentStatus)})</span>
                  </p>
                  <p className="text-[#BFB5A7]">Deposit: {formatINR(b.securityDeposit)}</p>
                </div>
                <div className="md:col-span-2 flex md:justify-end">
                  {b.bookingStatus !== "CANCELLED" && b.bookingStatus !== "COMPLETED" && (
                    <button
                      type="button"
                      onClick={() => cancel(b.id)}
                      className="border border-red-400/35 px-4 py-2 text-[0.6rem] uppercase tracking-[0.2em] text-red-300 hover:bg-red-950/50 cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
