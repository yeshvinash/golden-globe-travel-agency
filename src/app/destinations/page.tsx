import { Metadata } from "next";
import DestinationHero from "@/components/destinations/DestinationHero";
import DestinationGrid from "@/components/destinations/DestinationGrid";

export const metadata: Metadata = {
  title: "Destinations | Golden Globe Travels",
  description: "Explore our wide range of domestic and international destinations. The journey is the destination.",
};

export default function DestinationsPage() {
  return (
    <>
      <DestinationHero />
      <DestinationGrid />
    </>
  );
}
