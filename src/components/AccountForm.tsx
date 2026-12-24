"use client";

import { useEffect, useState } from "react";
import { Ruler, User } from "lucide-react";
import { CITIES } from "@/lib/data";
import { useApp } from "@/lib/store";

const INPUT =
  "w-full border border-[#F6F0E8]/20 bg-[#100D0D] px-4 py-3 text-sm text-[#F6F0E8] focus:border-[#C6A36A] focus:outline-none";
const MEASURES = [
  { key: "bustOrChest", label: "Bust / Chest" },
  { key: "waist", label: "Waist" },
  { key: "hip", label: "Hip" },
  { key: "shoulder", label: "Shoulder" },
  { key: "sleeveLength", label: "Sleeve Length" },
  { key: "garmentLength", label: "Preferred Length" },
];

export default function AccountForm() {
  const { account, updateAccount } = useApp();
  const [a, setA] = useState(account);
  useEffect(() => setA(account), [account]);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        updateAccount(a);
      }}
      className="space-y-10"
    >
      <section className="border border-[#F6F0E8]/12 bg-[#161212] p-7 md:p-9 space-y-5">
        <h2 className="flex items-center gap-2 font-editorial text-2xl text-[#F6F0E8]">
          <User className="h-5 w-5 text-[#C6A36A]" />
          Contact Details
        </h2>
        <p className="text-xs text-[#BFB5A7] font-light">
          Saved locally in your browser to pre-fill reservation forms. Production authentication activates once NextAuth credentials are configured.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {(
            [
              ["Full Name", "name", "text"],
              ["Email", "email", "email"],
              ["Phone", "phone", "tel"],
            ] as const
          ).map(([label, key, type]) => (
            <div key={key} className="space-y-1.5">
              <label className="text-[0.62rem] uppercase tracking-[0.2em] text-[#C6A36A]">{label}</label>
              <input type={type} value={a[key]} onChange={(e) => setA({ ...a, [key]: e.target.value })} className={INPUT} />
            </div>
          ))}
          <div className="space-y-1.5">
            <label className="text-[0.62rem] uppercase tracking-[0.2em] text-[#C6A36A]">Preferred City</label>
            <select value={a.city} onChange={(e) => setA({ ...a, city: e.target.value })} className={INPUT}>
              {CITIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
      </section>
      <section className="border border-[#F6F0E8]/12 bg-[#161212] p-7 md:p-9 space-y-5">
        <h2 className="flex items-center gap-2 font-editorial text-2xl text-[#F6F0E8]">
          <Ruler className="h-5 w-5 text-[#C6A36A]" />
          Saved Atelier Measurements
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {MEASURES.map((f) => (
            <div key={f.key} className="space-y-1.5">
              <label className="text-[0.62rem] uppercase tracking-[0.2em] text-[#BFB5A7]">{f.label}</label>
              <input
                type="text"
                value={a.measurements[f.key] ?? ""}
                onChange={(e) => setA({ ...a, measurements: { ...a.measurements, [f.key]: e.target.value } })}
                placeholder="inches"
                className={INPUT}
              />
            </div>
          ))}
        </div>
      </section>
      <button
        type="submit"
        className="bg-[#C6A36A] px-9 py-4 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-[#100D0D] hover:bg-[#DEC292] transition-colors cursor-pointer"
      >
        Save Profile
      </button>
    </form>
  );
}
