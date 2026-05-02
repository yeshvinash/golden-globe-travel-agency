import { Metadata } from "next";
import ServicesHero from "@/components/services/ServicesHero";
import ServicesGrid from "@/components/services/ServicesGrid";

export const metadata: Metadata = {
  title: "Our Services | Golden Globe Travels",
  description: "From flight bookings to tailored luxury experiences, we provide a comprehensive suite of travel services.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesGrid />
    </>
  );
}
