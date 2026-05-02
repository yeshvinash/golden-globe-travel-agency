"use client";

import { motion } from "framer-motion";
import { HeadphonesIcon, ShieldCheck, Map, Globe, Award, Heart } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";

const FEATURES = [
  {
    icon: HeadphonesIcon,
    title: "24/7 VIP Support",
    description: "Our dedicated travel concierges are available around the clock, ensuring peace of mind at every step of your journey.",
    color: "bg-blue-50 text-blue-600"
  },
  {
    icon: ShieldCheck,
    title: "Unmatched Value",
    description: "Exclusive partnerships with global luxury brands allow us to offer premium perks and the best price guarantees.",
    color: "bg-green-50 text-green-600"
  },
  {
    icon: Map,
    title: "Bespoke Itineraries",
    description: "We don't do 'off-the-shelf'. Every trip is handcrafted from scratch to align with your unique travel DNA.",
    color: "bg-purple-50 text-purple-600"
  },
  {
    icon: Globe,
    title: "Global Expertise",
    description: "With local experts in over 100 countries, we provide insider access to hidden gems and private experiences.",
    color: "bg-orange-50 text-orange-600"
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary/5 rounded-full blur-[120px] -mr-32 -mt-32" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-secondary/5 rounded-full blur-[100px] -ml-20 -mb-20" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

          {/* Visual Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-5/12 relative"
          >
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1504150558240-0b4fd8946624?q=80&w=764&auto=format&fit=crop"
                alt="Luxury Travel Experience"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent" />
            </div>

            {/* Floating Stat Cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-8 -right-8 bg-white p-8 rounded-[2rem] shadow-card border border-gray-100 max-w-[240px]"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900 font-heading">#1</p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Luxury Agency</p>
                </div>
              </div>
              <p className="text-gray-600 text-xs font-body leading-relaxed">
                Voted best luxury travel agency for 3 consecutive years.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: -20 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="absolute top-12 -left-12 bg-secondary p-6 rounded-[2rem] shadow-xl text-white hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Heart className="w-5 h-5 fill-white" />
                </div>
                <p className="font-bold font-heading">Trusted by 50k+ Travelers</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <div className="w-full lg:w-7/12">
            <div className="mb-12">
              <Badge variant="primary" className="mb-4">The Excellence Standard</Badge>
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-6 leading-tight">
                Why Discerning Travelers <br />
                <span className="text-primary">Choose Golden Globe</span>
              </h2>
              <p className="text-gray-600 font-body text-lg leading-relaxed max-w-xl">
                We believe travel should be more than just a destination. It's about the seamless orchestration of moments that last a lifetime.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {FEATURES.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full border-none shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300 group">
                    <CardContent className="p-8">
                      <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                        <feature.icon className="w-7 h-7" />
                      </div>
                      <h3 className="text-xl font-bold font-heading text-gray-900 mb-3">
                        {feature.title}
                      </h3>
                      <p className="text-gray-500 font-body text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
