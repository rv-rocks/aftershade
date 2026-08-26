import { Hero } from "@/components/home/Hero";
import { TrustIndicators } from "@/components/home/TrustIndicators";
import { FeaturedArtwork } from "@/components/home/FeaturedArtwork";
import { GiftBanner } from "@/components/home/GiftBanner";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { HowItWorksPreview } from "@/components/home/HowItWorksPreview";
import { TestimonialPreview } from "@/components/home/TestimonialPreview";
import { CTASection } from "@/components/layout/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustIndicators />
      <FeaturedArtwork />
      <GiftBanner />
      <WhyChooseUs />
      <HowItWorksPreview />
      <TestimonialPreview />
      <CTASection />
    </>
  );
}