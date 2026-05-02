"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronDown, HelpCircle, Plane, CreditCard, ShieldCheck, User, MessageSquare } from "lucide-react";

const FAQ_CATEGORIES = [
  { id: "general", name: "General", icon: HelpCircle },
  { id: "booking", name: "Booking", icon: Plane },
  { id: "payment", name: "Payment", icon: CreditCard },
  { id: "safety", name: "Safety & Security", icon: ShieldCheck },
  { id: "account", name: "Account", icon: User },
];

const FAQS = [
  {
    category: "general",
    question: "What services does Golden Globe Travels provide?",
    answer: "We offer comprehensive travel services including personalized tour packages, flight bookings, hotel reservations, visa assistance, and luxury travel advisory for individuals and groups worldwide."
  },
  {
    category: "general",
    question: "How can I contact your customer support?",
    answer: "You can reach our 24/7 support team via phone at +91 74054 50143, email at nikunj@goldenglobetravels.com, or through our live chat on the website."
  },
  {
    category: "booking",
    question: "Can I customize a travel package?",
    answer: "Yes, we specialize in tailor-made experiences. You can work with our travel experts to customize any itinerary according to your preferences, budget, and travel dates."
  },
  {
    category: "booking",
    question: "What documents do I need for international travel?",
    answer: "Typically, you need a passport valid for at least 6 months beyond your travel date and the necessary visas. Our team provides detailed document checklists for every booking."
  },
  {
    category: "payment",
    question: "What payment methods do you accept?",
    answer: "We accept all major credit/debit cards, bank transfers, and secure online payment gateways. For group bookings, we also offer flexible installment plans."
  },
  {
    category: "safety",
    question: "Is travel insurance included in the packages?",
    answer: "While some premium packages include basic coverage, we highly recommend purchasing comprehensive travel insurance. We can assist you in selecting the best plan for your trip."
  }
];

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/Accordion";

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredFaqs = FAQS.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "all" || faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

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
            How Can We Help?
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-primary text-lg font-medium max-w-2xl mx-auto mb-10"
          >
            Find answers to frequently asked questions about our services and travel planning.
          </motion.p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <Input 
              placeholder="Search for questions..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              icon={<Search className="w-6 h-6" />}
              className="rounded-full shadow-xl"
            />
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 -mt-10 relative z-20">
        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          <Button 
            variant={activeCategory === "all" ? "primary" : "ghost"}
            onClick={() => setActiveCategory("all")}
            className="rounded-full h-auto py-4 px-8"
          >
            All Questions
          </Button>
          {FAQ_CATEGORIES.map((cat) => (
            <Button 
              key={cat.id}
              variant={activeCategory === cat.id ? "primary" : "ghost"}
              onClick={() => setActiveCategory(cat.id)}
              className="rounded-full h-auto py-4 px-8"
            >
              <cat.icon className="w-5 h-5 mr-2" />
              {cat.name}
            </Button>
          ))}
        </div>

        {/* FAQ List */}
        <div className="max-w-3xl mx-auto">
          {filteredFaqs.length > 0 ? (
            <Accordion type="single" collapsible className="space-y-4">
              {filteredFaqs.map((faq, idx) => (
                <AccordionItem 
                  key={idx} 
                  value={`item-${idx}`}
                  className="bg-white rounded-[2rem] border border-gray-100 shadow-soft overflow-hidden"
                >
                  <AccordionTrigger className="hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent>
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <div className="text-center py-20 bg-white rounded-[3rem] shadow-soft border border-gray-100">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-10 h-10 text-gray-200" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No results found</h3>
              <p className="text-gray-500">Try searching with different keywords or browse categories.</p>
            </div>
          )}
        </div>

        {/* Support Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto mt-20 bg-white rounded-[3rem] p-10 md:p-16 text-center border border-gray-100 shadow-card relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16" />
          <div className="relative z-10">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8 text-primary">
              <MessageSquare className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4 font-heading">Still Have Questions?</h2>
            <p className="text-gray-600 mb-10 font-body max-w-md mx-auto">
              Our travel experts are ready to assist you with any inquiries about your upcoming journey.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a href="/contact">Contact Us</a>
              </Button>
              <Button variant="ghost" asChild size="lg" className="w-full sm:w-auto bg-gray-50">
                <a href="mailto:goldenglobetravelss@gmail.com">Email Support</a>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
