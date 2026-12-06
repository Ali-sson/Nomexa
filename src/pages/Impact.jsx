import Hero from "../components/Hero";
import HeroImpact from "../assets/HeroImpact.webp";
import ImpactAtGlance from "../components/ImpactAtGlance";
import ImpactAreas from "../components/ImpactAreas";
import FeaturedProject from "../components/FeaturedProject";
import SustainableGoals from "../components/SustainableGoals";
import OurReach from "../components/OurReach";
import PartnerCTA from "../components/PartnerCTA";
import DefaultBackground from "../assets/ctaimg.png";
import Footer from "../components/Footer";

function Impact() {
  return (
    <>

  <Hero
      eyebrow="Our Impact"
      title={
        <>
          Real Solution
          <br />
          Real People{" "} <br/>
          <span className="text-[#78BE44]">
            Lasting Change
          </span>
        </>
      }
      description="At Nomexa, our Impact goes beyond technology. We are helping Farmers, Communities and the environment build a more resilient food-secure future"
      backgroundImage={HeroImpact}
      primaryButtonText= "Our Approach"
     primaryButtonLink={false}
      secondaryButtonText= {false}
      secondaryButtonLink= {false}
      badgeTitle={false}
      badgeDescription={false}
     showCTA={true}
     showBadge={false}
    heroImageClassName="relative flex min-h-[540px] items-center overflow-hidden bg-cover bg-left md:min-h-[600px] lg:min-h-[620px]"
    
    />

    <ImpactAtGlance />

    <ImpactAreas />

    <FeaturedProject />

    <SustainableGoals />

    <OurReach />

    <PartnerCTA
  backgroundImage={DefaultBackground}
  eyebrow="LET'S CREATE IMPACT TOGETHER"
  title="Partner With Us for Greater Impact"
  description="We welcome partners, investors, and organisation who share our vision for a more resilient and food-secure future."
  buttonText="Start a Partnership Conversation"
  buttonLink="/contact"
/>

<Footer/>
    </>
  );
}
    

export default Impact