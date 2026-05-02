"use client";

import Link from "next/link";
import { Star, Clock, ArrowRight, Heart } from "lucide-react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import { useWishlist } from "@/context/WishlistContext";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const PACKAGES = [
  {
    id: "h1",
    title: "Paris in Spring",
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=2020&auto=format&fit=crop",
    duration: "7 Days",
    rating: 4.9,
    price: "$1,499",
    type: "Luxury",
  },
  {
    id: "h2",
    title: "Dubai Luxury Tours",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2070&auto=format&fit=crop",
    duration: "5 Days",
    rating: 4.8,
    price: "$1,299",
    type: "Featured",
  },
  {
    id: "h3",
    title: "Swiss Alpine Escape",
    image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=2070&auto=format&fit=crop",
    duration: "10 Days",
    rating: 5.0,
    price: "$2,899",
    type: "Luxury",
  },
  {
    id: "h4",
    title: "Bali Tropical Retreat",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2038&auto=format&fit=crop",
    duration: "8 Days",
    rating: 4.7,
    price: "$1,099",
    type: "Trending",
  }
];

export default function Highlights() {
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">Top Destinations</span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-4">
              Featured Packages
            </h2>
            <p className="text-gray-600 max-w-2xl font-body">
              Discover our handpicked selection of premium destinations. Experience luxury and comfort like never before.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link href="/packages" className="inline-flex items-center gap-2 text-secondary font-semibold hover:text-primary transition-colors">
              View All Packages <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        {/* Swiper Carousel */}
        <div className="relative group">
          <Swiper
            modules={[Pagination, Navigation, Autoplay]}
            spaceBetween={32}
            slidesPerView={1}
            pagination={{ clickable: true }}
            navigation={{
              nextEl: ".swiper-button-next-custom",
              prevEl: ".swiper-button-prev-custom",
            }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 3 }
            }}
            className="!pb-16"
          >
            {PACKAGES.map((pkg) => (
              <SwiperSlide key={pkg.id}>
                <div className="group bg-white rounded-3xl overflow-hidden shadow-soft hover:shadow-card transition-all duration-300 border border-gray-100 flex flex-col h-full relative">

                  {/* Wishlist Toggle */}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      isInWishlist(pkg.id) ? removeFromWishlist(pkg.id) : addToWishlist(pkg);
                    }}
                    className={`absolute top-4 right-4 z-20 w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-lg ${isInWishlist(pkg.id)
                        ? 'bg-red-500 text-white scale-110'
                        : 'bg-white/90 backdrop-blur-md text-gray-400 hover:text-red-500'
                      }`}
                  >
                    <Heart className={`w-5 h-5 ${isInWishlist(pkg.id) ? 'fill-current' : ''}`} />
                  </button>

                  <div className="relative h-64 overflow-hidden">
                    <div className="absolute top-4 left-4 z-10 bg-secondary text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-md">
                      {pkg.type}
                    </div>
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-8 flex flex-col flex-1">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-2xl font-bold text-gray-900 group-hover:text-primary transition-colors font-heading leading-tight">
                        {pkg.title}
                      </h3>
                      <div className="flex items-center gap-1 text-sm font-bold text-gray-700 bg-gray-50 px-2.5 py-1 rounded-lg border border-gray-100">
                        <Star className="w-4 h-4 text-primary fill-current" />
                        {pkg.rating}
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-8 font-body">
                      <div className="flex items-center gap-1.5 font-medium">
                        <Clock className="w-4 h-4 text-primary" />
                        {pkg.duration}
                      </div>
                    </div>
                    <div className="mt-auto flex justify-between items-center pt-6 border-t border-gray-100">
                      <div className="flex flex-col">
                        <span className="text-xs text-gray-500 uppercase font-bold tracking-wider">Starting from</span>
                        <span className="text-2xl font-bold text-secondary">{pkg.price}</span>
                      </div>
                      <Link href={`/packages/${pkg.id}`} className="bg-secondary/10 text-secondary hover:bg-secondary hover:text-white font-bold py-2.5 px-5 rounded-xl transition-all shadow-sm">
                        View More
                      </Link>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <button className="swiper-button-prev-custom absolute top-1/2 -left-6 z-20 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-all -translate-y-1/2 hidden xl:flex">
            <ArrowRight className="w-5 h-5 rotate-180" />
          </button>
          <button className="swiper-button-next-custom absolute top-1/2 -right-6 z-20 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-all -translate-y-1/2 hidden xl:flex">
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
