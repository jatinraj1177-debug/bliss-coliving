import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import SectionTitle from "@/components/ui/SectionTitle";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { STATS } from "@/lib/data"; 
import { whatsappLink } from "@/lib/utils";

const PHONE_NUMBER = "917259192626";

// USING YOUR ACTUAL LOCAL IMAGES FOR 100% REALISM
const ROOMS_DATA = [
  {
    slug: "single-private",
    name: "Single Private Room",
    tagline: "Absolute Privacy",
    price: "18,000",
    description: "A room entirely your own. Perfect for working professionals seeking complete privacy, a dedicated work desk, peaceful surroundings and premium interiors.",
    image: "/room-double.jpg", // Realistic local image
    badge: null
  },
  {
    slug: "double-sharing",
    name: "Double Sharing",
    tagline: "Shared Comfort",
    price: "9,000",
    description: "Comfortable twin occupancy rooms with generous natural light, individual storage, study space and modern interiors.",
    image: "/room-double.jpg", // Realistic local image
    badge: "MOST POPULAR"
  },
  {
    slug: "triple-sharing",
    name: "Triple Sharing",
    tagline: "Community Living",
    price: "8,000",
    description: "Affordable shared living without compromising comfort. Spacious layout, storage and complete access to every facility.",
    image: "/balcony-view.jpg", // Realistic local image
    badge: null
  }
];

const AMENITIES_DATA = [
  { icon: "🌐", title: "High-Speed WiFi" },
  { icon: "🧺", title: "Laundry Facility" },
  { icon: "⚡", title: "Power Backup" },
  { icon: "💪", title: "Gym Access" },
  { icon: "💧", title: "RO Purified Water" },
  { icon: "♟️", title: "Indoor Games" },
  { icon: "🏍️", title: "Two Wheeler Parking" },
  { icon: "🚿", title: "24/7 Hot Water" },
  { icon: "🔐", title: "CCTV Security" },
  { icon: "📷", title: "24/7 Monitoring" },
  { icon: "🧹", title: "Daily Housekeeping" },
  { icon: "🛗", title: "Lift Access" },
  { icon: "👨‍💻", title: "Work Desk" },
  { icon: "📦", title: "Storage Space" },
  { icon: "🏡", title: "Common Lounge" }
];

const BLISS_ADVANTAGE = [
  { feature: "Aesthetic & Quality", standard: "Basic, cramped", bliss: "Premium & Spacious" },
  { feature: "In-house Gym", standard: "No", bliss: "Yes" },
  { feature: "Cuisine Variety", standard: "Monotonous", bliss: "North & South Indian" },
  { feature: "Housekeeping", standard: "Weekly / Irregular", bliss: "Daily Professional" },
  { feature: "Community", standard: "Limited", bliss: "Friendly Community" },
  { feature: "Security", standard: "Basic Gatekeeper", bliss: "24/7 CCTV Monitoring" }
];

