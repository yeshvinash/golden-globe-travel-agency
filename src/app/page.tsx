import Hero from "@/components/home/Hero";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Highlights from "@/components/home/Highlights";
import TestimonialPreview from "@/components/home/TestimonialPreview";
import BlogHighlights from "@/components/home/BlogHighlights";
import Newsletter from "@/components/home/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <WhyChooseUs />
      <Highlights />
      <TestimonialPreview />
      <BlogHighlights />
      <Newsletter />
    </>
  );
}
