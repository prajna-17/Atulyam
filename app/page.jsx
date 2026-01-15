import Hero from "./components/Hero";
import PropertyCategory from "./components/PropertyCategory";
import PropertySlider from "./components/PropertySlider";
import WideSelection from "./components/WideSelection";
import WhyChooseUs from "./components/WhyChooseUs";
import FeaturedProperties from "./components/FeaturedProperties";
import AboutStats from "./components/AboutStats";
import ClientsReview from "./components/ClientsReview";
import Reveal from "./components/Reveal";

export default function Home() {
  return (
    <>
      <Reveal>
        <Hero />
      </Reveal>

      <Reveal delay={0.1}>
        <PropertyCategory />
      </Reveal>

      <Reveal delay={0.1}>
        <PropertySlider />
      </Reveal>

      <Reveal delay={0.1}>
        <WideSelection />
      </Reveal>

      <Reveal delay={0.1}>
        <WhyChooseUs />
      </Reveal>

      <Reveal delay={0.1}>
        <FeaturedProperties />
      </Reveal>

      <Reveal delay={0.1}>
        <AboutStats />
      </Reveal>

      <Reveal delay={0.1}>
        <ClientsReview />
      </Reveal>
    </>
  );
}
