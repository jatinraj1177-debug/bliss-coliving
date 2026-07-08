const STEPS = [
  { title: "Submit Enquiry", text: "Share your details and preferred room type through the form or WhatsApp." },
  { title: "Schedule a Visit", text: "Our team arranges a walk-through of the residence at a time that suits you." },
  { title: "Confirm & Pay Deposit", text: "Choose your room and confirm your stay with a refundable security deposit." },
  { title: "Move In", text: "Collect your keys and settle into your new home at Bliss Coliving." },
];

export default function BookingSteps() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
      {STEPS.map((step, i) => (
        <div key={step.title} className="relative">
          <div className="text-5xl font-serif font-bold text-[#C5A059]/30 mb-3">{String(i + 1).padStart(2, "0")}</div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
          <p className="text-sm text-gray-600">{step.text}</p>
        </div>
      ))}
    </div>
  );
}
