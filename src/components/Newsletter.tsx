"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useApp } from "@/lib/store";

export default function Newsletter() {
  const { showToast } = useApp();
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <form
      className="mx-auto flex max-w-lg flex-col sm:flex-row gap-3 pt-2"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        try {
          const r = await fetch("/api/newsletter", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
          });
          if (r.ok) {
            setEmail("");
            showToast("Welcome to the AmazeCloset private journal.");
          } else showToast((await r.json()).error ?? "Could not subscribe.", "error");
        } catch {
          showToast("Network error. Please try again.", "error");
        } finally {
          setBusy(false);
        }
      }}
    >
      <input
        type="email"
        required
        placeholder="Enter your email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="flex-1 min-h-[48px] border border-[#F6F0E8]/20 bg-[#100D0D] px-5 py-3.5 text-sm text-[#F6F0E8] placeholder:text-[#BFB5A7]/60 focus:border-[#C6A36A] focus:outline-none"
      />
      <button
        type="submit"
        disabled={busy}
        className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#C6A36A] px-7 py-3.5 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-[#100D0D] hover:bg-[#DEC292] transition-colors disabled:opacity-60 cursor-pointer"
      >
        {busy ? "Subscribing..." : "Subscribe"}
        <ArrowRight className="h-3.5 w-3.5" />
      </button>
    </form>
  );
}
