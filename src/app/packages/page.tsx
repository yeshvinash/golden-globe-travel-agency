import { Metadata } from "next";
import PackagesHero from "@/components/packages/PackagesHero";
import PackageGrid from "@/components/packages/PackageGrid";

export const metadata: Metadata = {
  title: "Travel Packages | Golden Globe Travels",
  description: "Find your perfect getaway. Whether you are looking for a budget-friendly trip or a luxury excursion, we have the right package for you.",
};

export default function PackagesPage() {
  return (
    <>
      <PackagesHero />
      <PackageGrid />
    </>
  );
}
