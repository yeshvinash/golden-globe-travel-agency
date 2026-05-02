"use client";

import { motion } from "framer-motion";

export default function ContactHero() {
  return (
    <section className="relative h-[40vh] min-h-[350px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/90 via-secondary/70 to-secondary z-10" />
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1596524430615-b46475ddff6e?q=80&w=2070&auto=format&fit=crop')" }}
      />
      
      <div className="container mx-auto px-4 z-20 flex flex-col items-center text-center mt-16">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-primary font-bold tracking-[0.3em] uppercase text-sm md:text-base mb-4 drop-shadow-md"
        >
          Get In Touch
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl md:text-6xl font-bold text-white mb-6 font-heading drop-shadow-2xl leading-tight"
        >
          Contact Us
        </motion.h1>
      </div>
    </section>
  );
}
