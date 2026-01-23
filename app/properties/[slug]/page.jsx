import PropertyHero from "../../components/properties/PropertyHero";
import PropertyDetails from "../../components/properties/PropertyDetails";
import Amenities from "../../components/properties/Amenities";
import MapSection from "../../components/properties/MapSection";
import Reveal from "../../components/Reveal";
import { properties } from "@/data/data";

export default async function PropertiesPage(props) {
  const params = await props.params;
  const property = properties.find((p) => p.slug === params.slug);

  if (!property) {
    return <div className="text-center mt-20">Property not found</div>;
  }

  return (
    <main>
      <Reveal>
        <PropertyHero property={property} />
      </Reveal>

      <Reveal delay={0.1}>
        <PropertyDetails property={property} />
      </Reveal>

      <Reveal delay={0.1}>
        <Amenities property={property} />
      </Reveal>

      <Reveal delay={0.1}>
        <MapSection property={property} />
      </Reveal>
    </main>
  );
}
