export const CONTACT = {
  phone: "+91 72591 92626",
  phoneDisplay: "+91 72591 92626",
  whatsapp: "917259192626",
  email: "hello@blisscoliving.in",
  address: "# 19, Myna, Near B Narayanapura Lake, 2nd Cross, Sri Krishna Garden Layout, Double Church Rd, B Narayanapura, Mahadevapura, Bangalore-560016, Karnataka",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0!2d77.6875!3d12.9855!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sBagmane+Tech+Park!5e0!3m2!1sen!2sin",
  googleRating: 5.0,
  googleReviewCount: 128,
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "The Residence", href: "/the-residence" },
  { label: "Living Spaces", href: "/living-spaces" },
  { label: "Facilities", href: "/facilities" },
  { label: "Reservations", href: "/reservations" },
];

export type Room = {
  slug: string;
  name: string;
  tagline: string;
  price: number;
  priceLabel: string;
  badge?: string;
  image: string;
  gallery: string[];
  description: string;
  features: string[];
};

export const ROOMS: Room[] = [
  {
    slug: "single-private",
    name: "Single Private Room",
    tagline: "Private Living",
    price: 18000,
    priceLabel: "₹18,000 onwards",
    image: "/room-double.jpg",
    gallery: [
      "/room-double.jpg",
      "/washroom.jpg",
      "/balcony-view.jpg",
    ],
    description:
      "A room entirely your own. Total privacy, a dedicated work desk, and premium finishes designed for residents who value quiet and space.",
    features: [
      "Fully private room",
      "Queen-size bed with premium mattress",
      "Generous natural light & ventilation",
      "Dedicated work desk & chair",
      "Personal wardrobe & storage",
      "Attached or shared premium washroom",
    ],
  },
  {
    slug: "double-sharing",
    name: "Double Sharing",
    tagline: "Shared Living",
    price: 9000,
    priceLabel: "₹9,000 onwards",
    badge: "Most Popular",
    image: "/room-double.jpg",
    gallery: [
      "/room-double.jpg",
      "/balcony-view.jpg",
      "/washroom.jpg",
    ],
    description:
      "Comfortable twin-occupancy rooms with premium finishing, individual storage and generous natural light — our most-booked configuration.",
    features: [
      "Twin beds with premium mattresses",
      "Spacious and well-ventilated",
      "Individual lockers & wardrobe space",
      "Shared work desk",
      "Balcony access in select rooms",
      "Daily housekeeping included",
    ],
  },
  {
    slug: "triple-sharing",
    name: "Triple Sharing",
    tagline: "Shared Living",
    price: 8000,
    priceLabel: "₹8,000 onwards",
    image: "/balcony-view.jpg",
    gallery: [
      "/balcony-view.jpg",
      "/room-double.jpg",
      "/washroom.jpg",
    ],
    description:
      "Our most accessible configuration without compromising on comfort — spacious triple-occupancy rooms with excellent storage and full amenity access.",
    features: [
      "Triple-occupancy layout",
      "Ample natural light",
      "Individual storage per resident",
      "Shared work desk",
      "Full access to all common amenities",
      "Daily housekeeping included",
    ],
  },
];

export type Amenity = { icon: string; title: string; description: string };

export const AMENITIES: Amenity[] = [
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
  { icon: "🏡", title: "Common Lounge", description: "A shared lounge designed for downtime and community." },
];

export type GalleryCategory =
  | "Rooms"
  | "Dining"
  | "Washrooms"
  | "Gym"
  | "Exterior"
  | "Parking"
  | "Common Lounge";

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "Rooms",
  "Dining",
  "Washrooms",
  "Gym",
  "Exterior",
  "Parking",
  "Common Lounge",
];

