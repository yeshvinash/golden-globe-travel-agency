"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MapPin, Clock, Utensils } from "lucide-react";

interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  activities: string[];
  meals: string[];
  location: string;
}

const MOCK_ITINERARY: ItineraryDay[] = [
  {
    day: 1,
    title: "Arrival in London & Vintage Bus Tour",
    description: "Welcome to London! Upon arrival, you'll be greeted and transferred to your hotel. In the afternoon, embark on our signature vintage Routemaster bus tour.",
    activities: ["Hotel check-in", "Vintage Bus Tour", "Big Ben & Westminster Sightseeing"],
    meals: ["Dinner"],
    location: "Victoria Station, London"
  },
  {
    day: 2,
    title: "Thames River Cruise & Tower of London",
    description: "Start your day with a scenic cruise along the Thames. Later, explore the historic Tower of London and see the Crown Jewels.",
    activities: ["Thames River Cruise", "Tower of London Guided Tour", "Southbank Walk"],
    meals: ["Breakfast", "Lunch"],
    location: "Tower Hill"
  },
  {
    day: 3,
    title: "Cultural Exploration & Free Afternoon",
    description: "Visit the British Museum in the morning. The afternoon is yours to explore the shops of Oxford Street or relax in Hyde Park.",
    activities: ["British Museum Visit", "Free time for shopping", "Optional West End Show"],
    meals: ["Breakfast"],
    location: "Bloomsbury"
  }
];

export default function PackageItinerary() {
  const [openDay, setOpenDay] = useState<number | null>(1);

  return (
    <section className="py-12">
      <h3 className="text-3xl font-bold font-heading text-gray-900 mb-8">Itinerary</h3>
      <div className="space-y-6">
        {MOCK_ITINERARY.map((item) => (
          <div 
            key={item.day} 
            className="border border-gray-100 rounded-[2rem] overflow-hidden bg-white shadow-soft"
          >
            <button 
              onClick={() => setOpenDay(openDay === item.day ? null : item.day)}
              className="w-full flex items-center justify-between p-6 md:p-8 text-left hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex flex-col items-center justify-center text-primary shrink-0">
                  <span className="text-xs font-bold uppercase tracking-wider">Day</span>
                  <span className="text-xl font-bold">{item.day}</span>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 font-heading">{item.title}</h4>
                  <div className="flex items-center gap-4 mt-1 text-gray-400 text-sm font-body">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {item.location}</span>
                  </div>
                </div>
              </div>
              <ChevronDown className={`w-6 h-6 text-gray-400 transition-transform duration-300 ${openDay === item.day ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {openDay === item.day && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="px-6 md:px-8 pb-8 md:pl-28 border-t border-gray-50 pt-6">
                    <p className="text-gray-600 font-body leading-relaxed mb-6">
                      {item.description}
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <h5 className="flex items-center gap-2 font-bold text-gray-900 mb-4">
                          <Clock className="w-4 h-4 text-primary" />
                          Activities
                        </h5>
                        <ul className="space-y-2">
                          {item.activities.map((act, i) => (
                            <li key={i} className="flex items-center gap-3 text-sm text-gray-600 font-body">
                              <div className="w-1 h-1 rounded-full bg-primary" />
                              {act}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h5 className="flex items-center gap-2 font-bold text-gray-900 mb-4">
                          <Utensils className="w-4 h-4 text-primary" />
                          Included Meals
                        </h5>
                        <div className="flex flex-wrap gap-2">
                          {item.meals.map((meal, i) => (
                            <span key={i} className="px-3 py-1 bg-gray-100 rounded-full text-xs font-bold text-gray-600">
                              {meal}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}
