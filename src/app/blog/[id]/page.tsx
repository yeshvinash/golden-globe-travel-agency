"use client";

import { use } from "react";
import Link from "next/link";
import { Calendar, User, Clock, ArrowLeft, Share2, Mail, MessageCircle, Bookmark } from "lucide-react";
import { motion } from "framer-motion";

const BLOG_POSTS = [
  {
    id: "b1",
    title: "10 Hidden Gems in Europe for Your Next Summer Vacation",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop",
    date: "May 15, 2026",
    author: "Nikunj Patel",
    category: "Destinations",
    readTime: "5 min read",
    content: `
      Europe is full of famous landmarks, but beyond the Eiffel Tower and the Colosseum lie breathtaking hidden gems waiting to be discovered. If you're looking to escape the tourist crowds this summer, consider these ten secluded spots.

      ### 1. Vis, Croatia
      While most travelers flock to Hvar, the island of Vis offers a more authentic and quiet experience. Its crystal-clear waters and ancient stone architecture make it a Mediterranean paradise.

      ### 2. Gimmelwald, Switzerland
      Nestled high in the Bernese Oberland, this car-free village offers some of the most stunning mountain views in the world without the hustle of Interlaken.

      ### 3. Alentejo, Portugal
      Often overshadowed by the Algarve, Alentejo is the heart of Portugal’s wine country. Rolling hills, cork forests, and wild beaches await those who venture here.
    `
  },
  {
    id: "b2",
    title: "How to Pack Like a Pro: The Ultimate Luxury Travel Guide",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop",
    date: "April 28, 2026",
    author: "Golden Globe Team",
    category: "Travel Tips",
    readTime: "7 min read",
    content: `
      Luxury travel is as much about the journey as the destination. Packing effectively ensures you arrive in style and have everything you need for any occasion.

      ### The Golden Rule: Quality Over Quantity
      Invest in high-quality travel essentials. A few versatile pieces can be styled in multiple ways, reducing bulk while keeping you elegant.

      ### The Capsule Wardrobe
      Choose a color palette and stick to it. This allows for easy mixing and matching. Neutral tones like navy, beige, and white are perfect for a classic luxury look.
    `
  },
  {
    id: "b3",
    title: "Experiencing the Swiss Alps: Trains, Views, and Fondue",
    image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=2070&auto=format&fit=crop",
    date: "March 10, 2026",
    author: "Nikunj Patel",
    category: "Guides",
    readTime: "10 min read",
    content: `
      Switzerland is a country that seems designed for postcards. The best way to see it is by rail, utilizing the world-class Swiss Travel System.

      ### The Glacier Express
      Known as the slowest express train in the world, it connects Zermatt and St. Moritz. The panoramic windows offer unobstructed views of the alpine landscapes.

      ### Culinary Delights
      You can't visit the Alps without indulging in traditional cheese fondue. We recommend the small chalets in Gruyères for the most authentic experience.
    `
  }
];

export default function BlogDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const post = BLOG_POSTS.find((p) => p.id === id) || BLOG_POSTS[0];

  return (
    <main className="pt-24 pb-20 bg-white">
      {/* Article Header */}
      <section className="relative h-[60vh] min-h-[400px] flex items-end">
        <div className="absolute inset-0 z-0">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-white/80 hover:text-primary transition-colors mb-8 font-bold uppercase tracking-widest text-xs"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>
            <div className="flex items-center gap-4 mb-6">
              <span className="bg-primary text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
                {post.category}
              </span>
              <div className="flex items-center gap-1.5 text-white/80 text-sm font-medium">
                <Clock className="w-4 h-4" />
                {post.readTime}
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-8 font-heading leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-white/60 text-xs font-bold uppercase tracking-widest">Written by</p>
                  <p className="text-white font-bold">{post.author}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 border-l border-white/20 pl-8">
                <div>
                  <p className="text-white/60 text-xs font-bold uppercase tracking-widest">Published on</p>
                  <p className="text-white font-bold">{post.date}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16 max-w-7xl mx-auto">
            {/* Main Content */}
            <article className="lg:w-2/3">
              <div className="prose prose-lg max-w-none prose-headings:font-heading prose-headings:font-bold prose-p:font-body prose-p:text-gray-600 prose-p:leading-relaxed prose-li:text-gray-600">
                {post.content.split('\n').map((line, i) => {
                  if (line.trim().startsWith('###')) {
                    return <h3 key={i} className="text-2xl font-bold text-gray-900 mt-12 mb-6">{line.replace('###', '').trim()}</h3>;
                  }
                  if (line.trim()) {
                    return <p key={i} className="mb-6">{line.trim()}</p>;
                  }
                  return null;
                })}
              </div>

              {/* Share & Tags */}
              <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-4">
                  <span className="text-gray-400 font-bold text-sm uppercase tracking-widest">Share this:</span>
                  <div className="flex gap-2">
                    <button className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white transition-all"><Share2 className="w-5 h-5" /></button>
                    <button className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white transition-all"><MessageCircle className="w-5 h-5" /></button>
                    <button className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white transition-all"><Mail className="w-5 h-5" /></button>
                    <button className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white transition-all"><Share2 className="w-5 h-5" /></button>
                  </div>
                </div>
                <button className="flex items-center gap-2 text-secondary font-bold hover:text-primary transition-colors">
                  <Bookmark className="w-5 h-5" />
                  Save for Later
                </button>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="lg:w-1/3">
              <div className="sticky top-32 space-y-12">
                {/* Author Card */}
                <div className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100">
                  <h4 className="text-xl font-bold text-gray-900 font-heading mb-6">About the Author</h4>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 rounded-full bg-secondary-100 flex items-center justify-center text-secondary">
                      <User className="w-8 h-8" />
                    </div>
                    <div>
                      <p className="text-gray-900 font-bold">{post.author}</p>
                      <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Senior Travel Expert</p>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm font-body leading-relaxed">
                    Passionate about discovering the world's most exclusive destinations and sharing them with discerning travelers.
                  </p>
                </div>

                {/* Newsletter */}
                <div className="bg-secondary p-8 rounded-[2rem] text-white">
                  <h4 className="text-xl font-bold font-heading mb-4 text-white">Never Miss a Guide</h4>
                  <p className="text-gray-400 text-sm mb-8 font-body">
                    Join our exclusive list for the latest luxury travel insights and early access to packages.
                  </p>
                  <div className="space-y-4">
                    <input
                      type="email"
                      placeholder="Your email address"
                      className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white placeholder:text-white/40 focus:outline-none focus:border-primary transition-all"
                    />
                    <button className="w-full bg-primary hover:bg-primary-600 text-white font-bold py-3 rounded-xl transition-all shadow-lg">
                      Subscribe Now
                    </button>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
