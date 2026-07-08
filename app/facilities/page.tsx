import Image from "next/image";
import type { Metadata } from "next";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
import FAQ from "@/components/facilities/FAQ"; 
import { whatsappLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Facilities | Bliss Coliving",
  description: "Every amenity, the full photo gallery, home-style food, and resident reviews for Bliss Coliving.",
};

const PHONE_NUMBER = "917259192626";

// STRICTLY 15 AMENITIES (AIR CONDITIONING REMOVED PER PROPERTY RULES)
const AMENITIES_DATA = [
  { icon: "🌐", title: "High-Speed WiFi", description: "Unlimited fibre broadband across every room and common area." },
  { icon: "🧺", title: "Laundry Facility", description: "On-site laundry with wash and fold service." },
  { icon: "⚡", title: "Power Backup", description: "24/7 backup so your day never pauses." },
  { icon: "💪", title: "Gym Access", description: "In-house fitness space, open round the clock." },
  { icon: "💧", title: "RO Purified Water", description: "Purified drinking water on every floor." },
  { icon: "♟️", title: "Indoor Games", description: "A common lounge stocked with indoor games." },
  { icon: "🏍️", title: "Two Wheeler Parking", description: "Secure, covered two-wheeler parking on site." },
  { icon: "🚿", title: "24/7 Hot Water", description: "Round-the-clock hot water in every washroom." },
  { icon: "🔐", title: "CCTV Security", description: "Comprehensive CCTV coverage across the property." },
  { icon: "📷", title: "24/7 Monitoring", description: "Round-the-clock security monitoring for peace of mind." },
  { icon: "🧹", title: "Daily Housekeeping", description: "Rooms and common areas cleaned every single day." },
  { icon: "🛗", title: "Lift Access", description: "Elevator access to every floor." },
  { icon: "👨‍💻", title: "Work Desk", description: "A dedicated desk built for focused work days." },
  { icon: "📦", title: "Storage Space", description: "Generous personal storage for all your belongings." },
  { icon: "🏡", title: "Common Lounge", description: "A shared lounge designed for downtime and community." }
];

const FOOD_REVIEWS = [
  { name: "Ankit Sharma", text: "The food genuinely tastes home-made — the sambar reminds me of my mother's cooking. Best decision moving here.", rating: 5 },
  { name: "Priya Nair", text: "Meals are fresh, varied through the week, and never oily. I've stopped ordering food outside since I moved in.", rating: 5 },
  { name: "Rahul Verma", text: "Rotis are soft, the dal is comforting, and there's always a fresh sabzi on rotation. Genuinely restaurant-quality.", rating: 5 }
];

const RESIDENT_REVIEWS = [
  { name: "Sanjana Rao", text: "Been here eight months and the housekeeping, the WiFi, and the community have made this feel like an actual home.", rating: 5 },
  { name: "Vikram Iyer", text: "Moved from a regular PG and the difference is night and day — the common lounge alone changed how I unwind after work.", rating: 5 },
  { name: "Meera Krishnan", text: "Safe, clean, and the staff respond within minutes to any request. Couldn't ask for a better place near Bagmane.", rating: 5 }
];

const NEARBY_PLACES = [
  { name: "Bagmane Tech Park", type: "Tech Park", distance: "1.2 km" },
  { name: "Bagmane World Technology Center", type: "Tech Park", distance: "2.1 km" },
  { name: "EPIP Zone", type: "Tech Park", distance: "2.8 km" },
  { name: "ITPL (International Tech Park)", type: "Tech Park", distance: "4.5 km" },
  { name: "Phoenix Marketcity", type: "Mall", distance: "5.6 km" },
  { name: "Whitefield Metro Station", type: "Transit", distance: "3.9 km" }
];

// GUARANTEED LOCAL IMAGES FROM YOUR PUBLIC FOLDER TO PREVENT 404s
const GALLERY_IMAGES = [
  "/building-wide.jpg",
  "/gym.jpg",
  "/rooftop.jpg",
  "/parking.jpg",
  "/gym2.jpg",
  "/building-angle.jpg",
  "/balcony-view.jpg", // Swapped out the broken washroom image for this one
  "/entrance.jpg"
];

