"use client";

import { motion } from "framer-motion";

export default function ServicesHero() {
  return (
    <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary-900/80 via-primary-900/60 to-primary-900 z-10" />
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop')" }}
      />
      
      <div className="container mx-auto px-4 z-20 flex flex-col items-center text-center mt-16">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-primary-300 font-bold tracking-[0.3em] uppercase text-sm md:text-base mb-4 drop-shadow-md"
        >
          Comprehensive Care
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl md:text-6xl font-bold text-white mb-6 font-heading drop-shadow-2xl leading-tight"
        >
          Our Premium Services
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-gray-200 text-lg max-w-2xl drop-shadow-md font-body"
        >
          From seamless flight bookings to complex visa applications, we handle every detail so you can focus on the journey ahead.
        </motion.p>
      </div>
    </section>
  );
}
