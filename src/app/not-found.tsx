"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Compass, Home, Search, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-secondary flex items-center justify-center relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[500px] h-[500px] rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[500px] h-[500px] rounded-full bg-accent/10 blur-3xl" />
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="h-full w-full bg-[url('https://www.transparenttextures.com/patterns/world-map.png')] bg-center bg-no-repeat bg-contain" />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-12 inline-block"
        >
          <div className="w-32 h-32 md:w-48 md:h-48 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center relative group">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Compass className="w-16 h-16 md:w-24 md:h-24 text-primary opacity-50" />
            </motion.div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-5xl md:text-7xl font-bold text-white font-heading">404</span>
            </div>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl md:text-6xl font-bold text-white mb-6 font-heading"
        >
          Lost in Destination?
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto mb-12 font-body"
        >
          Even the most seasoned travelers take a wrong turn sometimes. The page you&apos;re looking for has embarked on its own journey.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link
            href="/"
            className="flex items-center gap-3 bg-primary hover:bg-primary-600 text-white font-bold py-4 px-8 rounded-full transition-all shadow-lg shadow-primary/20 group"
          >
            <Home className="w-5 h-5" />
            Return Home
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            href="/packages"
            className="flex items-center gap-3 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20 font-bold py-4 px-8 rounded-full transition-all"
          >
            <Search className="w-5 h-5" />
            Explore Packages
          </Link>
        </motion.div>
      </div>

      {/* Floating Decorative Elements */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          x: [0, 10, 0]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 hidden lg:block opacity-20"
      >
        <div className="w-12 h-12 rounded-full border-2 border-primary" />
      </motion.div>

      <motion.div
        animate={{
          y: [0, 30, 0],
          x: [0, -15, 0]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-1/4 hidden lg:block opacity-20"
      >
        <div className="w-8 h-8 rotate-45 border-2 border-accent" />
      </motion.div>
    </div>
  );
}