export const GALLERY_IMAGES: { src: string; category: GalleryCategory; alt: string }[] = [
  { src: "/room-double.jpg", category: "Rooms", alt: "Double sharing room" },
  { src: "/balcony-view.jpg", category: "Rooms", alt: "Room with balcony" },
  { src: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=1000", category: "Dining", alt: "Home style food spread" },
  { src: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=800", category: "Dining", alt: "Fresh dining options" },
  { src: "/washroom.jpg", category: "Washrooms", alt: "Premium washroom" },
  { src: "/gym.jpg", category: "Gym", alt: "In-house gym" },
  { src: "/gym2.jpg", category: "Gym", alt: "Gym equipment" },
  { src: "/building-wide.jpg", category: "Exterior", alt: "Building exterior wide" },
  { src: "/building-angle.jpg", category: "Exterior", alt: "Building exterior angle" },
  { src: "/entrance.jpg", category: "Exterior", alt: "Building entrance" },
  { src: "/parking.jpg", category: "Parking", alt: "Two wheeler parking" },
  { src: "/rooftop.jpg", category: "Common Lounge", alt: "Rooftop lounge area" },
];

export type Review = { name: string; rating: number; text: string; type: "food" | "resident" };

export const REVIEWS: Review[] = [
  { name: "Ankit Sharma", rating: 5, text: "The food genuinely tastes home-made — the sambar reminds me of my mother's cooking. Best decision moving here.", type: "food" },
  { name: "Priya Nair", rating: 5, text: "Meals are fresh, varied through the week, and never oily. I've stopped ordering food outside since I moved in.", type: "food" },
  { name: "Rahul Verma", rating: 5, text: "Rotis are soft, the dal is comforting, and there's always a fresh sabzi on rotation. Genuinely restaurant-quality.", type: "food" },
  { name: "Sanjana Rao", rating: 5, text: "Been here eight months and the housekeeping, the WiFi, and the community have made this feel like an actual home.", type: "resident" },
  { name: "Vikram Iyer", rating: 5, text: "Moved from a regular PG and the difference is night and day — the common lounge alone changed how I unwind after work.", type: "resident" },
  { name: "Meera Krishnan", rating: 5, text: "Safe, clean, and the staff respond within minutes to any request. Couldn't ask for a better place near Bagmane.", type: "resident" },
];

export const NEARBY_PLACES = [
  { name: "Bagmane Tech Park", distance: "1.2 km", type: "Tech Park" },
  { name: "Bagmane World Technology Center", distance: "2.1 km", type: "Tech Park" },
  { name: "EPIP Zone", distance: "2.8 km", type: "Tech Park" },
  { name: "ITPL (International Tech Park)", distance: "4.5 km", type: "Tech Park" },
  { name: "Phoenix Marketcity", distance: "5.6 km", type: "Mall" },
  { name: "Whitefield Metro Station", distance: "3.9 km", type: "Transit" },
];

export const FAQS = [
  {
    q: "What is included in the monthly rent?",
    a: "Rent includes your room, all meals, WiFi, power backup, housekeeping, laundry access, and every amenity listed on our Facilities page — there are no hidden charges.",
  },
  {
    q: "Is there a security deposit?",
    a: "Yes, a refundable security deposit is required at the time of booking. Our team will share the exact amount based on your chosen room type during your enquiry.",
  },
  {
    q: "What is the minimum stay duration?",
    a: "We recommend a minimum stay of 3 months, though we do accommodate shorter stays on request depending on availability.",
  },
  {
    q: "Can I schedule a visit before booking?",
    a: "Absolutely. Reach out on WhatsApp or call us to arrange a walk-through at a time that suits you.",
  },
  {
    q: "Is food customizable for dietary preferences?",
    a: "We serve home-style vegetarian and non-vegetarian meals on rotation. Let us know your preferences and we'll do our best to accommodate them.",
  },
  {
    q: "How do I book a room?",
    a: "Fill out the booking form on our Reservations page or contact us directly on WhatsApp or by phone, and our team will guide you through the rest.",
  },
];

export const STATS = [
  { label: "Residents Housed", value: 250, suffix: "+" },
  { label: "Google Rating", value: 5.0, suffix: "★" },
  { label: "Years of Trust", value: 6, suffix: "+" },
  { label: "Amenities Included", value: 15, suffix: "" }, // Updated from 16 to 15
];