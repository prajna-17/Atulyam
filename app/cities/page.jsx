"use client";

import { useState, useRef, useEffect } from "react";
import { cities, propertyTypes } from "@/data/data";
import { useRouter } from "next/navigation";

export default function CitiesPage() {
  const [selectedCity, setSelectedCity] = useState(null);
  const [search, setSearch] = useState("");
  const router = useRouter();
  useEffect(() => {
    const storedCity = localStorage.getItem("selectedCity");

    if (storedCity) {
      const city = JSON.parse(storedCity);
      setSelectedCity(city);

      setTimeout(() => {
        propertyRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }
  }, []);

  const propertyRef = useRef(null);
  const handlePropertyTypeClick = (type) => {
    localStorage.setItem("selectedCity", JSON.stringify(selectedCity));

    router.push(
      `/listings?city=${selectedCity.name.toLowerCase()}&type=${type.name.toLowerCase()}`
    );
  };

  const handleCityClick = (city) => {
    setSelectedCity(city);

    // smooth scroll after state update
    setTimeout(() => {
      propertyRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 200);
  };

  return (
    <>
      {/* Hero Video Section */}
      <div className="relative h-[90vh] w-full overflow-hidden">
        {/* Video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/video/cities.mp4" type="video/mp4" />
        </video>

        {/* Overlay */}
        <div className="absolute inset-0 bg-[#0a1f44]/60"></div>

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-4xl md:text-6xl font-light text-white tracking-wide">
            Find Your Perfect City
          </h1>

          <p className="mt-6 max-w-xl text-white/80 text-lg">
            Premium homes. Prime locations. Elevated living.
          </p>
        </div>
      </div>

      <div className="min-h-screen bg-white px-8 py-20">
        {/* Heading */}
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-5xl font-light text-[#0a1f44] tracking-wide">
            Choose Your City
          </h1>
          <p className="text-[#5b6b8a] mt-4">
            Discover premium properties crafted for refined living
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-xl mx-auto mb-16">
          <input
            type="text"
            placeholder="Search city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-6 py-4 rounded-full border border-[#d6dbea]
               text-[#0a1f44] placeholder-[#8a97b3]
               focus:outline-none focus:ring-2 focus:ring-[#0a1f44]/30
               transition-all duration-500
               shadow-sm"
          />
        </div>

        {/* Cities */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 max-w-7xl mx-auto">
          {cities
            .filter((city) =>
              city.name.toLowerCase().includes(search.toLowerCase())
            )
            .map((city) => (
              <div
                key={city.id}
                onClick={() => handleCityClick(city)}
                className={`group bg-[#0a1f44] rounded-2xl p-8 cursor-pointer
              flex flex-col transition-all duration-700 ease-out
              hover:-translate-y-4 hover:scale-[1.03]
              hover:shadow-[0_30px_80px_rgba(10,31,68,0.45)]
              ${selectedCity?.id === city.id ? "ring-2 ring-[#1e4fa3]" : ""}`}
              >
                <div className="flex flex-col h-full">
                  <div>
                    <h2
                      className="text-2xl text-white font-medium tracking-wide
                               transition-all duration-500
                               group-hover:tracking-wider"
                    >
                      {city.name}
                    </h2>

                    <div
                      className="mt-2 h-[2px] w-10 bg-white/70
                                transition-all duration-500
                                group-hover:w-20"
                    ></div>

                    <p className="text-white/70 mt-4 text-sm leading-relaxed">
                      {city.tagline}
                    </p>
                  </div>

                  <span className="mt-auto pt-8 text-xs tracking-widest text-white/80">
                    SELECT →
                  </span>
                </div>
              </div>
            ))}
        </div>

        {/* Property Types */}
        {selectedCity && (
          <div
            ref={propertyRef}
            className="max-w-6xl mx-auto mt-32 text-center
                     animate-fade-up"
          >
            <p className="text-sm tracking-widest text-[#5b6b8a]">
              YOU SELECTED
            </p>

            <h2 className="text-3xl text-[#0a1f44] font-light mt-2">
              {selectedCity.name}
            </h2>

            {/* Property cards */}
            <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
              {propertyTypes.map((type, index) => (
                <div
                  key={index}
                  onClick={() => handlePropertyTypeClick(type)}
                  className="group relative h-[320px] rounded-2xl overflow-hidden
                           cursor-pointer transition-all duration-700
                           hover:-translate-y-3 hover:shadow-[0_30px_80px_rgba(0,0,0,0.25)]
                           animate-[fadeUp_0.7s_ease-out]"
                >
                  {/* Image */}
                  <img
                    src={type.image}
                    alt={type.name}
                    className="w-full h-full object-cover
                             transition-transform duration-700
                             group-hover:scale-110"
                  />

                  {/* White fade */}
                  <div
                    className="absolute bottom-0 left-0 w-full h-32
                                bg-gradient-to-t from-white via-white/80 to-transparent"
                  ></div>

                  {/* Text */}
                  <h3
                    className="absolute bottom-6 left-0 right-0
                               text-center text-lg font-bold text-black tracking-wide"
                  >
                    {type.name}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
