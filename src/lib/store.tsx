"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { CircleCheck, CircleX } from "lucide-react";

export type CartItem = {
  productId: string;
  slug: string;
  name: string;
  designer: string;
  image: string;
  category: string;
  size: string;
  eventDate: string;
  durationDays: number;
  rentalPrice: number;
  securityDeposit: number;
};

export type Account = {
  name: string;
  email: string;
  phone: string;
  city: string;
  measurements: Record<string, string>;
};

type Toast = { id: number; message: string; variant: "gold" | "error" };

type AppState = {
  cart: CartItem[];
  wishlist: string[];
  isCartOpen: boolean;
  isMenuOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  openMenu: () => void;
  closeMenu: () => void;
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string, size: string, eventDate: string) => void;
  clearCart: () => void;
  toggleWishlist: (id: string, name?: string) => void;
  isWishlisted: (id: string) => boolean;
  account: Account;
  updateAccount: (a: Account) => void;
  showToast: (message: string, variant?: "gold" | "error") => void;
};

const EMPTY_ACCOUNT: Account = { name: "", email: "", phone: "", city: "Mumbai", measurements: {} };
const Ctx = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [account, setAccount] = useState<Account>(EMPTY_ACCOUNT);
  const [isCartOpen, setCartOpen] = useState(false);
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    try {
      const c = localStorage.getItem("ac_cart");
      const w = localStorage.getItem("ac_wishlist");
      const a = localStorage.getItem("ac_account");
      if (c) setCart(JSON.parse(c));
      if (w) setWishlist(JSON.parse(w));
      if (a) setAccount({ ...EMPTY_ACCOUNT, ...JSON.parse(a) });
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem("ac_cart", JSON.stringify(cart));
  }, [cart, ready]);
  useEffect(() => {
    if (ready) localStorage.setItem("ac_wishlist", JSON.stringify(wishlist));
  }, [wishlist, ready]);
  useEffect(() => {
    if (ready) localStorage.setItem("ac_account", JSON.stringify(account));
  }, [account, ready]);

  const showToast = useCallback((message: string, variant: "gold" | "error" = "gold") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, variant }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3400);
  }, []);

  const addToCart = useCallback(
    (item: CartItem) => {
      setCart((cur) => {
        const i = cur.findIndex(
          (x) => x.productId === item.productId && x.size === item.size && x.eventDate === item.eventDate,
        );
        if (i >= 0) {
          const next = [...cur];
          next[i] = item;
          return next;
        }
        return [item, ...cur];
      });
      setCartOpen(true);
      showToast(`${item.name} added to your rental bag.`);
    },
    [showToast],
  );

  const removeFromCart = useCallback(
    (productId: string, size: string, eventDate: string) => {
      setCart((cur) => cur.filter((x) => x.productId !== productId || x.size !== size || x.eventDate !== eventDate));
      showToast("Removed from rental bag.");
    },
    [showToast],
  );

  const toggleWishlist = useCallback(
    (id: string, name?: string) => {
      const saved = wishlist.includes(id);
      setWishlist(saved ? wishlist.filter((x) => x !== id) : [id, ...wishlist]);
      if (saved) showToast(name ? `Removed ${name} from wishlist.` : "Removed from wishlist.");
      else showToast(name ? `Saved ${name} to your wishlist.` : "Saved to your wishlist.");
    },
    [wishlist, showToast],
  );

  const value: AppState = {
    cart,
    wishlist,
    isCartOpen,
    isMenuOpen,
    openCart: () => setCartOpen(true),
    closeCart: () => setCartOpen(false),
    openMenu: () => setMenuOpen(true),
    closeMenu: () => setMenuOpen(false),
    addToCart,
    removeFromCart,
    clearCart: () => setCart([]),
    toggleWishlist,
    isWishlisted: (id) => wishlist.includes(id),
    account,
    updateAccount: (a) => {
      setAccount(a);
      showToast("Profile & measurements saved.");
    },
    showToast,
  };

  return (
    <Ctx.Provider value={value}>
      {children}
      <div aria-live="polite" className="fixed bottom-6 right-6 z-[120] flex flex-col gap-3 max-w-sm pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-center gap-3 border px-4 py-3 text-xs tracking-wide shadow-2xl backdrop-blur-md transition-all ${
              t.variant === "error"
                ? "border-red-400/40 bg-[#2C1019]/95 text-[#F6F0E8]"
                : "border-[#C6A36A]/45 bg-[#100D0D]/95 text-[#F6F0E8]"
            }`}
          >
            {t.variant === "error" ? (
              <CircleX className="h-3.5 w-3.5 text-red-300 shrink-0" />
            ) : (
              <CircleCheck className="h-3.5 w-3.5 text-[#C6A36A] shrink-0" />
            )}
            <span className="leading-snug">{t.message}</span>
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}

export function useApp() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useApp must be used inside AppProvider");
  return v;
}
