"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function ContactMap() {
  return (
    <section className="h-[500px] w-full relative bg-gray-200">
      {/* 
        This is a placeholder for an actual Google Map or Mapbox integration.
        For now, we use a static aesthetic map representation.
      */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center grayscale opacity-80 mix-blend-multiply"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop')" }}
      />
      
      <div className="absolute inset-0 bg-primary/10 z-10" />

      {/* Map Pin Marker */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", bounce: 0.5 }}
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center"
      >
        <div className="bg-white px-6 py-3 rounded-2xl shadow-xl mb-4 text-center">
          <h4 className="font-bold font-heading text-gray-900">Golden Globe Travels</h4>
          <p className="text-sm text-gray-500 font-body">Headquarters</p>
        </div>
        <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white shadow-lg shadow-primary/40 relative">
          <MapPin className="w-8 h-8" />
          <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-20" />
        </div>
        <div className="w-4 h-4 bg-black/20 rounded-full mt-4 blur-[2px]" />
      </motion.div>
    </section>
  );
}
