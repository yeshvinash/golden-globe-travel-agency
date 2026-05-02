"use client";

import { Star, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

const TOURS = [
  { id: 1, title: "Vintage Double Decker Bus Tour", location: "London", rating: 4.8, price: "$78.90", image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=2070&auto=format&fit=crop" },
  { id: 2, title: "Northern Lights Adventure", location: "Norway", rating: 4.9, price: "$125.00", image: "https://images.unsplash.com/photo-1531366930475-4324916ca4d0?q=80&w=2070&auto=format&fit=crop" },
  { id: 3, title: "Bali Tropical Honeymoon", location: "Bali", rating: 4.9, price: "$1,299", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2038&auto=format&fit=crop" },
  { id: 4, title: "Swiss Alps Scenic Train", location: "Switzerland", rating: 5.0, price: "$2,899", image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=2070&auto=format&fit=crop" },
];

export default function RelatedTours({ title }: { title: string }) {
  return (
    <section className="py-12">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-bold font-heading text-gray-900">{title}</h3>
        <div className="flex gap-2">
          <button className="swiper-prev-related w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-all">
            <ArrowRight className="w-5 h-5 rotate-180" />
          </button>
          <button className="swiper-next-related w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-all">
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <Swiper
        modules={[Navigation]}
        spaceBetween={24}
        slidesPerView={1}
        navigation={{
          prevEl: ".swiper-prev-related",
          nextEl: ".swiper-next-related",
        }}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {TOURS.map((tour) => (
          <SwiperSlide key={tour.id}>
            <div className="group bg-white rounded-3xl overflow-hidden shadow-soft border border-gray-100 h-full flex flex-col">
              <div className="relative h-48 overflow-hidden">
                <img src={tour.image} alt={tour.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-1 text-sm text-gray-400 mb-2">
                  <Star className="w-4 h-4 text-primary fill-current" />
                  <span className="font-bold text-gray-900">{tour.rating}</span>
                  <span>(124 reviews)</span>
                </div>
                <h4 className="font-bold text-gray-900 font-heading mb-4 line-clamp-2">{tour.title}</h4>
                <div className="mt-auto flex items-center justify-between">
                  <div>
                    <span className="text-xs text-gray-400 uppercase font-bold tracking-wider">From</span>
                    <div className="text-xl font-bold text-gray-900">{tour.price}</div>
                  </div>
                  <Link href={`/packages/${tour.id}`} className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-all">
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
