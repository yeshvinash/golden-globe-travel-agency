"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import Image from "next/image";
import TeamImg from "../../assets/images/about_profile.png"

import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";

export default function Team() {
  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="primary" className="mb-4">The Experts</Badge>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-6"
          >
            Meet Our Team
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 max-w-2xl mx-auto font-body text-lg"
          >
            Dedicated professionals committed to curating the perfect journey for you.
          </motion.p>
        </div>

        {/* Highlighted Team Member - Nikunj Patel */}
        <Card className="max-w-6xl mx-auto overflow-hidden border-none flex flex-col md:flex-row shadow-card">
          <div className="w-full md:w-2/5 relative h-[500px] md:h-auto bg-secondary">
            <div className="absolute inset-0 opacity-80 group">
              <Image
                src={TeamImg}
                alt="Nikunj Patel"
                className="group-hover:scale-105 transition-all duration-700 w-full h-full object-cover mix-blend-overlay"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/20 to-transparent" />

            <div className="absolute bottom-10 left-10 right-10">
              <h3 className="text-4xl font-bold text-white font-heading mb-2">Nikunj Patel</h3>
              <p className="text-primary bg-primary/10 text-primary border-primary/20 font-body mb-8 leading-relaxed text-lg">Lead Travel Agent & Founder</p>
            </div>
          </div>

          <CardContent className="w-full md:w-3/5 p-10 md:p-16 flex flex-col justify-center">
            <h4 className="text-2xl font-bold text-gray-900 font-heading mb-6 leading-tight">Your Personal Luxury Travel Adviser</h4>
            <p className="text-gray-600 font-body mb-8 leading-relaxed text-lg">
              With over a decade of experience in the luxury travel industry, Nikunj Patel has built Golden Globe Travels on a foundation of trust, expertise, and a genuine passion for discovering the world. He personally oversees all VIP itineraries, ensuring every detail from your first flight to your final hotel stay is nothing short of perfection.
            </p>

            <blockquote className="border-l-4 border-primary pl-6 py-2 mb-10 italic text-gray-700 font-body text-lg">
              "The Journey is the destination. My goal is to make sure your journey is as magnificent as the places you visit."
            </blockquote>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-10 border-t border-gray-100">
              <a href="tel:+917405450143" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Call Anytime</p>
                  <p className="text-gray-900 font-bold font-body group-hover:text-primary transition-colors">+91 74054 50143</p>
                </div>
              </a>
              <a href="mailto:nikunj@goldenglobetravels.com" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Email Directly</p>
                  <p className="text-gray-900 font-bold font-body group-hover:text-secondary transition-colors">nikunj@goldenglobetravels.com</p>
                </div>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
