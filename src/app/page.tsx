import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";
import { FloatingWhatsApp } from "@/components/common/FloatingWhatsApp";
import { HeroSection } from "@/components/sections/HeroSection";
import { FacilitiesSection } from "@/components/sections/FacilitiesSection";
import { MembershipSection } from "@/components/sections/MembershipSection";
import { TransformationsSection } from "@/components/sections/TransformationsSection";
import { TrainersSection } from "@/components/sections/TrainersSection";
import { RulesSection } from "@/components/sections/RulesSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { TrialSection } from "@/components/sections/TrialSection";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FacilitiesSection />
        <MembershipSection />
        <TransformationsSection />
        <TrainersSection />
        <RulesSection />
        <FaqSection />
        <TrialSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
