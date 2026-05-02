"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Plane, Globe, Map } from "lucide-react";
import Image from "next/image";
import Logo from "@/assets/images/logo/logo_new.jpg";

export default function Footer() {
  return (
    <footer className="bg-neutral-800 relative overflow-hidden pt-20 pb-10">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">

          {/* Brand & About */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white inline-block p-2 rounded-2xl">
              <Image src={Logo} alt="Golden Globe Travels Logo" width={180} height={180} className="w-auto h-16 object-contain" />
            </div>
            <p className="text-gray-400 font-body leading-relaxed max-w-sm">
              The Luxury Travel Adviser. We believe the journey is the destination, crafting unforgettable bespoke experiences for discerning travelers worldwide.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all duration-300">
                <Plane className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all duration-300">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all duration-300">
                <Map className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold font-heading text-white mb-6 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-primary rounded-full block"></span>
              Explore
            </h3>
            <ul className="space-y-4 font-body">
              <li><Link href="/" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2"><Plane className="w-3 h-3" /> Home</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2"><Plane className="w-3 h-3" /> About Us</Link></li>
              <li><Link href="/destinations" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2"><Plane className="w-3 h-3" /> Destinations</Link></li>
              <li><Link href="/blog" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2"><Plane className="w-3 h-3" /> Travel Blog</Link></li>
              <li><Link href="/faq" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2"><Plane className="w-3 h-3" /> FAQs</Link></li>
              <li><Link href="/testimonials" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2"><Plane className="w-3 h-3" /> Testimonials</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xl font-bold font-heading text-white mb-6 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-primary rounded-full block"></span>
              Our Services
            </h3>
            <ul className="space-y-4 font-body">
              <li><Link href="/packages" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2"><Plane className="w-3 h-3" /> Tour Packages</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2"><Plane className="w-3 h-3" /> Air Ticketing</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2"><Plane className="w-3 h-3" /> Hotel Bookings</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2"><Plane className="w-3 h-3" /> Visa Assistance</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xl font-bold font-heading text-white mb-6 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-primary rounded-full block"></span>
              Get in Touch
            </h3>
            <ul className="space-y-4 font-body text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>123 Golden Globe Avenue, Travel District, India 400001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a href="tel:+917405450143" className="hover:text-primary transition-colors">+91 74054 50143</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:goldenglobetravelss@gmail.com" className="hover:text-primary transition-colors">goldenglobetravelss@gmail.com</a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Copyright Bar */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 font-body text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Golden Globe Travels. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-primary transition-colors">Terms of Service</Link>
            <Link href="/contact" className="hover:text-primary transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
