import { Metadata } from "next";
import PackageHeader from "@/components/packages/detail/PackageHeader";
import PackageGallery from "@/components/packages/detail/PackageGallery";
import BookingWidget from "@/components/packages/detail/BookingWidget";
import PackageContent from "@/components/packages/detail/PackageContent";
import PackageItinerary from "@/components/packages/detail/PackageItinerary";
import PackageMap from "@/components/packages/detail/PackageMap";
import RelatedTours from "@/components/packages/detail/RelatedTours";
import PackageReviews from "@/components/packages/detail/PackageReviews";

export const metadata: Metadata = {
  title: "Vintage Double Decker Bus Tour | Golden Globe Travels",
  description: "Experience the magic of London with our vintage double decker bus tour and Thames river cruise.",
};

const MOCK_DATA = {
  title: "Vintage Double Decker Bus Tour & Thames River Cruise",
  location: "London, United Kingdom",
  rating: 4.30,
  reviews: 1245,
  price: "$78.90",
  images: [
    "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1529655683826-aba9b3e77383?q=80&w=1965&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1486299267070-83823f5448dd?q=80&w=2071&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1520986606214-8b456906c813?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?q=80&w=2070&auto=format&fit=crop",
  ],
  description: "Set off on a journey through the heart of London, where history meets modern elegance. Our vintage double-decker bus tour offers a unique perspective on the city's most iconic landmarks, followed by a serene cruise along the historic River Thames.",
  activity: [
    "Climb aboard an authentic 1960s vintage Routemaster bus.",
    "See iconic sights including Big Ben, the Houses of Parliament, and the Tower of London.",
    "Enjoy a guided Thames River cruise with panoramic views of the skyline.",
    "Learn fascinating history from our expert live tour guides.",
  ],
  inclusions: [
    "Vintage Routemaster bus tour",
    "Thames River cruise ticket",
    "Professional live guide",
    "On-board commentary",
  ],
  exclusions: [
    "Food and drinks",
    "Hotel pickup and drop-off",
    "Gratuities",
  ],
  address: "Victoria Coach Station, London SW1W 9TP, UK",
};

export default function PackageDetailPage() {
  return (
    <main className="pt-24 pb-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <PackageHeader 
          title={MOCK_DATA.title} 
          location={MOCK_DATA.location} 
          rating={MOCK_DATA.rating} 
          reviews={MOCK_DATA.reviews} 
        />

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left Column (Content) */}
          <div className="w-full lg:w-2/3 space-y-12">
            <PackageGallery images={MOCK_DATA.images} />
            
            <PackageContent 
              description={MOCK_DATA.description}
              activity={MOCK_DATA.activity}
              inclusions={MOCK_DATA.inclusions}
              exclusions={MOCK_DATA.exclusions}
              details={[]}
            />

            <PackageItinerary />

            <PackageMap address={MOCK_DATA.address} />

            <RelatedTours title="Related Tours in Turkey" />
            <RelatedTours title="Related Tours in London" />

            <PackageReviews />
          </div>

          {/* Right Column (Sidebar) */}
          <div className="w-full lg:w-1/3">
            <BookingWidget price={MOCK_DATA.price} />
          </div>
        </div>
      </div>
    </main>
  );
}
