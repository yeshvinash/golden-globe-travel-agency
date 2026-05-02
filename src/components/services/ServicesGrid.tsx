"use client";

import { motion } from "framer-motion";
import { Plane, Building2, BookOpen, TrainFront, BusFront, Shield, Anchor, FileText, Globe, Map } from "lucide-react";
import Link from "next/link";

const SERVICES = [
  { id: "air", title: "Air Ticketing", icon: Plane, description: "Domestic and international flight bookings with competitive rates and 24/7 assistance." },
  { id: "hotels", title: "Hotels Bookings", icon: Building2, description: "From boutique stays to 5-star luxury resorts, we secure the best rooms and exclusive perks." },
  { id: "visa", title: "Visa Services", icon: FileText, description: "End-to-end visa application assistance for tourist and business visas globally." },
  { id: "passport", title: "Passport Services", icon: BookOpen, description: "Hassle-free support for new passport applications, renewals, and expedited services." },
  { id: "train", title: "Train Bookings", icon: TrainFront, description: "Convenient rail ticketing across the country, ensuring comfortable and scenic journeys." },
  { id: "bus", title: "Bus/Volvo Bookings", icon: BusFront, description: "Premium AC Volvo and sleeper bus reservations for comfortable inter-city travel." },
  { id: "insurance", title: "Travel Insurance", icon: Shield, description: "Comprehensive travel coverage for medical emergencies, trip cancellations, and lost baggage." },
  { id: "cruise", title: "Cruise Bookings", icon: Anchor, description: "Luxury cruise itineraries featuring ocean voyages, river cruises, and expedition ships." },
  { id: "eurail", title: "Eurail Passes", icon: Globe, description: "Flexible train travel across Europe. We help you choose the right pass for your itinerary." },
  { id: "swiss", title: "Swiss Passes", icon: Map, description: "Unlimited travel on the Swiss Travel System network including premium panoramic trains." },
];

import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export default function ServicesGrid() {
  return (
    <section className="py-24 bg-gray-50 min-h-screen relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-40 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-40 right-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <Badge variant="primary" className="mb-4">Solutions</Badge>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-6"
          >
            Everything You Need, <span className="text-primary">Under One Roof</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 font-body text-lg leading-relaxed"
          >
            We take the stress out of travel planning by offering a complete suite of services tailored to your specific needs.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full border-none shadow-soft hover:shadow-card hover:-translate-y-2 transition-all duration-500 group">
                <CardContent className="p-8 flex flex-col h-full">
                  <div className="w-16 h-16 rounded-2xl bg-secondary/5 flex items-center justify-center text-secondary group-hover:bg-primary group-hover:text-white transition-all duration-500 mb-8 shadow-sm">
                    <service.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold font-heading text-gray-900 mb-4 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-500 font-body text-sm leading-relaxed mb-8 flex-1">
                    {service.description}
                  </p>
                  <Link 
                    href={`/services/${service.id}`}
                    className="text-secondary font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:text-primary transition-all group/link"
                  >
                    Details
                    <span className="w-8 h-8 rounded-full bg-secondary/5 group-hover:bg-primary/10 flex items-center justify-center transition-all group-hover/link:translate-x-1">
                      &rarr;
                    </span>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
