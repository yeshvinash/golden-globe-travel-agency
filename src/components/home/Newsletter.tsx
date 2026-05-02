"use client";

import { Send } from "lucide-react";
import { motion } from "framer-motion";

export default function Newsletter() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-secondary rounded-[3rem] p-8 md:p-16 relative overflow-hidden"
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 rounded-full bg-accent/20 blur-3xl" />
          
          <div className="max-w-3xl mx-auto text-center relative z-10">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6">
              Get Exclusive Travel Offers
            </h2>
            <p className="text-gray-300 text-lg md:text-xl font-body mb-10">
              Subscribe to our newsletter and be the first to know about premium packages, special discounts, and travel inspiration.
            </p>
            
            <form className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="flex-1 bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-gray-300 px-6 py-4 rounded-full focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white/20 transition-all font-body text-lg"
                required
              />
              <button 
                type="submit" 
                className="bg-primary hover:bg-primary-600 text-white font-bold py-4 px-8 rounded-full transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary-500/30 whitespace-nowrap text-lg"
              >
                Subscribe <Send className="w-5 h-5" />
              </button>
            </form>
            <p className="text-gray-400 text-sm mt-6 font-body">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
