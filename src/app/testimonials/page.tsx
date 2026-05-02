"use client";

import { motion } from "framer-motion";
import { Star, Quote, Heart, MessageSquare, User } from "lucide-react";
import Image from "next/image";

const TESTIMONIALS = [
  {
    id: 1,
    name: "Ananya Sharma",
    trip: "Europe Tour",
    text: "Golden Globe Travels organized the most perfect European vacation for our family. Every detail was flawless. From the customized Swiss Passes to the selection of boutique hotels in Paris, everything was handled with extreme care.",
    rating: 5,
    date: "March 2026",
    avatar: "A"
  },
  {
    id: 2,
    name: "Rahul Desai",
    trip: "Dubai Luxury Package",
    text: "An incredible experience. The luxury hotel and desert safari exceeded expectations. Nikunj's personal recommendations for dining in Dubai were the highlight of our trip!",
    rating: 5,
    date: "February 2026",
    avatar: "R"
  },
  {
    id: 3,
    name: "Priya Singh",
    trip: "Bali Honeymoon",
    text: "Our honeymoon was magical. Everything was perfectly planned and stress-free. The private villa they booked for us in Ubud was breathtaking. Thank you for making our special trip so memorable.",
    rating: 5,
    date: "January 2026",
    avatar: "P"
  },
  {
    id: 4,
    name: "Vikram Mehta",
    trip: "Swiss Alps Adventure",
    text: "Amazing planning and cost optimization with Swiss passes. Highly professional service. The seamless transition between trains and hotels made our Swiss journey incredibly smooth.",
    rating: 5,
    date: "December 2025",
    avatar: "V"
  },
  {
    id: 5,
    name: "Sanjana Iyer",
    trip: "Domestic Tour (Kerala)",
    text: "Exploring the backwaters of Kerala with Golden Globe Travels was a delight. The houseboat experience they curated was authentic and luxurious. Highly recommended for domestic tours as well!",
    rating: 4,
    date: "November 2025",
    avatar: "S"
  },
  {
    id: 6,
    name: "Amit Patel",
    trip: "Thailand Family Trip",
    text: "Great value for money. The itinerary was well-balanced between sightseeing and leisure time. The kids loved the Safari World excursion and the beachfront resort in Phuket.",
    rating: 5,
    date: "October 2025",
    avatar: "A"
  }
];

export default function TestimonialsPage() {
  return (
    <main className="pt-24 pb-20 bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-secondary py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="h-full w-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] bg-repeat" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6 font-heading"
          >
            Traveler Stories
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-primary text-lg font-medium max-w-2xl mx-auto"
          >
            Real experiences from people who explored the world with Golden Globe Travels.
          </motion.p>
        </div>
      </section>

      <div className="container mx-auto px-4 -mt-12 relative z-20">
        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-[2.5rem] p-8 shadow-soft border border-gray-100 hover:shadow-card transition-all duration-300 relative group"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-primary/5 group-hover:text-primary/10 transition-colors" />

              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < item.rating ? 'text-primary fill-current' : 'text-gray-200'}`} />
                ))}
              </div>

              <p className="text-gray-600 font-body leading-relaxed mb-8 italic">
                &quot;{item.text}&quot;
              </p>

              <div className="flex items-center gap-4 mt-auto">
                <div className="w-14 h-14 rounded-full bg-secondary/10 flex items-center justify-center text-secondary font-bold text-xl border border-secondary/20 shadow-sm">
                  {item.avatar}
                </div>
                <div>
                  <h4 className="text-gray-900 font-bold font-heading">{item.name}</h4>
                  <p className="text-primary text-xs font-bold uppercase tracking-wider">{item.trip}</p>
                  <p className="text-gray-400 text-xs mt-1">{item.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 bg-white rounded-[3rem] p-10 md:p-20 text-center border border-gray-100 shadow-card relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full -ml-32 -mb-32" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8 text-primary">
              <Heart className="w-10 h-10" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 font-heading">Want to Share Your Experience?</h2>
            <p className="text-gray-600 mb-10 font-body text-lg">
              Every journey is unique, and we love hearing from our travelers. Your feedback helps us continue crafting perfect trips for everyone.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button className="w-full sm:w-auto bg-primary hover:bg-primary-600 text-white font-bold py-4 px-12 rounded-2xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-3">
                <MessageSquare className="w-5 h-5" />
                Submit Your Story
              </button>
              <button className="w-full sm:w-auto bg-gray-50 hover:bg-gray-100 text-gray-900 font-bold py-4 px-12 rounded-2xl transition-all flex items-center justify-center gap-3 border border-gray-200">
                <User className="w-5 h-5" />
                User Dashboard
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
