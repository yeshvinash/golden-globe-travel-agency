"use client";

import { motion } from "framer-motion";
import { Star, MapPin } from "lucide-react";

export default function PackageHeader({ title, location, rating, reviews }: { title: string, location: string, rating: number, reviews: number }) {
  return (
    <div className="mb-8">
      <motion.h1 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl md:text-5xl font-heading font-bold text-gray-900 mb-4"
      >
        {title}
      </motion.h1>
      <div className="flex flex-wrap items-center gap-6 text-gray-600 font-body">
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-primary" />
          <span>{location}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className={`w-4 h-4 ${s <= Math.floor(rating) ? 'text-primary fill-current' : 'text-gray-300'}`} />
            ))}
          </div>
          <span className="font-bold text-gray-900">{rating.toFixed(2)}</span>
          <span className="text-gray-400">({reviews} reviews)</span>
        </div>
      </div>
    </div>
  );
}