// REALISTIC INDIAN FOOD IMAGES WITH CHICKEN BIRYANI
const FOOD_MENU = [
  { meal: "Breakfast", image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=800" }, 
  { meal: "Lunch", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=800" }, 
  { meal: "Dinner", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=800" }, 
  { meal: "Sunday Special", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=800" } // Guaranteed Chicken Biryani image
];

const LOCATIONS = [
  { name: "Bagmane Tech Park", type: "🏢", time: "5 mins" },
  { name: "KR Puram", type: "🚉", time: "3 mins" },
  { name: "ITPL / EPIP Zone", type: "💻", time: "8 mins" },
  { name: "Phoenix Marketcity", type: "🛍", time: "5 mins" },
  { name: "Whitefield", type: "📍", time: "10 mins" },
  { name: "Nexus Shantiniketan", type: "🏬", time: "12 mins" },
  { name: "Marathahalli", type: "🏙", time: "15 mins" },
  { name: "Brookefield", type: "🏘", time: "15 mins" },
  { name: "Hoodi Metro Station", type: "🚇", time: "15 mins" }
];

const REVIEWS = [
  { text: "The perfect balance of luxury and comfort. The rooms are incredibly spacious and the daily housekeeping keeps everything pristine.", author: "Arjun M." },
  { text: "Moving here was the best decision. The food is actually good, and having a gym inside the building saves me so much time.", author: "Sneha R." },
  { text: "Very peaceful environment. The WiFi is blazing fast which is essential for my work, and the community here is fantastic.", author: "Karthik S." }
];

export default function Home() {
  return (
    <div className="flex flex-col w-full bg-[#F9F9F7]">
      {/* HERO */}
      <section className="relative h-screen w-full flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image src="/hero-building.jpg" alt="Bliss Coliving building" fill priority className="object-cover" />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <span className="text-[#C5A059] text-sm uppercase tracking-[3px] font-semibold mb-4 block">
            Premium Co-Living • Near Bagmane Tech Park
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-white font-bold mb-6">
            Where You
            <br />
            Belong.
          </h1>
          <p className="text-lg text-gray-200 font-light max-w-2xl mx-auto mb-4">
            Hassle-free living, expansive workspaces, seamless high-speed internet, impeccable housekeeping,
            fitness facilities, and home-style food — all under one roof.
          </p>
          <div className="flex items-center justify-center gap-2 text-white mb-10">
            <span className="text-[#C5A059]">★★★★★</span>
            <span className="text-sm text-gray-300">4.9 Google Rating</span>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href={whatsappLink(PHONE_NUMBER, "Hi, I'd like to enquire about a room at Bliss Coliving.")} target="_blank">
              Make an Enquiry →
            </Button>
            <Button href="/living-spaces" variant="outline">
              View Rooms
            </Button>
          </div>
        </div>
      </section>

      {/* STATS */}
      <div className="bg-gray-900 text-white py-10 border-b-4 border-[#C5A059]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-x divide-gray-700">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl md:text-3xl font-serif font-bold text-[#C5A059] mb-1">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-xs md:text-sm text-gray-300 uppercase tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ABOUT PREVIEW */}
      <section className="py-24 bg-[#F9F9F7]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative h-[500px] rounded-lg overflow-hidden shadow-xl order-2 md:order-1">
            {/* USING YOUR ACTUAL LOCAL ENTRANCE IMAGE */}
            <Image src="/entrance.jpg" alt="Bliss Coliving lounge" fill className="object-cover" />
          </div>
          <div className="order-1 md:order-2">
            <span className="text-[#C5A059] text-sm uppercase tracking-widest font-semibold mb-2 block">About Bliss</span>
            <h2 className="text-4xl font-serif text-gray-900 font-bold mb-6">Elevated Living for Modern Professionals.</h2>
            <p className="text-gray-600 mb-8">
              Bliss Coliving is a premium residence crafted for ambitious individuals seeking comfort, luxury, and
              convenience. Strategically located, with everything you need already built in.
            </p>
            <ul className="space-y-4 mb-8 text-sm text-gray-700">
              <li className="flex gap-3"><span className="text-[#C5A059]">◆</span> Minutes from Bagmane Tech Park & EPIP Zone</li>
              <li className="flex gap-3"><span className="text-[#C5A059]">◆</span> Home-style meals, three times a day</li>
              <li className="flex gap-3"><span className="text-[#C5A059]">◆</span> Comprehensive amenities included, zero hidden costs</li>
            </ul>
            <Button href="/the-residence" variant="dark">Discover the Residence</Button>
          </div>
        </div>
      </section>

      {/* THE BLISS ADVANTAGE */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <SectionTitle
            eyebrow="Why Settle for Less?"
            title="The Bliss Advantage"
            description="See how we redefine co-living by putting your lifestyle and comfort first."
          />
          <div className="mt-12 overflow-hidden rounded-xl border border-gray-200 shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-900 text-white">
                  <th className="p-5 font-serif text-lg border-b border-gray-700">Feature</th>
                  <th className="p-5 font-serif text-lg border-b border-gray-700 text-gray-400">Standard PG</th>
                  <th className="p-5 font-serif text-lg border-b border-gray-700 text-[#C5A059]">Bliss Coliving</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {BLISS_ADVANTAGE.map((item, index) => (
                  <tr key={index} className="hover:bg-[#F9F9F7] transition-colors">
                    <td className="p-5 font-semibold text-gray-900">{item.feature}</td>
                    <td className="p-5 text-gray-500">{item.standard}</td>
                    <td className="p-5 text-gray-900 font-medium flex items-center gap-2">
                      <span className="text-[#C5A059]">✓</span> {item.bliss}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FEATURED ROOMS */}
      <section id="rooms" className="py-24 bg-[#F9F9F7]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            eyebrow="Living Spaces"
            title="Choose Your Perfect Space."
            description="Flexible living options designed to match your comfort, privacy, and lifestyle preferences."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ROOMS_DATA.map((room) => (
              <div key={room.slug} className="bg-white rounded-xl overflow-hidden border border-gray-200 flex flex-col group shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="relative h-64 w-full overflow-hidden">
                  {room.badge && <div className="absolute top-4 right-4 z-10"><Badge>{room.badge}</Badge></div>}
                  <Image src={room.image} alt={room.name} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="text-[#C5A059] text-xs font-bold uppercase mb-2">{room.tagline}</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{room.name}</h3>
                  <div className="text-xl font-serif font-bold text-gray-900 mb-4">
                    ₹{room.price} <span className="text-sm font-sans font-normal text-gray-500">/mo onwards</span>
                  </div>
                  <p className="text-gray-600 mb-8 flex-grow">{room.description}</p>
                  <Button href="/living-spaces" variant="dark" className="w-full">Explore Room</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AMENITIES */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            eyebrow="Comprehensive Facilities"
            title="Everything You Need, Already Here"
            description="Designed for comfort, productivity, and a premium lifestyle — every amenity below is included in your stay."
          />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-10">
            {AMENITIES_DATA.map((amenity) => (
              <div
                key={amenity.title}
                className="bg-[#F9F9F7] p-6 rounded-lg border border-gray-100 hover:border-[#C5A059] hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center group"
              >
                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">{amenity.icon}</div>
                <h3 className="text-sm font-bold text-gray-900">{amenity.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOD & DINING */}
      <section className="py-24 bg-[#F9F9F7]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            eyebrow="Culinary Experience"
            title="Home-Style Premium Dining"
            description="Enjoy delicious, varied, and hygienic meals prepared fresh in our kitchen every day."
          />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-10">
            {FOOD_MENU.map((item, index) => (
              <div key={index} className="relative h-80 rounded-xl overflow-hidden group shadow-md bg-gray-200">
                <Image src={item.image} alt={item.meal} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-2xl font-serif font-bold text-white">{item.meal}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEARBY LOCATIONS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            eyebrow="Prime Connectivity"
            title="At the Center of It All"
            description="Strategically located near major tech parks and lifestyle hubs, reducing your commute to mere minutes."
          />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-10">
            {LOCATIONS.map((loc, index) => (
              <div key={index} className="bg-[#F9F9F7] p-5 rounded-lg border border-gray-200 flex items-center justify-between hover:border-[#C5A059] hover:-translate-y-1 transition-all duration-300 cursor-default">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{loc.type}</span>
                  <span className="font-semibold text-gray-900 text-sm md:text-base">{loc.name}</span>
                </div>
                <span className="text-xs font-bold text-[#C5A059] bg-white px-2 py-1 rounded shadow-sm whitespace-nowrap">{loc.time}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="py-24 bg-[#F9F9F7]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            eyebrow="Resident Stories"
            title="Don't Just Take Our Word For It"
            description="Discover what our residents have to say about their experience at Bliss Coliving."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
            {REVIEWS.map((review, index) => (
              <div key={index} className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm relative">
                <div className="text-[#C5A059] text-4xl font-serif absolute top-6 left-6 opacity-30">"</div>
                <p className="text-gray-600 relative z-10 italic mb-6 mt-4">{review.text}</p>
                <div className="flex items-center gap-3">
                  <div className="h-[1px] w-8 bg-[#C5A059]" />
                  <span className="font-bold text-gray-900">{review.author}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY STRIP */}
      <section className="py-24 bg-[#0B132B]">
        <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-[#C5A059]" />
            <span className="text-[#C5A059] text-sm uppercase tracking-widest font-semibold">Gallery</span>
            <div className="h-[1px] w-12 bg-[#C5A059]" />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-white font-bold mb-4">
            Experience <em className="text-[#C5A059] not-italic font-serif">Luxe Living</em>
          </h2>
          <p className="text-gray-400">A glimpse into your premium lifestyle and comfort.</p>
        </div>

        <div className="flex overflow-x-auto gap-6 px-6 pb-8 snap-x snap-mandatory no-scrollbar">
          {[
            "/building-wide.jpg",
            "/gym.jpg",
            "/rooftop.jpg",
            "/parking.jpg",
            "/gym2.jpg",
            "/building-angle.jpg",
            "/washroom.jpg"
          ].map((src, index) => (
            <div key={index} className="relative flex-none w-[85vw] md:w-[600px] h-[400px] rounded-2xl overflow-hidden snap-center shadow-2xl bg-gray-800">
              <Image src={src} alt={`Gallery image ${index + 1}`} fill className="object-cover hover:scale-105 transition-transform duration-700" />
            </div>
          ))}
        </div>

        <div className="text-center mt-4">
          <Link href="/facilities" className="text-[#C5A059] text-sm uppercase tracking-wide hover:text-white transition-colors">
            View Full Gallery →
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-900 py-20 text-center px-6 border-t-4 border-[#C5A059]">
        <h2 className="text-4xl font-serif text-white font-bold mb-4">Ready to Experience Premium Living?</h2>
        <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
          Join a premium co-living community designed for your success and comfort.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href={whatsappLink(PHONE_NUMBER, "Hi, I'd like to enquire about a room at Bliss Coliving.")} target="_blank">
            Enquire Now →
          </Button>
          <Button href="/reservations" variant="outline">Book a Room</Button>
        </div>
      </section>
    </div>
  );
}