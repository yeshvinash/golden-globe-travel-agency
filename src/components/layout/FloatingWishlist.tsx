"use client";

import { useWishlist } from "@/context/WishlistContext";
import { Heart, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

export default function FloatingWishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const [isOpen, setIsOpen] = useState(false);

  if (wishlist.length === 0 && !isOpen) return null;

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-16 h-16 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center group overflow-hidden"
      >
        <div className="absolute inset-0 bg-secondary translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
        <Heart className={`relative z-10 w-8 h-8 ${wishlist.length > 0 ? 'fill-current' : ''}`} />
        {wishlist.length > 0 && (
          <span className="absolute top-2 right-2 bg-secondary text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-primary z-20">
            {wishlist.length}
          </span>
        )}
      </motion.button>

      {/* Quick View Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 100, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.9 }}
            className="absolute bottom-20 right-0 w-80 bg-white rounded-3xl shadow-panel border border-gray-100 overflow-hidden"
          >
            <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50">
              <h3 className="text-lg font-bold text-gray-900 font-heading">My Wishlist</h3>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-red-500 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-96 overflow-y-auto p-4 space-y-4">
              {wishlist.length === 0 ? (
                <div className="py-12 text-center text-gray-400">
                  <Heart className="w-12 h-12 mx-auto mb-2 opacity-20" />
                  <p className="text-sm">Your wishlist is empty</p>
                </div>
              ) : (
                wishlist.map((pkg) => (
                  <motion.div 
                    layout
                    key={pkg.id} 
                    className="flex gap-4 p-2 rounded-2xl hover:bg-gray-50 transition-colors group"
                  >
                    <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                      <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-gray-900 truncate font-heading">{pkg.title}</h4>
                      <p className="text-primary font-bold text-sm mt-1">{pkg.price}</p>
                      <button 
                        onClick={() => removeFromWishlist(pkg.id)}
                        className="text-[10px] text-gray-400 hover:text-red-500 font-bold uppercase tracking-wider mt-2"
                      >
                        Remove
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {wishlist.length > 0 && (
              <div className="p-6 bg-gray-50 border-t border-gray-100">
                <Link 
                  href="/packages" 
                  onClick={() => setIsOpen(false)}
                  className="w-full bg-secondary text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-primary transition-all shadow-lg"
                >
                  View All Packages
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
