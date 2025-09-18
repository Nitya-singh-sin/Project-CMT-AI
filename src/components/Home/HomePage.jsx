import React from "react";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SituationImpactSection from "./components/SituationImpactSection";
import WaveDivider from "./components/WaveDivider";
import HealthBenefitsSection from "./components/HealthBenefitsSection";
import EmpireBlueWithFeatures from "./components/EmpireBlueWithFeatures"
import CompetitiveAdvantage from "./components/CompetitiveAdvantage";
import InnovationSection from "./components/InnovationSection";


const HomePage = () => {
  return (
    <main className="flex flex-col bg-[#d7e0e7]">
      <HeroSection />
      <AboutSection />
      <SituationImpactSection />
       <HealthBenefitsSection />

      <EmpireBlueWithFeatures/>
      <CompetitiveAdvantage/>
      <InnovationSection/>
     
    </main>
  );
};

export default HomePage;
