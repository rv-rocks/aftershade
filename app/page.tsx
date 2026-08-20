import { CtaSection } from "@/components/common/CtaSection";
import { Hero } from "@/components/home/Hero";
import { TrustIndicators } from "@/components/home/TrustIndicators";
import { FeaturedArtwork } from "@/components/home/FeaturedArtwork";
import { GiftBanner } from "@/components/home/GiftBanner";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { HowItWorksPreview } from "@/components/home/HowItWorksPreview";
import { TestimonialPreview } from "@/components/home/TestimonialPreview";
import { whatsappLinks } from "@/lib/whatsapp";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustIndicators />
      <FeaturedArtwork />
      <GiftBanner />
      <WhyChooseUs />
      <HowItWorksPreview />
      <TestimonialPreview />
      <CtaSection
        title="Ready to turn a photo into a keepsake?"
        description="Order today and we’ll start sketching your memory."
        primary={{
          label: "Order Your Sketch",
          href: "/order",
          event: "order_click",
          params: { source: "home_cta" },
        }}
        secondary={{
          label: "Chat on WhatsApp",
          href: whatsappLinks.chat(),
          external: true,
          event: "whatsapp_click",
          params: { source: "home_cta" },
        }}
      />
    </>
  );
}