"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";

type Category = "Domestic" | "International";

const DESTINATIONS = [
  // Domestic
  {
    id: "d1",
    name: "Kerala",
    category: "Domestic",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=2069&auto=format&fit=crop",
    description: "God's Own Country, known for its serene backwaters and lush greenery.",
    packages: 12,
    size: "large" // For bento grid layout
  },
  {
    id: "d2",
    name: "Goa",
    category: "Domestic",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1974&auto=format&fit=crop",
    description: "Pristine beaches, vibrant nightlife, and Portuguese heritage.",
    packages: 8,
    size: "small"
  },
  {
    id: "d3",
    name: "Rajasthan",
    category: "Domestic",
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=2070&auto=format&fit=crop",
    description: "Land of Kings, featuring majestic forts and palaces.",
    packages: 15,
    size: "small"
  },
  {
    id: "d4",
    name: "Kashmir",
    category: "Domestic",
    image: "https://images.unsplash.com/photo-1595815771614-ade9d6527620?q=80&w=2070&auto=format&fit=crop",
    description: "Paradise on Earth with snow-capped mountains and beautiful valleys.",
    packages: 10,
    size: "medium"
  },
  
  // International
  {
    id: "i1",
    name: "Switzerland",
    category: "International",
    image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=2070&auto=format&fit=crop",
    description: "Experience the majestic Alps and world-class luxury.",
    packages: 18,
    size: "large"
  },
  {
    id: "i2",
    name: "Paris, France",
    category: "International",
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=2020&auto=format&fit=crop",
    description: "The City of Light, perfect for romance and culture.",
    packages: 22,
    size: "medium"
  },
  {
    id: "i3",
    name: "Bali, Indonesia",
    category: "International",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2038&auto=format&fit=crop",
    description: "Tropical paradise with stunning beaches and rich culture.",
    packages: 14,
    size: "small"
  },
  {
    id: "i4",
    name: "Dubai, UAE",
    category: "International",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2070&auto=format&fit=crop",
    description: "Ultra-modern luxury, shopping, and desert safaris.",
    packages: 25,
    size: "small"
  }
];

export default function DestinationGrid() {
  const [activeTab, setActiveTab] = useState<Category>("International");

  const filteredDestinations = DESTINATIONS.filter(dest => dest.category === activeTab);

  return (
    <section className="py-24 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        
        {/* Tabs */}
        <div className="flex justify-center mb-16">
          <div className="bg-white p-2 rounded-full shadow-soft flex items-center border border-gray-100">
            <button
              onClick={() => setActiveTab("Domestic")}
              className={`px-8 py-3 rounded-full font-bold transition-all duration-300 ${
                activeTab === "Domestic" 
                  ? "bg-secondary text-white shadow-md" 
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              Domestic
            </button>
            <button
              onClick={() => setActiveTab("International")}
              className={`px-8 py-3 rounded-full font-bold transition-all duration-300 ${
                activeTab === "International" 
                  ? "bg-secondary text-white shadow-md" 
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              International
            </button>
          </div>
        </div>

        {/* Bento Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredDestinations.map((dest) => (
              <motion.div
                key={dest.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className={`group relative overflow-hidden rounded-3xl cursor-pointer shadow-soft hover:shadow-card transition-all ${
                  dest.size === 'large' ? 'md:col-span-2 md:row-span-2 h-[500px]' : 
                  dest.size === 'medium' ? 'md:col-span-1 md:row-span-2 h-[500px]' : 
                  'md:col-span-1 md:row-span-1 h-[240px]'
                }`}
              >
                {/* Background Image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={dest.image} 
                  alt={dest.name} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex items-center gap-2 text-primary font-bold mb-2">
                      <MapPin className="w-5 h-5" />
                      <span className="uppercase tracking-wider text-sm">{dest.category}</span>
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold text-white font-heading mb-2 leading-tight">
                      {dest.name}
                    </h3>
                    
                    {/* Hover Reveal Content */}
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                      <p className="text-gray-200 font-body mb-6 line-clamp-2">
                        {dest.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-white font-semibold bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
                          {dest.packages} Packages Available
                        </span>
                        <Link href="/packages" className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white hover:bg-white hover:text-primary transition-colors">
                          <ArrowRight className="w-5 h-5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
