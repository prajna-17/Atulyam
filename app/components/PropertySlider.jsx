"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import PropertyCard from "./PropertyCard";
import { properties } from "@/data/data";

export default function PropertySlider() {
  const router = useRouter();

  // ✅ Take TOP 3 properties only
  const topProperties = useMemo(() => {
    return properties.slice(0, 3).map((p) => ({
      title: p.name,
      image: p.images?.[0] || "/img/hero.jpeg", // ✅ ALWAYS valid
      beds: p.configuration?.bhk || "—",
      baths: "—",
      area: p.configuration?.size || "—",
      parking: "—",
      location: p.location,
      price: p.price,
      slug: p.slug,
    }));
  }, []);

  const [active, setActive] = useState(Math.floor(topProperties.length / 2));

  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-2xl font-semibold mb-3 text-black">
          Explore Our Properties
        </h2>

        <p className="text-blue-400 mb-14">
          Enjoy the variety of premium properties in the market
        </p>

        {/* ================= MOBILE STACK (UNCHANGED) ================= */}
        <div className="flex flex-col gap-10 lg:hidden">
          {topProperties.map((item, i) => (
            <div
              key={i}
              onClick={() => router.push(`/properties/${item.slug}`)}
              className="cursor-pointer"
            >
              <PropertyCard data={item} active />
            </div>
          ))}
        </div>

        {/* ================= DESKTOP SLIDER (UNCHANGED) ================= */}
        <div className="relative overflow-hidden w-full hidden lg:block">
          <div
            className="flex transition-transform duration-500 ease-out gap-10"
            style={{
              transform: `translateX(calc(50% - ${active * 320}px - 150px))`,
            }}
          >
            {topProperties.map((item, i) => (
              <div
                key={i}
                onClick={() => {
                  if (i === active) {
                    // second click → go to property page
                    router.push(`/properties/${item.slug}`);
                  } else {
                    // first click → bring to center only
                    setActive(i);
                  }
                }}
                className={`cursor-pointer transition-all duration-500 ${
                  i === active
                    ? "scale-110 opacity-100 z-10"
                    : "scale-90 opacity-50"
                }`}
                style={{ width: "300px" }}
              >
                <PropertyCard data={item} active={i === active} />
              </div>
            ))}
          </div>
        </div>

        {/* Button */}
        <div className="mt-14">
          <button
            onClick={() => router.push("/listings")}
            className="bg-[#050B2E] text-white px-6 py-3 rounded-md font-semibold"
          >
            Show All Properties
          </button>
        </div>
      </div>
    </section>
  );
}
