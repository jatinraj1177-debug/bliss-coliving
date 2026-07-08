import Link from "next/link";
import { NAV_LINKS, CONTACT } from "@/lib/data";
import { whatsappLink } from "@/lib/utils";

export default function Footer() {
  return (
    <footer className="bg-[#0B132B] text-gray-400 pt-20 pb-8 border-t-4 border-[#C5A059]">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div>
          <div className="font-serif text-2xl font-bold text-white mb-4">
            BLISS <span className="text-[#C5A059]">COLIVING</span>
          </div>
          <p className="text-sm leading-relaxed">
            A premium co-living residence near Bagmane Tech Park, Mahadevapura — crafted for professionals who
            expect more from where they live.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold uppercase text-sm tracking-wide mb-5">Explore</h4>
          <ul className="space-y-3 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-[#C5A059] transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold uppercase text-sm tracking-wide mb-5">Legal</h4>
          <ul className="space-y-3 text-sm">
            <li>
              <Link href="/privacy-policy" className="hover:text-[#C5A059] transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-[#C5A059] transition-colors">
                Terms & Conditions
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold uppercase text-sm tracking-wide mb-5">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li>
              <Link href={`tel:${CONTACT.phone}`} className="hover:text-[#C5A059] transition-colors">
                {CONTACT.phoneDisplay}
              </Link>
            </li>
            <li>
              <Link href={whatsappLink(CONTACT.whatsapp, "Hi, I'd like to know more about Bliss Coliving.")} target="_blank" className="hover:text-[#C5A059] transition-colors">
                WhatsApp Us
              </Link>
            </li>
            <li className="leading-relaxed">{CONTACT.address}</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
        <p>© {new Date().getFullYear()} Bliss Coliving. All rights reserved.</p>
        <p>Designed for a premium living experience.</p>
      </div>
    </footer>
  );
}
