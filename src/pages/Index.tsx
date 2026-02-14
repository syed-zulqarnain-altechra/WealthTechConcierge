import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import MeetSection from "@/components/MeetSection";
import ServicesSection from "@/components/ServicesSection";
import FinalCTA from "@/components/FinalCTA";

const Index = () => {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <ProblemSection />
        <MeetSection />
        <ServicesSection />
        <FinalCTA />
      </main>
    </>
  );
};

export default Index;
