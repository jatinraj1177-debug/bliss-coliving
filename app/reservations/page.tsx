import Image from "next/image";
import type { Metadata } from "next";
import SectionTitle from "@/components/ui/SectionTitle";
import BookingForm from "@/components/reservations/BookingForm";
import ContactCard from "@/components/reservations/ContactCard";
import BookingSteps from "@/components/reservations/BookingSteps";
import FAQ from "@/components/facilities/FAQ";
import { CONTACT } from "@/lib/data";

export const metadata: Metadata = {
  title: "Reservations | Bliss Coliving",
  description: "Book your room at Bliss Coliving — submit an enquiry, schedule a visit, or reach us directly by phone or WhatsApp.",
};

export default function ReservationsPage() {
  return (
    <div className="bg-[#F9F9F7]">
      {/* PAGE HERO */}
      <section className="relative h-[50vh] min-h-[360px] w-full flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <Image src="/images/rooms/single-room.jpg" alt="Book a room at Bliss Coliving" fill priority className="object-cover" />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 text-center px-6">
          <span className="text-[#C5A059] text-sm uppercase tracking-[3px] font-semibold mb-4 block">Reservations</span>
          <h1 className="text-5xl md:text-6xl font-serif text-white font-bold">Reserve Your Room</h1>
        </div>
      </section>

      {/* BOOKING STEPS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle eyebrow="How It Works" title="Four Simple Steps" />
          <BookingSteps />
        </div>
      </section>

      {/* FORM + CONTACT */}
      <section className="py-24 bg-[#F9F9F7]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <BookingForm />
          </div>
          <div>
            <ContactCard />
          </div>
        </div>
      </section>

      {/* MAP */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle eyebrow="Find Us" title="Located in Mahadevapura" description={CONTACT.address} />
          <div className="rounded-lg overflow-hidden shadow-xl h-[420px] w-full">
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

      {/* FAQ */}
      <section className="py-24 bg-[#F9F9F7]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle eyebrow="FAQ" title="Before You Book" />
          <FAQ />
        </div>
      </section>
    </div>
  );
}
