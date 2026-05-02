"use client";

import { motion } from "framer-motion";
import { Star, Filter, Search, ChevronDown } from "lucide-react";

const REVIEWS = [
  { id: 1, user: "Ananya S.", date: "April 20, 2026", rating: 5, text: "Absolutely incredible experience! The guide was so knowledgeable and the views were breathtaking. Highly recommend this to anyone visiting." },
  { id: 2, user: "Rahul D.", date: "March 15, 2026", rating: 4, text: "Very well organized tour. The bus was clean and the river cruise was very relaxing. Only wish we had a bit more time at the stops." },
];

export default function PackageReviews() {
  return (
    <section className="py-12 border-t border-gray-100 mt-12">
      <h3 className="text-3xl font-bold font-heading text-gray-900 mb-12">Customer Reviews</h3>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16 items-center">
        <div className="text-center">
          <div className="text-7xl font-bold text-gray-900 mb-2">4.30</div>
          <div className="flex justify-center gap-1 mb-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className={`w-5 h-5 ${s <= 4 ? 'text-primary fill-current' : 'text-gray-300'}`} />
            ))}
          </div>
          <div className="text-gray-500 font-body">Based on 1,245 reviews</div>
        </div>

        <div className="md:col-span-2 space-y-3">
          {[5, 4, 3, 2, 1].map((star) => (
            <div key={star} className="flex items-center gap-4">
              <span className="text-sm font-bold text-gray-600 w-4">{star}</span>
              <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full"
                  style={{ width: star === 5 ? '70%' : star === 4 ? '20%' : '5%' }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-12">
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm font-bold text-gray-700 cursor-pointer">
          <Star className="w-4 h-4" />
          All Stars
          <ChevronDown className="w-4 h-4 ml-2" />
        </div>
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm font-bold text-gray-700 cursor-pointer">
          <Filter className="w-4 h-4" />
          Sort by: Newest
          <ChevronDown className="w-4 h-4 ml-2" />
        </div>
        <div className="flex-1 min-w-[200px] flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2">
          <Search className="w-4 h-4 text-gray-400" />
          <input type="text" placeholder="Search reviews..." className="bg-transparent focus:outline-none text-sm w-full font-body" />
        </div>
      </div>

      {/* Review List */}
      <div className="space-y-8">
        {REVIEWS.map((review, i) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="pb-8 border-b border-gray-100 last:border-0"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                {review.user.charAt(0)}
              </div>
              <div>
                <h4 className="font-bold text-gray-900">{review.user}</h4>
                <p className="text-xs text-gray-400">{review.date}</p>
              </div>
              <div className="ml-auto flex gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className={`w-3 h-3 ${s <= review.rating ? 'text-primary fill-current' : 'text-gray-300'}`} />
                ))}
              </div>
            </div>
            <p className="text-gray-600 font-body leading-relaxed">{review.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
