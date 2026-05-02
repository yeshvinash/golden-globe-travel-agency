"use client";

import Link from "next/link";
import { ArrowRight, Calendar, User } from "lucide-react";
import { motion } from "framer-motion";

const BLOGS = [
  {
    id: 1,
    title: "10 Hidden Gems in Europe for Your Next Summer Vacation",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop",
    date: "May 15, 2026",
    author: "Nikunj Patel",
    category: "Travel Tips"
  },
  {
    id: 2,
    title: "How to Pack Like a Pro: The Ultimate Luxury Travel Guide",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop",
    date: "April 28, 2026",
    author: "Golden Globe Team",
    category: "Guides"
  },
  {
    id: 3,
    title: "Experiencing the Swiss Alps: Trains, Views, and Fondue",
    image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=2070&auto=format&fit=crop",
    date: "March 10, 2026",
    author: "Nikunj Patel",
    category: "Destinations"
  }
];

export default function BlogHighlights() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">Travel Insights</span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-4">
              Latest from the Blog
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link href="/blog" className="inline-flex items-center gap-2 text-secondary font-semibold hover:text-primary transition-colors">
              Read All Articles <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOGS.map((blog, index) => (
            <motion.article 
              key={blog.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-soft hover:shadow-card transition-all duration-300 flex flex-col"
            >
              <div className="relative h-56 overflow-hidden">
                <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm text-secondary text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
                  {blog.category}
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={blog.image} 
                  alt={blog.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8 flex flex-col flex-1">
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4 font-body">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-primary" />
                    {blog.date}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <User className="w-4 h-4 text-primary" />
                    {blog.author}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors font-heading leading-snug mb-6 flex-1">
                  <Link href={`/blog/${blog.id}`}>
                    {blog.title}
                  </Link>
                </h3>
                <Link href={`/blog/${blog.id}`} className="inline-flex items-center gap-2 text-secondary font-bold hover:text-primary transition-colors mt-auto">
                  Read More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
