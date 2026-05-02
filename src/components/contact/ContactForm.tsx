"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";

export default function ContactForm() {
  const serviceOptions = [
    { value: "packages", label: "Tour Packages" },
    { value: "flights", label: "Flight Bookings" },
    { value: "visa", label: "Visa Services" },
    { value: "hotels", label: "Hotel Bookings" },
    { value: "other", label: "Other Inquiry" },
  ];

  return (
    <section className="py-24 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Contact Information Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col"
          >
            <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">Reach Out</span>
            <h2 className="text-4xl font-heading font-bold text-gray-900 mb-6">
              Let's Plan Your Next Adventure
            </h2>
            <p className="text-gray-600 font-body text-lg mb-12 leading-relaxed">
              Whether you have a question about our packages, need help with a visa application, or want to customize your dream vacation, our team is ready to assist you.
            </p>

            <div className="space-y-8 mb-12 flex-1">
              {/* Info Items */}
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white shadow-soft flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold font-heading text-gray-900 mb-2">Office Location</h4>
                  <p className="text-gray-600 font-body leading-relaxed">
                    123 Golden Globe Avenue<br />
                    Travel District, City Center<br />
                    India 400001
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white shadow-soft flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold font-heading text-gray-900 mb-2">Call Us (24/7)</h4>
                  <p className="text-gray-600 font-body leading-relaxed">
                    Main: <a href="tel:+917405450143" className="hover:text-primary transition-colors">+91 74054 50143</a><br />
                    Support: <a href="tel:+911234567890" className="hover:text-primary transition-colors">+91 12345 67890</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white shadow-soft flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold font-heading text-gray-900 mb-2">Email Us</h4>
                  <p className="text-gray-600 font-body leading-relaxed">
                    General: <a href="mailto:goldenglobetravelss@gmail.com" className="hover:text-primary transition-colors">goldenglobetravelss@gmail.com</a><br />
                    Bookings: <a href="mailto:nikunj@goldenglobetravels.com" className="hover:text-primary transition-colors">nikunj@goldenglobetravels.com</a>
                  </p>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div className="pt-8 border-t border-gray-200">
              <h4 className="font-bold text-gray-900 mb-4">Follow Our Journeys</h4>
              <div className="flex gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-full bg-white shadow-soft flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-all duration-300">
                    <MessageSquare className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[2rem] p-8 md:p-12 shadow-card border border-gray-100 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-50 rounded-full blur-3xl opacity-50 -z-10 -mr-32 -mt-32" />

            <h3 className="text-2xl font-bold font-heading text-gray-900 mb-8">Send Us A Message</h3>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="First Name" placeholder="John" />
                <Input label="Last Name" placeholder="Doe" />
              </div>

              <Input label="Email Address" type="email" placeholder="john@example.com" />

              <Select 
                label="Service of Interest" 
                options={serviceOptions} 
                placeholder="Select a service..."
              />

              <Textarea 
                label="Your Message" 
                placeholder="Tell us about your travel plans..." 
                rows={5}
              />

              <Button className="w-full gap-2 group mt-8">
                Send Inquiry 
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
