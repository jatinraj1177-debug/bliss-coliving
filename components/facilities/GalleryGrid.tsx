"use client";

import { useState } from "react";
import Image from "next/image";
import { GALLERY_CATEGORIES, GALLERY_IMAGES, type GalleryCategory } from "@/lib/data";
import { cn } from "@/lib/utils";
import Lightbox from "@/components/ui/Lightbox";

export default function GalleryGrid() {
  const [active, setActive] = useState<GalleryCategory | "All">("All");
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  const images = active === "All" ? GALLERY_IMAGES : GALLERY_IMAGES.filter((img) => img.category === active);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {["All", ...GALLERY_CATEGORIES].map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat as GalleryCategory | "All")}
            className={cn(
              "px-5 py-2 rounded-full text-sm font-medium border transition-colors",
              active === cat ? "bg-[#C5A059] text-white border-[#C5A059]" : "border-gray-300 text-gray-700 hover:border-[#C5A059] hover:text-[#C5A059]"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((img, i) => (
          <button
            key={img.src + i}
            onClick={() => setLightbox(img)}
            className="relative h-56 rounded-lg overflow-hidden group"
          >
            <Image src={img.src} alt={img.alt} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-end p-3">
              <span className="text-white text-xs uppercase tracking-wide opacity-0 group-hover:opacity-100 transition-opacity">
                {img.category}
              </span>
            </div>
          </button>
        ))}
      </div>

      {lightbox && <Lightbox src={lightbox.src} alt={lightbox.alt} onClose={() => setLightbox(null)} />}
    </div>
  );
}
