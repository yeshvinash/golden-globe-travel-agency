"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Clock, Check, ArrowRight, Search, SlidersHorizontal, Heart, X } from "lucide-react";
import Link from "next/link";
import { useWishlist } from "@/context/WishlistContext";

type Category = "All" | "Honeymoon" | "Family" | "Luxury" | "Group";

const PACKAGES = [
  {
    id: "p1",
    title: "Romantic Paris Escape",
    category: "Honeymoon",
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=2020&auto=format&fit=crop",
    duration: "7 Days / 6 Nights",
    rating: 4.9,
    reviews: 124,
    price: "$1,499",
    numericPrice: 1499,
    originalPrice: "$1,899",
    inclusions: ["Flights", "5-Star Hotel", "Transfers", "Breakfast", "Sightseeing"],
    description: "Experience the magic of Paris with a curated romantic itinerary including a Seine river cruise and Eiffel Tower dinner."
  },
  {
    id: "p2",
    title: "Swiss Alpine Adventure",
    category: "Luxury",
    image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=2070&auto=format&fit=crop",
    duration: "10 Days / 9 Nights",
    rating: 5.0,
    reviews: 89,
    price: "$2,899",
    numericPrice: 2899,
    originalPrice: "",
    inclusions: ["Premium Flights", "Luxury Chalet", "Swiss Travel Pass", "All Meals", "Ski Pass"],
    description: "The ultimate luxury getaway in the Swiss Alps featuring premium accommodations and breathtaking scenic train rides."
  },
  {
    id: "p3",
    title: "Kerala Backwaters Retreat",
    category: "Family",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=2069&auto=format&fit=crop",
    duration: "6 Days / 5 Nights",
    rating: 4.8,
    reviews: 210,
    price: "$699",
    numericPrice: 699,
    originalPrice: "$850",
    inclusions: ["Houseboat Stay", "Transfers", "All Meals", "Ayurvedic Spa"],
    description: "A perfect family vacation exploring the serene backwaters of Kerala with a private houseboat experience."
  },
  {
    id: "p4",
    title: "Dubai Desert & City Tour",
    category: "Group",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2070&auto=format&fit=crop",
    duration: "5 Days / 4 Nights",
    rating: 4.7,
    reviews: 342,
    price: "$899",
    numericPrice: 899,
    originalPrice: "$1,100",
    inclusions: ["Flights", "4-Star Hotel", "Desert Safari", "Burj Khalifa Entry"],
    description: "Join our group tour to experience the ultra-modern luxury and traditional charm of Dubai."
  },
  {
    id: "p5",
    title: "Bali Tropical Honeymoon",
    category: "Honeymoon",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2038&auto=format&fit=crop",
    duration: "8 Days / 7 Nights",
    rating: 4.9,
    reviews: 156,
    price: "$1,299",
    numericPrice: 1299,
    originalPrice: "$1,599",
    inclusions: ["Private Pool Villa", "Transfers", "Breakfast", "Couples Spa"],
    description: "A romantic escape to the island of gods, featuring a stay in a luxury private pool villa."
  },
  {
    id: "p6",
    title: "Rajasthan Heritage Tour",
    category: "Family",
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=2070&auto=format&fit=crop",
    duration: "9 Days / 8 Nights",
    rating: 4.8,
    reviews: 178,
    price: "$799",
    numericPrice: 799,
    originalPrice: "",
    inclusions: ["Heritage Hotels", "Private Car", "Breakfast", "Guided Tours"],
    description: "Explore the majestic forts, palaces, and vibrant culture of Rajasthan with your loved ones."
  }
];

const CATEGORIES: Category[] = ["All", "Honeymoon", "Family", "Luxury", "Group"];

