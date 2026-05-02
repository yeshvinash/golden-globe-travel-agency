"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function PackageMap({ address }: { address: string }) {
  return (
    <section className="py-12">
      <h3 className="text-2xl font-bold font-heading text-gray-900 mb-6">Meeting Point</h3>
      <div className="flex items-center gap-3 text-gray-600 font-body mb-6">
        <MapPin className="w-5 h-5 text-primary" />
        <span>{address}</span>
      </div>
      <div className="h-[400px] w-full rounded-[2rem] overflow-hidden relative shadow-lg border border-gray-100">
        <div 
          className="absolute inset-0 bg-cover bg-center grayscale opacity-80"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop')" }}
        />
        <div className="absolute inset-0 bg-primary/10 z-10" />
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20"
        >
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white shadow-xl ring-8 ring-primary/20">
            <MapPin className="w-6 h-6" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
