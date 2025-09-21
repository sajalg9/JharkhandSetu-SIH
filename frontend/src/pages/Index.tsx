import Hero from "@/components/Hero";
import Destinations from "@/components/Destinations";
import Features from "@/components/Features";
import LocalMarketplace from "@/components/LocalMarketplace";
import CulturalExperiences from "@/components/CulturalExperiences";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <div id="destinations">
        <Destinations />
      </div>
      <div id="features">
        <Features />
      </div>
      <div id="marketplace">
        <LocalMarketplace />
      </div>
      <div id="cultural-experiences">
        <CulturalExperiences />
      </div>
      <div id="about">
        <Footer />
      </div>
    </div>
  );
};

export default Index;
