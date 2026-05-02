
"use client";

import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const TESTIMONIALS = [
  {
    id: 1,
    name: "Ananya Sharma",
    trip: "Europe Tour",
    text: "Golden Globe Travels organized the most perfect European vacation for our family. Every detail was flawless.",
  },
  {
    id: 2,
    name: "Rahul Desai",
    trip: "Dubai Luxury Package",
    text: "An incredible experience. The luxury hotel and desert safari exceeded expectations.",
  },
  {
    id: 3,
    name: "Priya Singh",
    trip: "Bali Honeymoon",
    text: "Our honeymoon was magical. Everything was perfectly planned and stress-free.",
  },
  {
    id: 4,
    name: "Vikram Mehta",
    trip: "Swiss Alps Adventure",
    text: "Amazing planning and cost optimization with Swiss passes. Highly professional service.",
  },
];

export default function TestimonialPreview() {
  return (
    <section className="relative py-24 bg-gradient-to-br from-secondary-600 via-secondary-500 to-secondary-700 overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-primary-500/30 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-accent-500/30 blur-3xl rounded-full" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Heading */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-primary-400 uppercase tracking-widest text-sm font-semibold"
          >
            Testimonials
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white mt-3"
          >
            Real Stories. Real Experiences.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-300 max-w-xl mx-auto mt-4"
          >
            Hear directly from travelers who explored the world with Golden Globe Travels.
          </motion.p>
        </div>

        {/* Slider */}
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{ delay: 4000 }}
          pagination={{ clickable: true }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1280: { slidesPerView: 3 },
          }}
          className="!pb-14"
        >
          {TESTIMONIALS.map((item) => (
            <SwiperSlide key={item.id}>
              <motion.div
                // whileHover={{ y: -8 }}
                className="relative h-full p-8 rounded-3xl bg-white/10 border border-white/20 backdrop-blur-xl shadow-lg flex flex-col"
              >
                {/* Quote Icon */}
                <Quote className="absolute top-6 right-6 text-white/10 w-14 h-14" />

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-primary-400 fill-current" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-gray-100 italic leading-relaxed flex-1">
                  "{item.text}"
                </p>

                {/* User */}
                <div className="flex items-center gap-4 mt-6">
                  <div className="w-12 h-12 rounded-full bg-primary-500 flex items-center justify-center text-white font-bold">
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">{item.name}</h4>
                    <p className="text-primary-300 text-sm">{item.trip}</p>
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}