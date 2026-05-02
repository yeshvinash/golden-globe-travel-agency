"use client";

import { motion } from "framer-motion";
import { Shield, Eye, Lock, Share2, UserCheck, Cookie, Mail, Phone, MapPin, User, Download } from "lucide-react";

const SECTIONS = [
  {
    icon: Eye,
    title: "Information We Collect",
    items: [
      "Personal information (name, email, phone number)",
      "Travel preferences and requirements",
      "Payment information (processed securely)",
      "Travel documents and visa information",
      "Communication history with our team",
      "Website usage data and cookies"
    ]
  },
  {
    icon: Shield,
    title: "How We Use Your Information",
    items: [
      "Process and manage your travel bookings",
      "Provide customer support and assistance",
      "Send booking confirmations and updates",
      "Improve our services and website",
      "Comply with legal obligations",
      "Send promotional offers (with consent)"
    ]
  },
  {
    icon: Lock,
    title: "Data Security",
    items: [
      "SSL encryption for all data transmission",
      "Secure payment processing",
      "Regular security audits and updates",
      "Limited access to personal information",
      "Secure data storage practices",
      "Employee training on data protection"
    ]
  },
  {
    icon: Share2,
    title: "Information Sharing",
    items: [
      "We do not sell your personal information",
      "Share with travel partners for bookings",
      "Legal requirements and authorities",
      "Service providers under strict agreements",
      "With your explicit consent only",
      "Anonymous data for analytics"
    ]
  },
  {
    icon: UserCheck,
    title: "Your Rights",
    items: [
      "Access your personal information",
      "Request data correction or deletion",
      "Opt-out of marketing communications",
      "Withdraw consent at any time",
      "Request data portability",
      "File complaints with authorities"
    ]
  },
  {
    icon: Cookie,
    title: "Cookie Policy",
    items: [
      "Essential cookies for website functionality",
      "Analytics cookies to improve services",
      "Marketing cookies (with consent)",
      "Third-party cookies for bookings",
      "Cookie preferences management",
      "Browser settings for cookie control"
    ]
  }
];

export default function PrivacyPolicyPage() {
  return (
    <main className="pt-24 pb-20 bg-gray-50">
      {/* Hero Section */}
      <section className="bg-secondary py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="h-full w-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] bg-repeat" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6 font-heading"
          >
            Privacy Policy
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-primary text-lg font-medium max-w-2xl mx-auto"
          >
            Your privacy is important to us. Learn how we protect and handle your information.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-8 text-gray-400 text-sm font-bold uppercase tracking-widest"
          >
            Last updated: January 2025
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 -mt-12 relative z-20">
        {/* Commitment Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-card border border-gray-100 mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6 font-heading">Our Commitment to Privacy</h2>
          <div className="text-gray-600 font-body leading-relaxed space-y-4">
            <p>
              At Golden Globe Travels, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our services.
            </p>
            <p>
              By using our website and services, you consent to the data practices described in this policy. We may update this policy from time to time, and we will notify you of any changes by posting the new policy on this page.
            </p>
          </div>
        </motion.div>

        {/* Grid Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {SECTIONS.map((section, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-[2.5rem] p-8 shadow-soft border border-gray-100 hover:shadow-card transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                  <section.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 font-heading">{section.title}</h3>
              </div>
              <ul className="space-y-3">
                {section.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-600 font-body text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>


        {/* Call to Action Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-primary rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 -mr-12 -mt-12 w-64 h-64 rounded-full bg-white/10 blur-3xl transition-all duration-700 group-hover:scale-110" />
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-4 font-heading">Stay Updated</h2>
            <p className="text-white/80 max-w-2xl mb-8 font-body">
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the &quot;Last updated&quot; date.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-white text-primary font-bold py-4 px-8 rounded-2xl hover:bg-gray-100 transition-all shadow-lg">
                Subscribe to Updates
              </button>
              <button className="bg-primary-600 border border-white/20 text-white font-bold py-4 px-8 rounded-2xl hover:bg-primary-700 transition-all flex items-center gap-2">
                <Download className="w-5 h-5" />
                Download PDF
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
