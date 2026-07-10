import {
  Hero,
  FeaturedMachinesSection,
  ServicesSection,
  BrandsSection,
  LatestAdsSection,
  LatestNewsSection,
  KnowledgeSection,
  WhyUsSection,
} from "@/features/home";

export default function HomePage() {
  return (
    <>
      <Hero />

      <FeaturedMachinesSection />

      <ServicesSection />

      <BrandsSection />

      <LatestAdsSection />

      <LatestNewsSection />

      <KnowledgeSection />

      <WhyUsSection />
    </>
  );
}