"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

export default function PackageGallery({ images }: { images: string[] }) {
  const [activeImage, setActiveImage] = useState(images[0]);

  return (
    <div className="space-y-4">
      <div className="relative h-[400px] md:h-[600px] rounded-3xl overflow-hidden shadow-lg border border-gray-100">
        <motion.img 
          key={activeImage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          src={activeImage} 
          alt="Package Hero" 
          className="w-full h-full object-cover"
        />
      </div>
      
      <Swiper
        modules={[Navigation]}
        spaceBetween={16}
        slidesPerView={3}
        navigation
        breakpoints={{
          640: { slidesPerView: 4 },
          768: { slidesPerView: 6 }
        }}
        className="thumb-swiper"
      >
        {images.map((img, i) => (
          <SwiperSlide key={i}>
            <button 
              onClick={() => setActiveImage(img)}
              className={`relative w-full h-20 md:h-32 rounded-xl overflow-hidden border-2 transition-all ${
                activeImage === img ? 'border-primary shadow-md scale-95' : 'border-transparent opacity-70 hover:opacity-100'
              }`}
            >
              <img src={img} alt={`Thumbnail ${i}`} className="w-full h-full object-cover" />
            </button>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
