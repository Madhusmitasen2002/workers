import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { CtaSection } from "@/components/home/cta-section";
import { HeroSection } from "@/components/home/hero-section";
import { HowItWorksSection } from "@/components/home/how-it-works-section";
import { OpportunitiesSection } from "@/components/home/opportunities-section";
import { PayoutsFaqSection } from "@/components/home/payouts-faq-section";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-transparent text-foreground">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <HowItWorksSection />
        <OpportunitiesSection />
        <PayoutsFaqSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
