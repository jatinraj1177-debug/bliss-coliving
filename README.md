# Bliss Coliving — Premium PG Website

A 5-page Next.js (App Router) site for Bliss Coliving, a premium co-living PG near
Bagmane Tech Park, Mahadevapura, Bengaluru. Built with TypeScript, Tailwind CSS v4,
and next/image, following a white-and-gold luxury-hotel aesthetic.

## Pages

| Route             | Description                                                       |
|--------------------|---------------------------------------------------------------------|
| `/`                | Home — hero, stats, about preview, featured rooms, amenities, gallery, CTA |
| `/the-residence`   | About Bliss, our story, mission, why choose us, food, resident reviews, nearby tech parks + map |
| `/living-spaces`   | Single / Double / Triple room details, features, galleries, comparison table |
| `/facilities`      | All 16 amenities, filterable photo gallery, food, nearby places, reviews, FAQ |
| `/reservations`    | Booking steps, booking form (sends enquiry via WhatsApp), contact card, map, FAQ |
| `/privacy-policy`  | Privacy policy                                                      |
| `/terms`           | Terms & conditions                                                  |

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Required images

The site references images under `/public/images/...`. Add your real photography at
these paths (any real estate / interior photos will work as placeholders during
development):

```
public/images/hero/hero-building.jpg        (1600x1200+ recommended)
public/images/gallery/exterior-1.jpg
public/images/gallery/exterior-2.jpg
public/images/gallery/parking.jpg
public/images/rooms/single-room.jpg
public/images/rooms/single-room-2.jpg
public/images/rooms/single-desk.jpg
public/images/rooms/double-room.jpg
public/images/rooms/double-room-2.jpg
public/images/rooms/double-balcony.jpg
public/images/rooms/triple-room.jpg
public/images/rooms/triple-room-2.jpg
public/images/rooms/triple-storage.jpg
public/images/food/dining-1.jpg
public/images/food/food-spread.jpg
public/images/amenities/gym.jpg
public/images/amenities/washroom-1.jpg
public/images/amenities/washroom-2.jpg
public/images/amenities/lounge.jpg
```

## Content source

All copy, pricing, amenities, gallery categories, reviews, FAQs, and contact details
live in `lib/data.ts` — update that single file to change content across every page.

- **Contact**: phone/WhatsApp `+91 72591 92626`
- **Rooms**: Single Private ₹18,000, Double Sharing ₹9,000 (Most Popular), Triple
  Sharing ₹8,000, all "onwards"
- **Amenities**: exactly 16, matching the approved icon set
- **Reviews**: names only, no job titles, Google rating 5.0

## Notes

- The booking form on `/reservations` composes a pre-filled WhatsApp message (no
  backend required). Wire it up to a real API route if you want to store leads.
- The Google Map embed in `lib/data.ts` (`CONTACT.mapEmbedUrl`) uses a placeholder
  query — replace with your exact Google Maps embed URL for the property.
- Animations respect `prefers-reduced-motion`.
- Tailwind v4 is configured via `@import "tailwindcss"` in `app/globals.css` — no
  `tailwind.config.js` is required.
