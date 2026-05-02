"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";

export default function DestinationHero() {
  return (
    <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-secondary/90 z-10" />
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=2070&auto=format&fit=crop')" }}
      />
      
      <div className="container mx-auto px-4 z-20 flex flex-col items-center text-center mt-16">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-primary font-bold tracking-[0.3em] uppercase text-sm md:text-base mb-4 drop-shadow-md"
        >
          Explore the World
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold text-white mb-6 font-heading drop-shadow-2xl leading-tight"
        >
          Destinations
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-gray-200 text-lg md:text-xl max-w-2xl mb-12 drop-shadow-md font-body"
        >
          From the vibrant streets of domestic wonders to the breathtaking landscapes across international borders.
        </motion.p>

        {/* Simplified Search for Destinations */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-white/10 backdrop-blur-md p-2 rounded-full shadow-2xl w-full max-w-2xl flex items-center gap-2 border border-white/20"
        >
          <div className="flex-1 flex items-center px-4 py-2 w-full bg-white rounded-full">
            <Search className="w-5 h-5 text-gray-400 mr-3" />
            <input 
              type="text" 
              placeholder="Search for a city, country, or region..." 
              className="w-full focus:outline-none text-gray-900 bg-transparent font-body py-2"
            />
          </div>
          <button className="bg-primary hover:bg-primary-600 text-white font-bold py-4 px-8 rounded-full transition-all shadow-lg shadow-primary-500/30 whitespace-nowrap">
            Find
          </button>
        </motion.div>
      </div>
    </section>
  );
}
