"use client";

import Link from "next/link";
import { useEffect } from "react";
import { NAV_LINKS, CONTACT } from "@/lib/data";
import { whatsappLink, cn } from "@/lib/utils";

type MobileMenuProps = { open: boolean; onClose: () => void };

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div
      className={cn(
        "fixed inset-0 z-[60] lg:hidden transition-all duration-300",
        open ? "pointer-events-auto" : "pointer-events-none"
      )}
    >
      <div
        onClick={onClose}
        className={cn("absolute inset-0 bg-black/60 transition-opacity duration-300", open ? "opacity-100" : "opacity-0")}
      />
      <div
        className={cn(
          "absolute top-0 right-0 h-full w-[80%] max-w-sm bg-[#0B132B] px-8 py-8 flex flex-col transition-transform duration-300 ease-out",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between mb-12">
          <span className="font-serif text-xl font-bold text-white">
            BLISS <span className="text-[#C5A059]">COLIVING</span>
          </span>
          <button aria-label="Close menu" onClick={onClose} className="text-white text-2xl">
            ✕
          </button>
        </div>

        <nav className="flex flex-col gap-6 mb-12">
          {NAV_LINKS.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              style={{ transitionDelay: open ? `${i * 60}ms` : "0ms" }}
              className={cn(
                "text-2xl font-serif text-white hover:text-[#C5A059] transition-all duration-300",
                open ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-3">
          <Link
            href={whatsappLink(CONTACT.whatsapp, "Hi, I'd like to know more about Bliss Coliving.")}
            target="_blank"
            onClick={onClose}
            className="text-center px-5 py-3 rounded border border-white/30 text-white hover:border-[#C5A059] hover:text-[#C5A059] transition-colors"
          >
            WhatsApp Us
          </Link>
          <Link
            href="/reservations"
            onClick={onClose}
            className="text-center px-5 py-3 rounded bg-[#C5A059] text-white font-semibold hover:bg-white hover:text-gray-900 transition-colors"
          >
            Book Room
          </Link>
        </div>
      </div>
    </div>
  );
}
