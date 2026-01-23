import HeroSection from "@/app/components/about/HeroSection";
import AboutIntro from "@/app/components/about/AboutIntro";
import MissionVisionValues from "@/app/components/about/MissionVisionValues";
import SuccessStory from "@/app/components/about/SuccessStory";
import TeamSection from "@/app/components/about/TeamSection";
import Reveal from "@/app/components/Reveal";

const AboutPage = () => {
  return (
    <>
      <Reveal>
        <HeroSection />
      </Reveal>

      <Reveal delay={0.1}>
        <AboutIntro />
      </Reveal>

      <Reveal delay={0.15}>
        <MissionVisionValues />
      </Reveal>

      <Reveal delay={0.15}>
        <SuccessStory />
      </Reveal>

      {/* <Reveal delay={0.15}>
        <TeamSection />
      </Reveal> */}
    </>
  );
};

export default AboutPage;
