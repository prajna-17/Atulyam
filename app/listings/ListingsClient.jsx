"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { properties } from "@/data/data";

export default function ListingsClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const city = searchParams.get("city")?.toLowerCase();
  const type = searchParams.get("type")?.toLowerCase();
  const price = Number(searchParams.get("price"));

  const filteredProperties = properties.filter((p) => {
    const numericPrice = p.priceValue;

    return (
      (!city || p.city === city) &&
      (!type || p.type.toLowerCase() === type) &&
      (!price || numericPrice <= price)
    );
  });

  return (
    <div className="min-h-screen bg-[#f7f9fc] px-6 py-20">
      <div className="max-w-7xl mx-auto mb-16">
        <h1 className="text-4xl font-light text-[#0A1A4F]">
          {type ? type.toUpperCase() : "ALL"} Properties
          {city && ` in ${city.toUpperCase()}`}
        </h1>
        <p className="text-gray-600 mt-2">
          Showing premium listings curated for you
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
        {filteredProperties.map((property) => (
          <div
            key={property.id}
            onClick={() => router.push(`/properties/${property.slug}`)}
            className="group bg-white rounded-2xl overflow-hidden cursor-pointer
              transition-all duration-700 hover:-translate-y-4
              hover:shadow-[0_30px_80px_rgba(0,0,0,0.18)]"
          >
            <div className="relative h-[260px] overflow-hidden">
              <img
                src={property.images[0]}
                alt={property.name}
                className="w-full h-full object-cover transition-transform
                duration-700 group-hover:scale-110"
              />
              <span
                className="absolute bottom-4 right-4 bg-[#0A1A4F] text-white
                px-4 py-1 rounded-full text-xs"
              >
                {property.price}
              </span>
            </div>

            <div className="p-6">
              <h3 className="text-lg font-semibold text-[#0A1A4F]">
                {property.name}
              </h3>
              <p className="text-sm text-gray-500 mt-1">{property.location}</p>
            </div>
          </div>
        ))}
      </div>

      {filteredProperties.length === 0 && (
        <p className="text-center text-gray-500 mt-20">
          No properties found for this selection.
        </p>
      )}
    </div>
  );
}
