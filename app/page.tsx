
import {
  OverviewSection,
  WhySection,
  TokenomicsSection,
  RoadmapSection,
  TrustSection,
  CTASection,
  FAQSection,
  FooterSection,
} from "../components/HeroSection";

export default function Page() {
  return (
    <div className="space-y-16 pt-20">
      <OverviewSection />
      <WhySection />
      <TokenomicsSection />
      <RoadmapSection />
      <TrustSection />
      <CTASection />
      <FAQSection />
      <FooterSection />
    </div>
  );
}
