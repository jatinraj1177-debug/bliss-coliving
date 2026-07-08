import Link from "next/link";
import { CONTACT } from "@/lib/data";
import { whatsappLink } from "@/lib/utils";

export default function ContactCard() {
  return (
    <div className="bg-gray-900 rounded-xl p-8 text-white space-y-6">
      <h3 className="text-xl font-serif font-bold">Prefer to Talk Directly?</h3>

      <Link
        href={`tel:${CONTACT.phone}`}
        className="flex items-center gap-4 hover:text-[#C5A059] transition-colors"
      >
        <span className="text-2xl">📞</span>
        <div>
          <p className="text-xs uppercase tracking-wide text-gray-400">Call Us</p>
          <p className="font-semibold">{CONTACT.phoneDisplay}</p>
        </div>
      </Link>

      <Link
        href={whatsappLink(CONTACT.whatsapp, "Hi, I'd like to know more about Bliss Coliving.")}
        target="_blank"
        className="flex items-center gap-4 hover:text-[#C5A059] transition-colors"
      >
        <span className="text-2xl">💬</span>
        <div>
          <p className="text-xs uppercase tracking-wide text-gray-400">WhatsApp</p>
          <p className="font-semibold">{CONTACT.phoneDisplay}</p>
        </div>
      </Link>

      <div className="flex items-center gap-4">
        <span className="text-2xl">📍</span>
        <div>
          <p className="text-xs uppercase tracking-wide text-gray-400">Address</p>
          <p className="font-semibold text-sm leading-relaxed">{CONTACT.address}</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-2xl">★</span>
        <div>
          <p className="text-xs uppercase tracking-wide text-gray-400">Google Rating</p>
          <p className="font-semibold">{CONTACT.googleRating.toFixed(1)} ({CONTACT.googleReviewCount}+ reviews)</p>
        </div>
      </div>
    </div>
  );
}
