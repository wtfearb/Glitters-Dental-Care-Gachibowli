import { BUSINESS_INFO } from "@/lib/business";
import { TopPreviewBanner } from "@/components/TopPreviewBanner";
import { SiteHeader } from "@/components/SiteHeader";
import { HeroSection } from "@/components/HeroSection";
import { TrustStrip } from "@/components/TrustStrip";
import { ServicesGrid } from "@/components/ServicesGrid";
import { DoctorProofSection } from "@/components/DoctorProofSection";
import { LocationAmenitiesSection } from "@/components/LocationAmenitiesSection";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileStickyBar } from "@/components/MobileStickyBar";

const DAYS_OF_WEEK = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: BUSINESS_INFO.name,
    telephone: BUSINESS_INFO.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_INFO.address,
      addressLocality: "Gachibowli, Hyderabad",
      addressRegion: "Telangana",
      postalCode: "500032",
      addressCountry: "IN",
    },
    hasMap: BUSINESS_INFO.mapsUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [...DAYS_OF_WEEK],
        opens: "09:30",
        closes: "21:30",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: BUSINESS_INFO.rating.toFixed(1),
      reviewCount: BUSINESS_INFO.reviewCount,
    },
    paymentAccepted: "Google Pay, NFC Mobile Payments",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TopPreviewBanner />
      <SiteHeader />
      <main>
        <HeroSection />
        <TrustStrip />
        <ServicesGrid />
        <DoctorProofSection />
        <LocationAmenitiesSection />
      </main>
      <SiteFooter />
      <MobileStickyBar />
    </>
  );
}
