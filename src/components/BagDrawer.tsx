"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ArrowRight, CalendarDays, ShoppingBag, Trash2, X } from "lucide-react";
import { formatDate, formatINR } from "@/lib/format";
import { useApp } from "@/lib/store";

export default function BagDrawer() {
  const { isCartOpen, closeCart, cart, removeFromCart } = useApp();

  useEffect(() => {
    if (!isCartOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeCart();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const rental = cart.reduce((s, i) => s + i.rentalPrice, 0);
  const deposit = cart.reduce((s, i) => s + i.securityDeposit, 0);
  const first = cart[0];

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div onClick={closeCart} className="ac-fade-in absolute inset-0 bg-[#100D0D]/75 backdrop-blur-sm"></div>
      <aside className="ac-slide-in relative flex h-full w-full max-w-md flex-col bg-[#100D0D] text-[#F6F0E8] border-l border-[#C6A36A]/25 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#F6F0E8]/10 px-6 py-5">
          <div>
            <p className="eyebrow text-[#C6A36A]">Rental Wardrobe</p>
            <h2 className="font-editorial text-2xl mt-0.5">Your Selected Looks ({cart.length})</h2>
          </div>
          <button
            type="button"
            aria-label="Close rental bag"
            onClick={closeCart}
            className="flex h-9 w-9 items-center justify-center border border-[#F6F0E8]/15 text-[#F6F0E8] hover:border-[#C6A36A] hover:text-[#C6A36A] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12 space-y-4">
              <ShoppingBag className="h-9 w-9 text-[#C6A36A]/50 stroke-[1.2]" aria-hidden="true" />
              <p className="font-editorial text-2xl text-[#F6F0E8]">Your rental bag is quiet</p>
              <p className="text-xs leading-relaxed text-[#BFB5A7] max-w-xs">
                Explore our bridal lehengas, heirloom sarees, and tailored sherwanis to reserve your upcoming occasion
                look.
              </p>
              <Link
                href="/collections"
                onClick={closeCart}
                className="mt-2 inline-flex items-center gap-2 border border-[#C6A36A] px-6 py-3 text-[0.65rem] uppercase tracking-[0.24em] text-[#C6A36A] hover:bg-[#C6A36A] hover:text-[#100D0D] transition-colors"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={`${item.productId}-${item.size}-${item.eventDate}`}
                className="flex gap-4 border-b border-[#F6F0E8]/10 pb-5"
              >
                <Link
                  href={`/products/${item.slug}`}
                  onClick={closeCart}
                  className="h-28 w-20 shrink-0 overflow-hidden bg-[#242020]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt={item.name} className="h-full w-full object-cover object-top" src={item.image} />
                </Link>
                <div className="flex flex-1 flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/products/${item.slug}`}
                        onClick={closeCart}
                        className="font-editorial text-lg leading-snug text-[#F6F0E8] hover:text-[#C6A36A] truncate"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        aria-label="Remove item"
                        onClick={() => removeFromCart(item.productId, item.size, item.eventDate)}
                        className="text-[#BFB5A7] hover:text-red-300 transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-[0.68rem] uppercase tracking-[0.18em] text-[#C6A36A] mt-0.5">
                      Size {item.size} • {item.durationDays} Days
                    </p>
                    <p className="flex items-center gap-1.5 text-xs text-[#BFB5A7] mt-1.5">
                      <CalendarDays className="h-3 w-3" />
                      Event: {formatDate(item.eventDate)}
                    </p>
                  </div>
                  <div className="flex items-baseline justify-between pt-2 text-xs">
                    <span className="text-[#F6F0E8] font-medium">{formatINR(item.rentalPrice)}</span>
                    <span className="text-[#BFB5A7]/80">+{formatINR(item.securityDeposit)} deposit</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && first && (
          <div className="border-t border-[#C6A36A]/25 bg-[#171313] px-6 py-6 space-y-4">
            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-[#BFB5A7]">
                <span>Rental Fee Subtotal</span>
                <span className="text-[#F6F0E8]">{formatINR(rental)}</span>
              </div>
              <div className="flex justify-between text-[#BFB5A7]">
                <span>Refundable Security Deposit</span>
                <span className="text-[#F6F0E8]">{formatINR(deposit)}</span>
              </div>
              <div className="flex justify-between border-t border-[#F6F0E8]/10 pt-3 text-sm font-medium">
                <span className="font-editorial text-lg">Estimated Total</span>
                <span className="text-[#C6A36A]">{formatINR(rental + deposit)}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/cart"
                onClick={closeCart}
                className="flex items-center justify-center border border-[#F6F0E8]/25 py-3 text-[0.62rem] uppercase tracking-[0.22em] text-[#F6F0E8] hover:border-[#C6A36A] transition-colors"
              >
                View Bag
              </Link>
              <Link
                href={`/booking?product=${first.slug}&size=${first.size}&date=${first.eventDate}&duration=${first.durationDays}`}
                onClick={closeCart}
                className="flex items-center justify-center gap-2 bg-[#C6A36A] py-3 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-[#100D0D] hover:bg-[#DEC292] transition-colors"
              >
                Book Now
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
