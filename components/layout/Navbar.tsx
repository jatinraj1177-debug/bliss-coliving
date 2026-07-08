  "use client";

  import Link from "next/link";
  import Image from "next/image";
  import { usePathname } from "next/navigation";
  import { useEffect, useState } from "react";
  import { NAV_LINKS, CONTACT } from "@/lib/data";
  import { whatsappLink, cn } from "@/lib/utils";
  import MobileMenu from "./MobileMenu";

  export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
      const onScroll = () => setScrolled(window.scrollY > 40);
      onScroll();
      window.addEventListener("scroll", onScroll);
      return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const solid = scrolled || pathname !== "/";

    return (
      <>
        <header
          className={cn(
            "fixed top-0 left-0 w-full z-50 transition-all duration-300",
            solid ? "bg-white/95 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
          )}
        >
          <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 shrink-0">
              {/* UPDATED: Using actual logo image instead of text */}
              <Image 
                src="/LOGO.png" 
                alt="Bliss Coliving Logo" 
                width={140} 
                height={48} 
                className="object-contain"
                priority
              />
            </Link>

            <nav className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-sm uppercase tracking-wide font-medium transition-colors relative",
                    pathname === link.href ? "text-[#C5A059]" : solid ? "text-gray-800 hover:text-[#C5A059]" : "text-white hover:text-[#C5A059]"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              <Link
                href={whatsappLink(CONTACT.whatsapp, "Hi, I'd like to know more about Bliss Coliving.")}
                target="_blank"
                className={cn(
                  "inline-flex items-center gap-2 px-4 py-2.5 rounded text-sm font-medium border transition-colors",
                  solid ? "border-gray-300 text-gray-800 hover:border-[#C5A059] hover:text-[#C5A059]" : "border-white/60 text-white hover:border-[#C5A059] hover:text-[#C5A059]"
                )}
              >
                WhatsApp
              </Link>
              <Link
                href="/reservations"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded text-sm font-semibold bg-[#C5A059] text-white hover:bg-gray-900 transition-colors"
              >
                Book Room
              </Link>
            </div>

            <button
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="lg:hidden flex flex-col gap-1.5 p-2"
            >
              <span className={cn("block w-6 h-[2px] transition-colors", solid ? "bg-gray-900" : "bg-white")} />
              <span className={cn("block w-6 h-[2px] transition-colors", solid ? "bg-gray-900" : "bg-white")} />
              <span className={cn("block w-4 h-[2px] transition-colors", solid ? "bg-gray-900" : "bg-white")} />
            </button>
          </div>
        </header>

        <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      </>
    );
  }