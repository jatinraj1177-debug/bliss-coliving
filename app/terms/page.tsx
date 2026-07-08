import type { Metadata } from "next";
import { CONTACT } from "@/lib/data";

export const metadata: Metadata = {
  title: "Terms & Conditions | Bliss Coliving",
  description: "Terms and conditions governing bookings and stays at Bliss Coliving.",
};

export default function TermsPage() {
  return (
    <div className="bg-white">
      <section className="pt-40 pb-20 bg-[#0B132B] text-center px-6">
        <span className="text-[#C5A059] text-sm uppercase tracking-[3px] font-semibold mb-4 block">Legal</span>
        <h1 className="text-5xl font-serif text-white font-bold">Terms & Conditions</h1>
        <p className="text-gray-400 mt-4">Last updated: July 2026</p>
      </section>

      <section className="max-w-3xl mx-auto px-6 py-20 space-y-10 text-gray-700 leading-relaxed">
        <div>
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">1. Booking & Deposit</h2>
          <p>
            A room reservation is confirmed only once a refundable security deposit has been received. Rent is
            payable monthly in advance from the agreed move-in date.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">2. Minimum Stay</h2>
          <p>
            We recommend a minimum stay of 3 months. Residents wishing to leave before this period may be subject
            to a reduced refund of their security deposit, as communicated at the time of booking.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">3. Included Amenities</h2>
          <p>
            All amenities listed on our Facilities page are included in your monthly rent at no additional cost,
            for as long as they remain part of the property's standard offering.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">4. House Rules</h2>
          <p>
            Residents are expected to maintain a respectful and safe environment for all housemates. Bliss Coliving
            reserves the right to end a resident's stay in cases of repeated rule violations or damage to property.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">5. Cancellations</h2>
          <p>
            Enquiries and provisional bookings may be cancelled free of charge before a deposit is paid. Once a
            deposit has been paid, cancellation terms will be shared in writing at the time of booking confirmation.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">6. Liability</h2>
          <p>
            Bliss Coliving takes reasonable measures to ensure resident safety and security, including CCTV coverage
            and 24/7 monitoring, but is not liable for loss of personal belongings unless caused by proven
            negligence on our part.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">7. Changes to These Terms</h2>
          <p>
            We may update these terms from time to time. Continued residency after changes are posted constitutes
            acceptance of the updated terms.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">8. Contact</h2>
          <p>For questions about these terms, contact us at {CONTACT.phoneDisplay} or {CONTACT.email}.</p>
        </div>
      </section>
    </div>
  );
}
