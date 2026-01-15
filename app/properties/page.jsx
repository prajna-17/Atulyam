import PropertyHero from "../components/properties/PropertyHero";
import PropertyDetails from "../components/properties/PropertyDetails";
import Amenities from "../components/properties/Amenities";
import MapSection from "../components/properties/MapSection";
import Reveal from "../components/Reveal";

export default function PropertiesPage() {
  return (
    <main>
      <Reveal>
        <PropertyHero />
      </Reveal>

      <Reveal delay={0.1}>
        <PropertyDetails />
      </Reveal>

      <Reveal delay={0.1}>
        <Amenities />
      </Reveal>

      <Reveal delay={0.1}>
        <MapSection />
      </Reveal>
    </main>
  );
}
