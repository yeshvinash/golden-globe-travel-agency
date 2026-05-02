"use client";

import { motion } from "framer-motion";
import { Globe } from "lucide-react";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9998] bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center">
      <motion.div
        animate={{ 
          rotate: 360,
          scale: [1, 1.2, 1]
        }}
        transition={{ 
          rotate: { duration: 2, repeat: Infinity, ease: "linear" },
          scale: { duration: 1, repeat: Infinity, ease: "easeInOut" }
        }}
        className="text-primary"
      >
        <Globe className="w-16 h-16" />
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
        className="mt-4 text-secondary font-bold font-heading tracking-widest uppercase text-sm"
      >
        Preparing Your Journey...
      </motion.p>
    </div>
  );
}
