"use client";

import { motion } from "framer-motion";
import { FileText, ClipboardList, CreditCard, Ban, HelpCircle, Scale, ShieldAlert, CheckCircle } from "lucide-react";

const SECTIONS = [
  {
    icon: ClipboardList,
    title: "Booking & Reservations",
    content: "All bookings are subject to availability and confirmation. A booking is only considered valid once a confirmation email has been sent and the required deposit or full payment is received. Users must provide accurate and complete information during the booking process."
  },
  {
    icon: CreditCard,
    title: "Payment Terms",
    content: "We accept various payment methods including credit/debit cards and bank transfers. Prices are subject to change until the booking is confirmed. Any additional fees or taxes not included in the initial price will be clearly communicated before final payment."
  },
  {
    icon: Ban,
    title: "Cancellation & Refunds",
    content: "Cancellation policies vary by package and service provider. Generally, cancellations made more than 30 days before departure are eligible for a partial refund. No-shows or cancellations within 24 hours of the trip are non-refundable. Please refer to your specific booking details for precise terms."
  },
  {
    icon: ShieldAlert,
    title: "User Responsibilities",
    content: "Travelers are responsible for ensuring they possess valid travel documents (passports, visas, health certificates). Golden Globe Travels is not liable for any issues arising from incomplete or invalid documentation. Users must also comply with the laws and regulations of the destination countries."
  },
  {
    icon: Scale,
    title: "Liability & Insurance",
    content: "While we strive for excellence, Golden Globe Travels acts only as an agent for the service providers (airlines, hotels, etc.). We are not liable for any injury, loss, or damage resulting from the acts or omissions of these third parties. We strongly recommend comprehensive travel insurance."
  },
  {
    icon: CheckCircle,
    title: "Governing Law",
    content: "These terms and conditions are governed by and construed in accordance with the laws of India. Any disputes arising out of or in connection with these terms shall be subject to the exclusive jurisdiction of the courts in Mumbai, Maharashtra."
  }
];

export default function TermsOfServicePage() {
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
            Terms of Service
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-primary text-lg font-medium max-w-2xl mx-auto"
          >
            Please read these terms carefully before using our services.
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
        {/* Introduction */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-card border border-gray-100 mb-12"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary">
              <FileText className="w-6 h-6" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 font-heading">Agreement to Terms</h2>
          </div>
          <div className="text-gray-600 font-body leading-relaxed space-y-4">
            <p>
              Welcome to Golden Globe Travels. By accessing our website and using our services, you agree to be bound by the following terms and conditions. These terms constitute a legally binding agreement between you and Golden Globe Travels.
            </p>
            <p>
              If you do not agree with any part of these terms, you must not use our services. We reserve the right to modify these terms at any time without prior notice. Your continued use of the services after changes are posted constitutes your acceptance of the new terms.
            </p>
          </div>
        </motion.div>

        {/* Detailed Sections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {SECTIONS.map((section, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-[2.5rem] p-8 shadow-soft border border-gray-100 hover:shadow-card transition-all duration-300 group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                  <section.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 font-heading">{section.title}</h3>
              </div>
              <p className="text-gray-600 font-body text-sm leading-relaxed">
                {section.content}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Support Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-secondary rounded-[2.5rem] p-8 md:p-12 text-white text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')] opacity-10" />
          <div className="relative z-10 max-w-3xl mx-auto">
            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <HelpCircle className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-3xl font-bold mb-4 font-heading">Need Clarification?</h2>
            <p className="text-gray-300 mb-8 font-body">
              Our terms are designed to protect both our travelers and our agency. If you have any questions or require further details about any of our policies, our team is here to help.
            </p>
            <a 
              href="/contact" 
              className="inline-block bg-primary hover:bg-primary-600 text-white font-bold py-4 px-10 rounded-2xl transition-all shadow-lg"
            >
              Contact Support
            </a>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