export default function PackageGrid() {
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [activeTab, setActiveTab] = useState<Category>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [maxPrice, setMaxPrice] = useState(3000);
  const [showFilters, setShowFilters] = useState(false);

  const filteredPackages = useMemo(() => {
    return PACKAGES.filter(pkg => {
      const matchesTab = activeTab === "All" || pkg.category === activeTab;
      const matchesSearch = pkg.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           pkg.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPrice = pkg.numericPrice <= maxPrice;
      return matchesTab && matchesSearch && matchesPrice;
    });
  }, [activeTab, searchQuery, maxPrice]);

  return (
    <section className="py-24 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        
        {/* Search & Filter Header */}
        <div className="max-w-7xl mx-auto mb-16">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between bg-white p-6 rounded-[2.5rem] shadow-soft border border-gray-100">
            {/* Search Bar */}
            <div className="relative w-full lg:max-w-md">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Where to next?" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-14 pr-6 focus:ring-2 focus:ring-primary transition-all font-body text-gray-900"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Category Tabs */}
            <div className="flex flex-wrap justify-center gap-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveTab(category)}
                  className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ${
                    activeTab === category 
                      ? "bg-primary text-white shadow-lg shadow-primary/20 transform -translate-y-0.5" 
                      : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Filter Toggle */}
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-6 py-4 rounded-2xl font-bold transition-all ${
                showFilters ? 'bg-secondary text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <SlidersHorizontal className="w-5 h-5" />
              {showFilters ? 'Close Filters' : 'More Filters'}
            </button>
          </div>

          {/* Expanded Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-6 bg-white p-8 rounded-[2.5rem] shadow-soft border border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div>
                    <div className="flex justify-between items-center mb-6">
                      <h4 className="font-bold text-gray-900 font-heading">Price Range</h4>
                      <span className="text-primary font-bold">Up to ${maxPrice}</span>
                    </div>
                    <input 
                      type="range" 
                      min="500" 
                      max="3000" 
                      step="100"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                    <div className="flex justify-between mt-2 text-xs text-gray-400 font-bold">
                      <span>$500</span>
                      <span>$3000</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-end gap-4">
                    <button 
                      onClick={() => {
                        setActiveTab("All");
                        setSearchQuery("");
                        setMaxPrice(3000);
                      }}
                      className="text-gray-400 hover:text-red-500 font-bold text-sm underline underline-offset-4"
                    >
                      Reset All Filters
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Results Info */}
        <div className="max-w-7xl mx-auto mb-8 flex justify-between items-center">
          <p className="text-gray-500 font-medium">
            Showing <span className="text-gray-900 font-bold">{filteredPackages.length}</span> destinations found
          </p>
        </div>

        {/* Packages Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredPackages.map((pkg) => (
              <motion.div
                key={pkg.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                className="group bg-white rounded-[2.5rem] overflow-hidden shadow-soft hover:shadow-card transition-all duration-500 border border-gray-100 flex flex-col"
              >
                <div className="relative h-72 overflow-hidden">
                  <div className="absolute top-6 left-6 z-10 flex flex-col gap-2">
                    <div className="bg-white/90 backdrop-blur-md text-secondary text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest shadow-sm inline-block">
                      {pkg.category}
                    </div>
                  </div>
                  
                  {/* Wishlist Toggle */}
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      isInWishlist(pkg.id) ? removeFromWishlist(pkg.id) : addToWishlist(pkg);
                    }}
                    className={`absolute top-6 right-6 z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-lg ${
                      isInWishlist(pkg.id) 
                        ? 'bg-red-500 text-white scale-110' 
                        : 'bg-white/90 backdrop-blur-md text-gray-400 hover:text-red-500'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isInWishlist(pkg.id) ? 'fill-current' : ''}`} />
                  </button>

                  <img 
                    src={pkg.image} 
                    alt={pkg.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                
                <div className="p-8 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-gray-900 group-hover:text-primary transition-colors font-heading leading-tight line-clamp-1">
                      {pkg.title}
                    </h3>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-6">
                    <div className="flex items-center gap-1 bg-primary/10 text-primary px-2 py-1 rounded-lg text-sm font-bold">
                      <Star className="w-4 h-4 fill-current" />
                      {pkg.rating}
                    </div>
                    <span className="text-gray-400 text-sm font-medium">({pkg.reviews} reviews)</span>
                  </div>

                  <div className="flex items-center gap-6 text-sm text-gray-500 mb-8 border-y border-gray-50 py-4">
                    <div className="flex items-center gap-2 font-bold text-gray-700">
                      <Clock className="w-4 h-4 text-primary" />
                      {pkg.duration.split('/')[0]}
                    </div>
                    <div className="flex items-center gap-2 font-bold text-gray-700">
                      <Check className="w-4 h-4 text-primary" />
                      {pkg.inclusions.length} Inclusions
                    </div>
                  </div>

                  <div className="mt-auto flex justify-between items-center">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-gray-400 uppercase font-bold tracking-widest mb-1">Total Price</span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold text-secondary font-heading">{pkg.price}</span>
                        {pkg.originalPrice && (
                          <span className="text-sm font-medium text-gray-300 line-through">{pkg.originalPrice}</span>
                        )}
                      </div>
                    </div>
                    <Link href={`/packages/${pkg.id}`} className="bg-secondary text-white font-bold py-4 px-8 rounded-2xl flex items-center gap-2 hover:bg-primary transition-all shadow-lg hover:shadow-primary/20 transform hover:-translate-y-1">
                      Details
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredPackages.length === 0 && (
          <div className="text-center py-24 bg-white rounded-[3rem] shadow-soft border border-gray-100 max-w-xl mx-auto mt-12">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-10 h-10 text-gray-200" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2 font-heading">No destinations found</h3>
            <p className="text-gray-500 mb-8">Try adjusting your filters or search terms to find what you&apos;re looking for.</p>
            <button 
              onClick={() => {
                setActiveTab("All");
                setSearchQuery("");
                setMaxPrice(3000);
              }}
              className="bg-primary text-white font-bold py-4 px-10 rounded-2xl shadow-lg"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
