import type { Metadata } from "next";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { whatsappLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Living Spaces | Bliss Coliving",
  description: "Explore Single Private, Double Sharing, and Triple Sharing rooms at Bliss Coliving — pricing, features, and details.",
};

const PHONE_NUMBER = "917259192626";

// TEXT-ONLY DATA (Photos and AC mentions removed)
const ROOMS_DATA = [
  {
    slug: "single-private",
    name: "Single Private Room",
    tagline: "Private Living",
    price: 18000,
    description: "A room entirely your own. Total privacy, a dedicated work desk, and premium finishes designed for residents who value quiet and space.",
    features: [
      "Fully private room",
      "Queen-size bed with premium mattress",
      "Generous natural light & ventilation",
      "Dedicated work desk & chair",
      "Personal wardrobe & storage",
      "Attached or shared premium washroom"
    ],
    badge: null
  },
  {
    slug: "double-sharing",
    name: "Double Sharing",
    tagline: "Shared Living",
    price: 9000,
    description: "Comfortable twin-occupancy rooms with premium finishing, individual storage and generous natural light — our most-booked configuration.",
    features: [
      "Twin beds with premium mattresses",
      "Spacious and well-ventilated",
      "Individual lockers & wardrobe space",
      "Shared work desk",
      "Balcony access in select rooms",
      "Daily housekeeping included"
    ],
    badge: "Most Popular"
  },
  {
    slug: "triple-sharing",
    name: "Triple Sharing",
    tagline: "Shared Living",
    price: 8000,
    description: "Our most accessible configuration without compromising on comfort — spacious triple-occupancy rooms with excellent storage and full amenity access.",
    features: [
      "Triple-occupancy layout",
      "Ample natural light",
      "Individual storage per resident",
      "Shared work desk",
      "Full access to all common amenities",
      "Daily housekeeping included"
    ],
    badge: null
  }
];

// COMPARISON TABLE - AC STRIPPED OUT
const COMPARISON_ROWS: { label: string; values: [string, string, string] }[] = [
  { label: "Monthly Rent", values: ["₹18,000 onwards", "₹9,000 onwards", "₹8,000 onwards"] },
  { label: "Occupancy", values: ["1 Resident", "2 Residents", "3 Residents"] },
  { label: "Work Desk", values: ["Dedicated", "Shared", "Shared"] },
  { label: "Personal Storage", values: ["Full wardrobe", "Individual locker", "Individual locker"] },
  { label: "Privacy Level", values: ["Total privacy", "Shared with 1", "Shared with 2"] },
  { label: "Housekeeping", values: ["Daily", "Daily", "Daily"] },
  { label: "Meals Included", values: ["Yes", "Yes", "Yes"] },
];

export default function LivingSpacesPage() {
  return (
    <div className="bg-[#F9F9F7]">
      {/* PAGE HERO - TEXT ONLY WITH DARK BACKGROUND */}
      <section className="relative h-[40vh] min-h-[360px] w-full flex items-center justify-center pt-20 bg-[#0B132B]">
        <div className="relative z-10 text-center px-6">
          <span className="text-[#C5A059] text-sm uppercase tracking-[3px] font-semibold mb-4 block">Living Spaces</span>
          <h1 className="text-5xl md:text-6xl font-serif text-white font-bold">Rooms Built to Fit Your Life</h1>
        </div>
      </section>

      {/* ROOM DETAIL SECTIONS - TEXT ONLY */}
      {ROOMS_DATA.map((room, index) => (
        <section key={room.slug} id={room.slug} className={`py-24 ${index % 2 === 0 ? "bg-white" : "bg-[#F9F9F7]"}`}>
          <div className="max-w-4xl mx-auto px-6 flex flex-col items-center text-center">
            
            {room.badge && (
              <div className="mb-6">
                <Badge>{room.badge}</Badge>
              </div>
            )}
            
            <span className="text-[#C5A059] text-sm uppercase tracking-widest font-semibold mb-2 block">
              {room.tagline}
            </span>
            
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 font-bold mb-4">
              {room.name}
            </h2>
            
            <div className="text-2xl font-serif font-bold text-gray-900 mb-6">
              ₹{room.price.toLocaleString("en-IN")} <span className="text-sm font-sans font-normal text-gray-500">/mo onwards</span>
            </div>
            
            <p className="text-gray-600 mb-10 text-lg max-w-2xl">
              {room.description}
            </p>
            
            <div className="w-full max-w-2xl bg-white p-8 rounded-xl border border-gray-200 shadow-sm mb-10 text-left">
              <h3 className="font-serif font-bold text-xl text-gray-900 mb-6 border-b border-gray-100 pb-4">Room Features</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                {room.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-gray-700">
                    <span className="text-[#C5A059] font-bold">✓</span> {feature}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button href="/reservations">Book This Room</Button>
              <Button
                href={whatsappLink(PHONE_NUMBER, `Hi, I'd like to know more about the ${room.name}.`)}
                variant="outline"
                target="_blank"
              >
                Ask a Question
              </Button>
            </div>
            
          </div>
        </section>
      ))}

      {/* ROOM COMPARISON */}
      <section className="py-24 bg-gray-900">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle eyebrow="Compare" title="Room Comparison" dark />
          <div className="overflow-x-auto mt-10">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="py-4 pr-4 text-gray-400 font-medium text-sm uppercase tracking-wide">Feature</th>
                  {ROOMS_DATA.map((room) => (
                    <th key={room.slug} className="py-4 px-4 text-white font-serif text-lg">{room.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.label} className="border-b border-gray-800">
                    <td className="py-4 pr-4 text-gray-400 text-sm">{row.label}</td>
                    {row.values.map((value, i) => (
                      <td key={i} className="py-4 px-4 text-gray-200 text-sm">{value}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#C5A059] py-20 text-center px-6">
        <h2 className="text-4xl font-serif text-white font-bold mb-4">Found Your Room?</h2>
        <p className="text-white/90 mb-8 max-w-2xl mx-auto">Reserve it today — availability is limited across all room types.</p>
        <Button href="/reservations" variant="dark">Book Room →</Button>
      </section>
    </div>
  );
}