"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, Menu, X } from "lucide-react";
import Image from "next/image";
import Logo from "@/assets/images/logo/logo_new.jpg";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Destinations", href: "/destinations" },
  { name: "Packages", href: "/packages" },
  { name: "Services", href: "/services" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-white/95 backdrop-blur-md shadow-md py-2" : "bg-white/80 backdrop-blur-sm py-4"
        }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-3 relative z-50">
          <Image src={Logo} alt="Golden Globe Travels" width={140} height={140} className="w-auto h-12 md:h-16 object-contain" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm font-bold font-heading transition-colors tracking-wide hover:text-primary ${pathname === link.href ? "text-primary border-b-2 border-primary pb-1" : "text-gray-700"
                }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Call to Action & Mobile Toggle */}
        <div className="flex items-center gap-4 relative z-50">
          <Link
            href="/auth/login"
            className="hidden md:inline-flex px-6 py-2.5 text-sm font-bold text-white bg-primary hover:bg-primary-600 rounded-full transition-colors shadow-sm"
          >
            Sign In
          </Link>

          <button
            className="lg:hidden text-gray-900 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden fixed inset-0 bg-white z-40 transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`text-2xl font-bold font-heading transition-colors ${pathname === link.href ? "text-primary" : "text-gray-900 hover:text-primary"
                }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/auth/login"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-4 px-8 py-3 text-lg font-bold text-white bg-primary rounded-full transition-colors"
          >
            Sign In
          </Link>
        </div>
      </div>

      {/* Decorative Bottom Line */}
      <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-primary via-secondary to-accent" />
    </header>
  );
}
