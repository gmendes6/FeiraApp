import Navigation from "@/components/ui/navigation";
import {
  HeroSection as HeroSection,
  HowItWorks as HowItWorksSection,
  WhoIndicate as WhoIndicateSection,
  RewardsSection as RewardsSection,
  ReferralFormSection as ReferralFormSection,
  FaqSection as FAQSection,
  FooterSection as FooterSection,
  RegulamentoSection as RegulamentoSection,
  // WelcomeSection as WelcomeSection,
} from "@/components";
const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Anchor para navegação "Início" */}
      <div
        id="top"
        className="absolute inset-0 pointer-events-none -mt-20"
        aria-hidden
      />
      <Navigation />
      {/* <WelcomeSection /> */}
      <HeroSection />
      <HowItWorksSection />
      <WhoIndicateSection />
      <RewardsSection />
      <ReferralFormSection />
      <RegulamentoSection />
      <FAQSection />
      <FooterSection />
    </div>
  );
};

export default Index;