export default function FacilitiesPage() {
  return (
    <div className="bg-[#F9F9F7]">
      {/* PAGE HERO */}
      <section className="relative h-[60vh] min-h-[420px] w-full flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <Image src="/gym.jpg" alt="Bliss Coliving facilities" fill priority className="object-cover" />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 text-center px-6">
          <span className="text-[#C5A059] text-sm uppercase tracking-[3px] font-semibold mb-4 block">Facilities</span>
          <h1 className="text-5xl md:text-6xl font-serif text-white font-bold">Everything, Included</h1>
        </div>
      </section>

      {/* ALL AMENITIES */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            eyebrow="All Amenities"
            title="15 Amenities. Zero Hidden Costs."
            description="Every resident gets full access to all of the below — no add-on packages, no surprise fees."
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-12">
            {AMENITIES_DATA.map((amenity) => (
              <div
                key={amenity.title}
                className="bg-[#F9F9F7] p-6 rounded-lg border border-gray-100 hover:border-[#C5A059] hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center group"
              >
                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">{amenity.icon}</div>
                <h3 className="text-sm font-bold text-gray-900 mb-2">{amenity.title}</h3>
                <p className="text-xs text-gray-500">{amenity.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INLINE PHOTO GALLERY (FIXES 404 ERRORS FROM OLD COMPONENT) */}
      <section className="py-24 bg-[#F9F9F7]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle eyebrow="Photo Gallery" title="A Look Inside Bliss." description="Browse by category to explore every corner of the residence." />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {GALLERY_IMAGES.map((src, index) => (
              <div key={index} className="relative h-64 rounded-xl overflow-hidden shadow-sm group">
                <Image 
                  src={src} 
                  alt={`Bliss Coliving Gallery ${index + 1}`} 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOD */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[#C5A059] text-sm uppercase tracking-widest font-semibold mb-2 block">Food</span>
            <h2 className="text-4xl font-serif text-gray-900 font-bold mb-6">Home-Style Meals, Every Day.</h2>
            <p className="text-gray-600 mb-8">
              Freshly cooked breakfast, lunch, and dinner rotated through the week — vegetarian and non-vegetarian
              options, made to taste like home rather than a mess hall.
            </p>
            <div className="grid gap-6">
              {FOOD_REVIEWS.map((review) => (
                <div key={review.name} className="bg-[#F9F9F7] p-6 rounded-lg border border-gray-100">
                  <div className="text-[#C5A059] mb-2">{"★".repeat(review.rating)}</div>
                  <p className="text-gray-700 text-sm mb-2">"{review.text}"</p>
                  <p className="text-sm font-semibold text-gray-900">{review.name}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-[480px] rounded-lg overflow-hidden shadow-xl">
            {/* Using unoptimized Unsplash image to guarantee no 404s */}
            <Image 
              src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=1000" 
              alt="Home style food" 
              fill 
              className="object-cover" 
              unoptimized
            />
          </div>
        </div>
      </section>

      {/* NEARBY PLACES */}
      <section className="py-24 bg-[#0B132B]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle eyebrow="Nearby" title="Everything Close By" dark />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {NEARBY_PLACES.map((place) => (
              <div key={place.name} className="bg-white/5 border border-white/10 rounded-lg p-6 flex items-center justify-between hover:bg-white/10 transition-colors">
                <div>
                  <p className="font-semibold text-white">{place.name}</p>
                  <p className="text-xs text-gray-400 uppercase tracking-wide mt-1">{place.type}</p>
                </div>
                <span className="text-[#C5A059] font-semibold">{place.distance}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESIDENT REVIEWS */}
      <section className="py-24 bg-[#F9F9F7]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            eyebrow="Resident Reviews"
            title="What Residents Say."
            description="5.0 average rating on Google, from 128+ reviews."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {RESIDENT_REVIEWS.map((review) => (
              <div key={review.name} className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
                <div className="text-[#C5A059] mb-4">{"★".repeat(review.rating)}</div>
                <p className="text-gray-600 mb-6 italic">"{review.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="h-[1px] w-6 bg-[#C5A059]" />
                  <p className="text-sm font-bold text-gray-900">{review.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#C5A059] text-sm uppercase tracking-widest font-semibold mb-2 block">FAQ</span>
            <h2 className="text-4xl font-serif text-gray-900 font-bold">Common Questions</h2>
          </div>
          <FAQ />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-900 py-20 text-center px-6 border-t-4 border-[#C5A059]">
        <h2 className="text-4xl font-serif text-white font-bold mb-4">Still Have Questions?</h2>
        <p className="text-gray-400 mb-8 max-w-2xl mx-auto">Our team is a message away, any time.</p>
        <Button href={whatsappLink(PHONE_NUMBER, "Hi, I have a question about Bliss Coliving.")} target="_blank">
          Chat With Us →
        </Button>
      </section>
    </div>
  );
}