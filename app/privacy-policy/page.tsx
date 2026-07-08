import type { Metadata } from "next";
import { CONTACT } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Policy | Bliss Coliving",
  description: "Read the Bliss Coliving privacy policy to understand how we collect, use, and protect your information.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white">
      <section className="pt-40 pb-20 bg-[#0B132B] text-center px-6">
        <span className="text-[#C5A059] text-sm uppercase tracking-[3px] font-semibold mb-4 block">Legal</span>
        <h1 className="text-5xl font-serif text-white font-bold">Privacy Policy</h1>
        <p className="text-gray-400 mt-4">Last updated: July 2026</p>
      </section>

      <section className="max-w-3xl mx-auto px-6 py-20 space-y-10 text-gray-700 leading-relaxed">
        <div>
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">1. Information We Collect</h2>
          <p>
            When you enquire about or book a room at Bliss Coliving, we collect information you provide directly,
            such as your name, phone number, email address, preferred room type, and move-in date. We may also
            collect identity and payment-related documents required for onboarding as a resident.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">2. How We Use Your Information</h2>
          <p>
            We use the information you share to respond to enquiries, process bookings, verify residency
            eligibility, communicate updates about your stay, and improve our services. We do not sell your
            personal information to third parties.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">3. Communication</h2>
          <p>
            By submitting an enquiry through our website, WhatsApp, or phone, you consent to being contacted by our
            team regarding your enquiry or booking. You may opt out of non-essential communication at any time.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">4. Data Security</h2>
          <p>
            We take reasonable technical and organizational measures to protect your personal information from
            unauthorized access, alteration, or disclosure. However, no method of transmission over the internet is
            completely secure.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">5. Third-Party Services</h2>
          <p>
            Our website may link to third-party services such as WhatsApp and Google Maps for your convenience.
            These services operate under their own privacy policies, and we encourage you to review them
            separately.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">6. Your Rights</h2>
          <p>
            You may request access to, correction of, or deletion of your personal information held by us at any
            time by contacting us using the details below.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">7. Contact Us</h2>
          <p>
            For any questions about this Privacy Policy, please reach out at {CONTACT.phoneDisplay} or write to us
            at {CONTACT.email}.
          </p>
        </div>
      </section>
    </div>
  );
}
