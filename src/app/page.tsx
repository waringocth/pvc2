import { HeroSection } from "@/components/sections/HeroSection";
import { StatsBar } from "@/components/sections/StatsBar";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhyUsSection } from "@/components/sections/WhyUsSection";
import { CTASection } from "@/components/sections/CTASection";

export default function Home() {
  return (
    <main className="home-layout">
      <HeroSection />
      <StatsBar />
      <ServicesSection />
      <AboutSection />
      <WhyUsSection />
      <CTASection />
    </main>
  );
}

