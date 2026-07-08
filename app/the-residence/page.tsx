import Image from "next/image";
import type { Metadata } from "next";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
import { CONTACT } from "@/lib/data"; // Kept only for the map iframe URL
import { whatsappLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "The Residence | Bliss Coliving",
  description: "Discover the story, lifestyle, and community behind Bliss Coliving — a premium co-living residence near Bagmane Tech Park.",
};

const PHONE_NUMBER = "917259192626";
const ADDRESS = "Bliss Coliving, Near Bagmane Tech Park, Mahadevapura, Bengaluru, Karnataka 560048";

const WHY_CHOOSE = [
  { icon: "📍", title: "Prime Location", text: "Strategically located near Bagmane Tech Park, Mahadevapura — minutes from Bengaluru's biggest employers." },
  { icon: "🏢", title: "Luxury Lifestyle", text: "A perfect blend of luxury, comfort, and practicality, finished to a standard PGs rarely offer." },
  { icon: "🤝", title: "Community Living", text: "A vibrant professional community, crafted for ambitious individuals who value connection." },
  { icon: "🍲", title: "Home-Style Food", text: "Fresh, home-cooked meals served daily — no mess-hall compromise, ever." },
  { icon: "🔐", title: "Round-the-Clock Safety", text: "CCTV coverage, 24/7 monitoring, and secure access across the residence." },
  { icon: "🧹", title: "Effortless Living", text: "Daily housekeeping and laundry so your only job is to enjoy your day." },
];

const FOOD_REVIEWS = [
  { name: "Ankit Sharma", text: "The food genuinely tastes home-made — the sambar reminds me of my mother's cooking. Best decision moving here." },
  { name: "Priya Nair", text: "Meals are fresh, varied through the week, and never oily. I've stopped ordering food outside since I moved in." },
  { name: "Rahul Verma", text: "Rotis are soft, the dal is comforting, and there's always a fresh sabzi on rotation. Genuinely restaurant-quality." }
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

export default function TheResidencePage() {
  return (
    <div className="bg-[#F9F9F7]">
      {/* PAGE HERO */}
      <section className="relative h-[60vh] min-h-[420px] w-full flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          {/* Using your realistic local image */}
          <Image src="/building-wide.jpg" alt="Bliss Coliving residence" fill priority className="object-cover" />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 text-center px-6">
          <span className="text-[#C5A059] text-sm uppercase tracking-[3px] font-semibold mb-4 block">About Bliss</span>
          <h1 className="text-5xl md:text-6xl font-serif text-white font-bold">The Residence</h1>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[#C5A059] text-sm uppercase tracking-widest font-semibold mb-2 block">Our Story</span>
            <h2 className="text-4xl font-serif text-gray-900 font-bold mb-6">Built Around How You Actually Live.</h2>
            <p className="text-gray-600 mb-6">
              Bliss Coliving began with a simple observation: professionals moving to Bengaluru for work deserved
              better than a bare room and a landlord who disappeared after move-in day. We set out to build a
              residence that felt considered from the ground up — private where it matters, communal where it helps,
              and consistently well-run.
            </p>
            <p className="text-gray-600">
              Today, Bliss Coliving is home to residents working across Bagmane Tech Park, EPIP Zone, and Whitefield's
              wider tech corridor, all within a short commute of the property in Mahadevapura.
            </p>
          </div>
          <div className="relative h-[480px] rounded-lg overflow-hidden shadow-xl">
             {/* Using your realistic local image */}
            <Image src="/entrance.jpg" alt="Bliss Coliving story" fill className="object-cover" />
          </div>
        </div>
      </section>

      {/* MISSION / LIFESTYLE */}
      <section className="py-24 bg-[#0B132B]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-[#C5A059] text-sm uppercase tracking-widest font-semibold mb-2 block">Our Mission</span>
          <h2 className="text-3xl md:text-4xl font-serif text-white font-bold mb-6">
            A lifestyle where comfort, convenience, and community are never optional extras.
          </h2>
          <p className="text-gray-400">
            Every decision at Bliss — from the food on the table to the design of the common lounge — is made to
            remove friction from daily life, so residents can focus on their work and their people.
          </p>
        </div>
      </section>

      {/* WHY CHOOSE BLISS */}
      <section className="py-24 bg-[#F9F9F7]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle eyebrow="Why Choose Bliss" title="A Different Standard of Co-Living." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {WHY_CHOOSE.map((item) => (
              <div key={item.title} className="bg-white p-8 rounded-xl border border-gray-100 hover:border-[#C5A059] hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOME STYLE FOOD */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative h-[480px] rounded-lg overflow-hidden shadow-xl order-2 md:order-1">
            {/* Using realistic Indian food imagery */}
            <Image src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=1000" alt="Home style food at Bliss Coliving" fill className="object-cover" />
          </div>
          <div className="order-1 md:order-2">
            <span className="text-[#C5A059] text-sm uppercase tracking-widest font-semibold mb-2 block">Home Style Food</span>
            <h2 className="text-4xl font-serif text-gray-900 font-bold mb-6">Meals That Actually Taste Home-Made.</h2>
            <p className="text-gray-600 mb-10">
              Fresh meals, cooked daily and rotated through the week — the kind of food residents look forward to,
              not settle for.
            </p>
            <div className="grid gap-6">
              {FOOD_REVIEWS.map((review) => (
                <div key={review.name} className="border-l-2 border-[#C5A059] pl-6">
                  <p className="text-gray-700 italic mb-2">"{review.text}"</p>
                  <p className="text-sm font-semibold text-gray-900">{review.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RESIDENT EXPERIENCES */}
      <section className="py-24 bg-[#F9F9F7]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            eyebrow="Resident Experiences"
            title="Life Inside Bliss Coliving."
            description="Rated 5.0 on Google by 128+ residents."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {RESIDENT_REVIEWS.map((review) => (
              <div key={review.name} className="bg-white p-8 rounded-xl border border-gray-100">
                <div className="text-[#C5A059] mb-4">{"★".repeat(review.rating)}</div>
                <p className="text-gray-600 mb-6">"{review.text}"</p>
                <p className="text-sm font-bold text-gray-900">{review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEARBY TECH PARKS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <div>
            <span className="text-[#C5A059] text-sm uppercase tracking-widest font-semibold mb-2 block">Location</span>
            <h2 className="text-4xl font-serif text-gray-900 font-bold mb-6">Minutes From Bengaluru's Tech Corridor.</h2>
            <p className="text-gray-600 mb-8">{ADDRESS}</p>
            <ul className="space-y-4">
              {NEARBY_PLACES.map((place) => (
                <li key={place.name} className="flex items-center justify-between border-b border-gray-100 pb-4">
                  <div>
                    <p className="font-semibold text-gray-900">{place.name}</p>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">{place.type}</p>
                  </div>
                  <span className="text-[#C5A059] font-semibold">{place.distance}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg overflow-hidden shadow-xl h-[420px] w-full bg-gray-200">
            <iframe
              src={CONTACT.mapEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Bliss Coliving location map"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-900 py-20 text-center px-6 border-t-4 border-[#C5A059]">
        <h2 className="text-4xl font-serif text-white font-bold mb-4">Come See the Residence for Yourself.</h2>
        <p className="text-gray-400 mb-8 max-w-2xl mx-auto">Schedule a visit or reach out for a quick chat about availability.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href={whatsappLink(PHONE_NUMBER, "Hi, I'd like to schedule a visit to Bliss Coliving.")} target="_blank">
            Schedule a Visit →
          </Button>
          <Button href="/reservations" variant="outline">Book a Room</Button>
        </div>
      </section>
    </div>
  );
}