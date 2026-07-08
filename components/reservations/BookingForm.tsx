"use client";

import { useState } from "react";
import { ROOMS, CONTACT } from "@/lib/data";
import { whatsappLink } from "@/lib/utils";

export default function BookingForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    room: ROOMS[1].name,
    moveIn: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi, I'd like to book a room at Bliss Coliving.
Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email}
Room Type: ${form.room}
Preferred Move-in: ${form.moveIn || "Flexible"}
Message: ${form.message || "-"}`;

    window.open(whatsappLink(CONTACT.whatsapp, message), "_blank");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 p-10 text-center">
        <div className="text-4xl mb-4">✓</div>
        <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2">Enquiry Sent</h3>
        <p className="text-gray-600 mb-6">
          We've opened WhatsApp with your details pre-filled. Send the message and our team will get back to you
          shortly.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="text-[#C5A059] font-medium hover:text-gray-900 transition-colors"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-100 p-8 md:p-10 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
          <input
            id="name"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            className="w-full px-4 py-3 rounded border border-gray-300 focus:border-[#C5A059] outline-none transition-colors"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 00000 00000"
            className="w-full px-4 py-3 rounded border border-gray-300 focus:border-[#C5A059] outline-none transition-colors"
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="you@example.com"
          className="w-full px-4 py-3 rounded border border-gray-300 focus:border-[#C5A059] outline-none transition-colors"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="room" className="block text-sm font-medium text-gray-700 mb-2">Room Type</label>
          <select
            id="room"
            name="room"
            value={form.room}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded border border-gray-300 focus:border-[#C5A059] outline-none transition-colors bg-white"
          >
            {ROOMS.map((room) => (
              <option key={room.slug} value={room.name}>{room.name} — {room.priceLabel}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="moveIn" className="block text-sm font-medium text-gray-700 mb-2">Preferred Move-in Date</label>
          <input
            id="moveIn"
            name="moveIn"
            type="date"
            value={form.moveIn}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded border border-gray-300 focus:border-[#C5A059] outline-none transition-colors"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message (optional)</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          placeholder="Any questions or preferences you'd like to share"
          className="w-full px-4 py-3 rounded border border-gray-300 focus:border-[#C5A059] outline-none transition-colors resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full px-8 py-4 rounded bg-[#C5A059] text-white font-semibold hover:bg-gray-900 transition-colors"
      >
        Send Enquiry via WhatsApp
      </button>
    </form>
  );
}
