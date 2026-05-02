"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Share2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { DatePicker } from "@/components/ui/DatePicker";
import { Input } from "@/components/ui/Input";

export default function BookingWidget({ price }: { price: string }) {
  const [fromDate, setFromDate] = useState<Date>();
  const [toDate, setToDate] = useState<Date>();

  return (
    <div className="sticky top-24">
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-white rounded-[2.5rem] p-8 shadow-card border border-gray-100"
      >
        <h3 className="text-gray-500 font-bold uppercase tracking-widest text-xs mb-6">Plan Your Trip</h3>
        <div className="space-y-6">
          {/* Selectors */}
          <div className="space-y-4">
            <DatePicker 
              label="Check In" 
              date={fromDate} 
              setDate={setFromDate} 
              placeholder="Arrival Date" 
            />
            <DatePicker 
              label="Check Out" 
              date={toDate} 
              setDate={setToDate} 
              placeholder="Departure Date" 
            />
            <Input 
              label="Guests" 
              type="number" 
              min={1} 
              placeholder="Number of travelers" 
              defaultValue={1}
            />
          </div>

          {/* Pricing */}
          <div className="pt-8 border-t border-gray-100 text-center">
            <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">Estimated Total</span>
            <div className="text-4xl font-bold text-gray-900 mt-2 font-heading">{price}</div>
          </div>

          {/* Button */}
          <Button className="w-full" size="lg">
            Book My Journey
          </Button>

          {/* Secondary Actions */}
          <div className="flex items-center justify-center gap-6 pt-4 border-t border-gray-50 mt-6">
            <button className="flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-red-500 transition-all uppercase tracking-widest">
              <Heart className="w-4 h-4" />
              Wishlist
            </button>
            <button className="flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-primary transition-all uppercase tracking-widest">
              <Share2 className="w-4 h-4" />
              Share
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
