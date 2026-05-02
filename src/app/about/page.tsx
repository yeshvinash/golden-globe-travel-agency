import WhoWeAre from "@/components/about/WhoWeAre";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Team from "@/components/about/Team";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Golden Globe Travels",
  description: "Learn more about Golden Globe Travels, our mission, vision, and the team dedicated to making your travel dreams a reality.",
};

export default function AboutPage() {
  return (
    <>
      <div className="bg-secondary py-20 mt-16 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-white font-heading mb-4">About Us</h1>
          <p className="text-primary text-lg font-medium tracking-widest uppercase">The Luxury Travel Adviser</p>
        </div>
      </div>
      <WhoWeAre />
      <WhyChooseUs />
      <Team />
    </>
  );
}
