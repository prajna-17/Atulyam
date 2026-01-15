"use client";

import { useState } from "react";
import PropertyCard from "./PropertyCard";

const properties = [
  {
    title: "ParadisePoint Villa",
    image: "/img/hero.jpeg",
    beds: 2,
    baths: 2,
    area: "200m²",
    parking: 2,
    location: "550 Hudson Hills",
    price: "1,980",
  },
  {
    title: "Riverview Bliss Estate",
    image: "/img/hero.jpeg",
    beds: 3,
    baths: 2,
    area: "347m²",
    parking: 2,
    location: "450 Margen Hills",
    price: "550,000",
  },
  {
    title: "Modern Glass Villa",
    image: "/img/hero.jpeg",
    beds: 4,
    baths: 3,
    area: "420m²",
    parking: 3,
    location: "Palm Residency",
    price: "2,400",
  },
];

export default function PropertySlider() {
  const [active, setActive] = useState(0);

  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-2xl font-semibold mb-3 text-black">
          Explore Our Properties
        </h2>

        <p className="text-blue-400 mb-14">
          Enjoy the variety of 100+ Different properties in the market!
        </p>

        {/* ================= MOBILE STACK ================= */}
        <div className="flex flex-col gap-10 lg:hidden">
          {properties.map((item, i) => (
            <PropertyCard key={i} data={item} active />
          ))}
        </div>

        {/* ================= DESKTOP SLIDER (UNTOUCHED) ================= */}
        <div className="relative overflow-hidden w-full hidden lg:block">
          <div
            className="flex transition-transform duration-500 ease-out gap-10"
            style={{
              transform: `translateX(calc(50% - ${active * 320}px - 150px))`,
            }}
          >
            {properties.map((item, i) => (
              <div
                key={i}
                onClick={() => setActive(i)}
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
          <button className="bg-[#050B2E] text-white px-6 py-3 rounded-md font-semibold">
            Show All Properties
          </button>
        </div>
      </div>
    </section>
  );
}
