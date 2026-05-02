"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";

export default function WhoWeAre() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative h-[600px] w-full rounded-[3rem] overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" 
                alt="Golden Globe Travels Team" 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-8 left-8 z-20 bg-white/90 backdrop-blur-md p-8 rounded-[2rem] shadow-xl max-w-xs border border-white/20">
                <div className="text-primary font-bold text-5xl mb-2 font-heading tracking-tighter">15+</div>
                <div className="text-gray-900 font-bold font-body leading-tight">Years of Crafting Luxury Journeys</div>
              </div>
            </div>
            
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl -z-10" />
          </motion.div>

          {/* Content Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-1/2"
          >
            <Badge variant="primary" className="mb-4">Our Story</Badge>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-8 leading-tight">
              Redefining the Art of Travel Since 2010
            </h2>
            
            <div className="space-y-6 text-gray-600 font-body text-lg mb-10 leading-relaxed">
              <p>
                Golden Globe Travels was founded with a simple yet profound vision: to make every journey an unforgettable story. What started as a small boutique agency has grown into a premier luxury travel advisory, serving thousands of clients worldwide.
              </p>
              <p>
                Our history is built on a passion for exploration and an unwavering commitment to personalized service. We don't just book flights and hotels; we craft bespoke experiences that resonate with your individual desires. 
              </p>
            </div>

            <Card className="bg-gray-50 border-none">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold font-heading text-gray-900 mb-8 flex items-center gap-3">
                  <span className="w-1.5 h-6 bg-primary rounded-full block"></span>
                  Mission & Vision
                </h3>
                
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="mt-1 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg mb-2">Our Mission</h4>
                      <p className="text-gray-600 font-body leading-relaxed">
                        To deliver seamless, tailor-made travel experiences that exceed expectations, prioritizing luxury, comfort, and personalized care.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="mt-1 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg mb-2">Our Vision</h4>
                      <p className="text-gray-600 font-body leading-relaxed">
                        To be the world's most trusted and innovative luxury travel adviser, inspiring people to explore the globe with elegance.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
