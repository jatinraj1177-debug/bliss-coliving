"use client";

import { useState } from "react";
import { FAQS } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="max-w-3xl mx-auto divide-y divide-gray-200">
      {FAQS.map((faq, i) => (
        <div key={faq.q} className="py-5">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between text-left gap-4"
            aria-expanded={open === i}
          >
            <span className="font-semibold text-gray-900">{faq.q}</span>
            <span className={cn("text-[#C5A059] text-xl shrink-0 transition-transform duration-300", open === i && "rotate-45")}>
              +
            </span>
          </button>
          <div
            className={cn(
              "grid transition-all duration-300 ease-in-out",
              open === i ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0"
            )}
          >
            <div className="overflow-hidden">
              <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
