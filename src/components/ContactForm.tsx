"use client";

import { useState } from "react";
import { ArrowRight, CircleCheck } from "lucide-react";
import { useApp } from "@/lib/store";

const FIELD =
  "border border-[#F6F0E8]/20 bg-[#161212] px-4 py-3 text-sm focus:border-[#C6A36A] focus:outline-none";

export default function ContactForm() {
  const { showToast } = useApp();
  const [f, setF] = useState({ name: "", email: "", phone: "", subject: "Styling & Rental Enquiry", message: "" });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState("");
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setF({ ...f, [k]: e.target.value });

  if (done)
    return (
      <div className="border border-[#C6A36A]/45 bg-[#161212] p-12 text-center space-y-4">
        <CircleCheck className="mx-auto h-10 w-10 text-[#C6A36A]" />
        <h2 className="font-editorial text-3xl">Message Received</h2>
        <p className="text-sm text-[#BFB5A7] font-light">
          Thank you for writing to AmazeCloset. Our concierge desk responds within one business day.
        </p>
      </div>
    );

  return (
    <form
      className="space-y-5"
      onSubmit={async (e) => {
        e.preventDefault();
        setErr("");
        setBusy(true);
        try {
          const r = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(f),
          });
          const j = await r.json();
          if (!r.ok) return setErr(j.error ?? "Could not send message.");
          setDone(true);
          showToast("Your message has reached our concierge desk.");
        } catch {
          setErr("Network error. Please try again.");
        } finally {
          setBusy(false);
        }
      }}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input required placeholder="Full Name *" value={f.name} onChange={set("name")} className={FIELD} />
        <input required type="email" placeholder="Email Address *" value={f.email} onChange={set("email")} className={FIELD} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input type="tel" placeholder="Phone (Optional)" value={f.phone} onChange={set("phone")} className={FIELD} />
        <input required placeholder="Subject *" value={f.subject} onChange={set("subject")} className={FIELD} />
      </div>
      <textarea
        required
        rows={5}
        placeholder="How can our stylists or partnerships team assist you? *"
        value={f.message}
        onChange={set("message")}
        className={"w-full " + FIELD}
      />
      {err && <p className="text-xs text-red-300">{err}</p>}
      <button
        type="submit"
        disabled={busy}
        className="inline-flex items-center gap-2 bg-[#C6A36A] px-9 py-4 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-[#100D0D] hover:bg-[#DEC292] cursor-pointer"
      >
        {busy ? "Sending..." : "Send Enquiry"}
        <ArrowRight className="h-3.5 w-3.5" />
      </button>
    </form>
  );
}
