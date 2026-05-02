import Link from "next/link";
import { Plane, Building2, BookOpen, TrainFront, BusFront, Shield, Anchor, FileText } from "lucide-react";

const SERVICES = [
  { id: "air", title: "Air Ticketing", icon: Plane, href: "/services/air-ticketing" },
  { id: "hotels", title: "Hotels Bookings", icon: Building2, href: "/services/hotels" },
  { id: "visa", title: "Visa Services", icon: FileText, href: "/services/visa" },
  { id: "passport", title: "Passport Services", icon: BookOpen, href: "/services/passport" },
  { id: "train", title: "Train Bookings", icon: TrainFront, href: "/services/train" },
  { id: "bus", title: "Bus/Volvo", icon: BusFront, href: "/services/bus" },
  { id: "insurance", title: "Travel Insurance", icon: Shield, href: "/services/insurance" },
  { id: "cruise", title: "Cruise Bookings", icon: Anchor, href: "/services/cruise" },
];

export default function QuickLinks() {
  return (
    <section className="py-16 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-brand-navy mb-4">
            Our Premium Services
          </h2>
          <div className="h-1 w-24 bg-brand-gold mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {SERVICES.map((service) => (
            <Link 
              key={service.id} 
              href={service.href}
              className="group flex flex-col items-center justify-center p-6 bg-brand-light rounded-2xl hover:bg-brand-navy hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className="w-16 h-16 mb-4 rounded-full bg-white flex items-center justify-center text-brand-navy group-hover:text-brand-gold transition-colors shadow-sm">
                <service.icon className="w-8 h-8" />
              </div>
              <h3 className="text-center font-semibold text-brand-navy group-hover:text-white transition-colors">
                {service.title}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
