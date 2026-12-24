"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { FAQS } from "@/lib/data";

export default function FaqList() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="border-t border-[#100D0D]/15 divide-y divide-[#100D0D]/15">
      {FAQS.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.question} className="py-6">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex min-h-[44px] w-full items-center justify-between gap-6 text-left cursor-pointer"
            >
              <div>
                <span className="block text-[0.58rem] uppercase tracking-[0.26em] text-[#431A28] mb-1">{f.category}</span>
                <span className="font-editorial text-xl md:text-2xl text-[#100D0D]">{f.question}</span>
              </div>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#100D0D]/20 text-[#431A28]">
                {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </span>
            </button>
            {isOpen && (
              <div className="overflow-hidden ac-fade-in">
                <p className="pt-4 pr-10 text-sm font-light leading-relaxed text-[#4C4540]">{f.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
