"use client";

import { motion } from "framer-motion";

export default function BlogHero() {
  return (
    <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-gray-50 z-10" />
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517855620221-3482705b6348?q=80&w=2072&auto=format&fit=crop')" }}
      />
      
      <div className="container mx-auto px-4 z-20 flex flex-col items-center text-center mt-16">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-primary-300 font-bold tracking-[0.3em] uppercase text-sm md:text-base mb-4 drop-shadow-md"
        >
          Travel Guides & Tips
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl md:text-6xl font-bold text-white mb-6 font-heading drop-shadow-2xl leading-tight"
        >
          Our Blog
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-gray-200 text-lg max-w-2xl drop-shadow-md font-body"
        >
          Insights, inspiration, and expert advice to help you plan your next unforgettable journey.
        </motion.p>
      </div>
    </section>
  );
}
