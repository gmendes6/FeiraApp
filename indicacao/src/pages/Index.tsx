import Navigation from "@/components/ui/navigation";
import HeroSection from "@/components/hero-section";
import HowItWorksSection from "@/components/how-it-works-section";
import RewardsSection from "@/components/rewards-section";
import ReferralFormSection from "@/components/referral-form-section";
import FAQSection from "@/components/faq-section";
import FooterSection from "@/components/footer-section";
const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Anchor para navegação "Início" */}
      <div id="top" className="absolute inset-0 pointer-events-none -mt-20" aria-hidden />
      <Navigation />
      <HeroSection />
      <HowItWorksSection />
      <RewardsSection />
      <ReferralFormSection />
      <FAQSection />
      <FooterSection />
    </div>
  );
};

export default Index;
