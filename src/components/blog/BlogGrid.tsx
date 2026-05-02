"use client";

import { motion } from "framer-motion";
import { Calendar, User, ArrowRight, Clock } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

type BlogCategory = "All" | "Travel Tips" | "Destinations" | "Guides" | "News";

const BLOG_POSTS = [
  {
    id: "b1",
    title: "10 Hidden Gems in Europe for Your Next Summer Vacation",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop",
    date: "May 15, 2026",
    author: "Nikunj Patel",
    category: "Destinations",
    readTime: "5 min read",
    excerpt: "Escape the crowds and discover Europe's best-kept secrets, from quiet coastal towns in Croatia to secluded valleys in the Swiss Alps."
  },
  {
    id: "b2",
    title: "How to Pack Like a Pro: The Ultimate Luxury Travel Guide",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop",
    date: "April 28, 2026",
    author: "Golden Globe Team",
    category: "Travel Tips",
    readTime: "7 min read",
    excerpt: "Master the art of packing light without compromising on style. Learn how to curate a versatile travel wardrobe for any climate."
  },
  {
    id: "b3",
    title: "Experiencing the Swiss Alps: Trains, Views, and Fondue",
    image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=2070&auto=format&fit=crop",
    date: "March 10, 2026",
    author: "Nikunj Patel",
    category: "Guides",
    readTime: "10 min read",
    excerpt: "Everything you need to know about navigating the Swiss Travel System and experiencing the absolute best the Alps have to offer."
  },
  {
    id: "b4",
    title: "Navigating Visa Requirements: A Post-2025 Guide",
    image: "https://images.unsplash.com/photo-1544468266-6a8948003cd7?q=80&w=2074&auto=format&fit=crop",
    date: "February 22, 2026",
    author: "Legal Team",
    category: "News",
    readTime: "4 min read",
    excerpt: "Stay updated on the latest international visa regulations and learn how our agency can streamline the application process for you."
  },
  {
    id: "b5",
    title: "Top 5 Luxury Resorts in Bali for Honeymooners",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2038&auto=format&fit=crop",
    date: "January 14, 2026",
    author: "Nikunj Patel",
    category: "Destinations",
    readTime: "6 min read",
    excerpt: "We've hand-picked the most romantic and exclusive private pool villas in Bali for the perfect start to your new life together."
  },
  {
    id: "b6",
    title: "Why You Need Travel Insurance in 2026",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop",
    date: "December 05, 2025",
    author: "Support Team",
    category: "Travel Tips",
    readTime: "5 min read",
    excerpt: "Don't leave home without it. Explore the critical reasons why comprehensive travel insurance is more important now than ever."
  }
];

const CATEGORIES: BlogCategory[] = ["All", "Travel Tips", "Destinations", "Guides", "News"];

export default function BlogGrid() {
  const [activeTab, setActiveTab] = useState<BlogCategory>("All");

  const filteredPosts = activeTab === "All" 
    ? BLOG_POSTS 
    : BLOG_POSTS.filter(post => post.category === activeTab);

  return (
    <section className="py-24 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        
        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-16 max-w-4xl mx-auto">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`px-6 py-2 rounded-full font-bold text-sm transition-all duration-300 ${
                activeTab === category 
                  ? "bg-secondary text-white shadow-md" 
                  : "bg-white text-gray-500 hover:text-gray-900 border border-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {filteredPosts.map((post, index) => (
            <motion.article 
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-soft hover:shadow-card transition-all duration-300 flex flex-col border border-gray-100"
            >
              <div className="relative h-60 overflow-hidden">
                <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm text-secondary text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
                  {post.category}
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8 flex flex-col flex-1">
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-4 font-body font-medium">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-primary" />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-primary" />
                    {post.readTime}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 group-hover:text-primary transition-colors font-heading leading-snug mb-4">
                  <Link href={`/blog/${post.id}`}>
                    {post.title}
                  </Link>
                </h3>
                <p className="text-gray-600 font-body mb-6 line-clamp-3 leading-relaxed flex-1">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between pt-6 border-t border-gray-100 mt-auto">
                  <div className="flex items-center gap-2 text-sm font-bold text-gray-700">
                    <div className="w-8 h-8 rounded-full bg-secondary-100 flex items-center justify-center text-secondary">
                      <User className="w-4 h-4" />
                    </div>
                    {post.author}
                  </div>
                  <Link href={`/blog/${post.id}`} className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-colors">
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
