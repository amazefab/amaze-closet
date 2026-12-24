import type { Product } from "./products";

export const formatINR = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

export const cn = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(" ");

const iso = (d: Date) => d.toISOString().slice(0, 10);

/** ISO date `days` from today (UTC, like the live site). */
export const daysFromToday = (days: number) => {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + days);
  return iso(d);
};

export const rentalPrice = (p: Product, days: number) =>
  days === 5 ? p.rentalPrice5Day : days === 7 ? p.rentalPrice7Day : p.rentalPrice3Day;

/** Rental window: one day before the event, running for `days` days. */
export function rentalWindow(eventDate: string, days: number) {
  const [y, m, d] = eventDate.split("-").map(Number);
  const start = new Date(Date.UTC(y, m - 1, d));
  start.setUTCDate(start.getUTCDate() - 1);
  const end = new Date(start);
  end.setUTCDate(end.getUTCDate() + (days - 1));
  return { rentalStartDate: iso(start), rentalEndDate: iso(end) };
}

export const formatDate = (isoDate: string) => {
  if (!isoDate) return "";
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
};

/** "PENDING_PAYMENT" -> "Pending Payment" */
export const statusLabel = (s: string) => s.replaceAll("_", " ").toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
