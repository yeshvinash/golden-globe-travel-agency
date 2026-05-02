"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Search, MapPin, Calendar, DollarSign, ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image / Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80 z-10" />
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=2020&auto=format&fit=crop')" }}
      />
      
      <div className="container mx-auto px-4 z-20 flex flex-col items-center text-center mt-16">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-primary font-bold tracking-[0.3em] uppercase text-sm md:text-base mb-4 drop-shadow-md"
        >
          Discover The World
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 font-heading drop-shadow-2xl leading-tight"
        >
          Your Journey <br className="hidden md:block"/> Begins Here.
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-gray-200 text-lg md:text-xl max-w-2xl mb-12 drop-shadow-md font-body"
        >
          Experience unforgettable moments in the world's most breathtaking locations.
        </motion.p>

        {/* Quick Search Bar Widget */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-white/10 backdrop-blur-md p-3 md:p-4 rounded-2xl md:rounded-full shadow-2xl w-full max-w-5xl flex flex-col md:flex-row items-center gap-3 border border-white/20"
        >
          <div className="flex-1 flex flex-col items-start px-4 py-2 w-full bg-white rounded-xl md:rounded-full cursor-pointer hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
              <MapPin className="w-3 h-3 text-primary" /> Where to?
            </div>
            <div className="flex items-center justify-between w-full">
              <span className="text-gray-900 font-medium">Select Destination</span>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </div>
          </div>
          
          <div className="flex-1 flex flex-col items-start px-4 py-2 w-full bg-white rounded-xl md:rounded-full cursor-pointer hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
              <Calendar className="w-3 h-3 text-primary" /> Travel Dates
            </div>
            <div className="flex items-center justify-between w-full">
              <span className="text-gray-900 font-medium">Add Dates</span>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </div>
          </div>
          
          <div className="flex-1 flex flex-col items-start px-4 py-2 w-full bg-white rounded-xl md:rounded-full cursor-pointer hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
              <DollarSign className="w-3 h-3 text-primary" /> Budget Range
            </div>
            <div className="flex items-center justify-between w-full">
              <span className="text-gray-900 font-medium">Any Budget</span>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </div>
          </div>
          
          <button className="w-full md:w-auto bg-primary hover:bg-primary-600 text-white font-bold py-4 px-8 rounded-xl md:rounded-full transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary-500/30">
            <Search className="w-5 h-5" />
            Explore
          </button>
        </motion.div>

        {/* Quick CTA */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-12 flex gap-4"
        >
          <Link href="/packages" className="bg-primary text-white hover:bg-primary-600 font-semibold py-3 px-8 rounded-full transition-all shadow-lg shadow-primary-500/20 text-lg">
            Explore Packages
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
