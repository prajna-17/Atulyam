"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import { useRouter } from "next/navigation";
import { cities, propertyTypes, properties } from "@/data/data";

export default function Hero() {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const [filters, setFilters] = useState({
    type: "",
    city: "",
    price: "",
    purpose: "all",
  });

  // 🔹 price ranges derived from properties (smart move)
  const priceRanges = useMemo(() => {
    return [
      { label: "Under 50 Lac", value: 5000000 },
      { label: "Under 75 Lac", value: 7500000 },
      { label: "Under 1 Cr", value: 10000000 },
      { label: "Under 6 Cr", value: 15000000 },
    ];
  }, []);

  const handleSearch = () => {
    const query = new URLSearchParams(
      Object.entries(filters).filter(([_, v]) => v)
    ).toString();

    router.push(`/listings?${query}`);
  };

  return (
    <section className="w-full overflow-x-clip bg-[#050B2E] py-8">
      <div
        className="relative max-w-[82rem] mx-auto
        h-[60vh] sm:h-[75vh] lg:h-[95vh]
        rounded-xl bg-cover bg-center"
        style={{ backgroundImage: "url('/img/hero2.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/40 rounded-xl" />

        <div
          className="relative z-10 h-full
          px-4 sm:px-8 lg:px-16
          pt-24 lg:pt-20
          flex flex-col justify-center"
        >
          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-white
            text-3xl sm:text-4xl lg:text-5xl
            font-bold leading-tight max-w-2xl"
          >
            YOUR DREAM PROPERTY <br />
            <span className="text-[24px] sm:text-[30px] lg:text-[35px]">
              IS ONE CLICK AWAY
            </span>
          </motion.h1>

          {/* Tabs */}
          <div className="mt-6 flex z-30 relative overflow-x-auto scrollbar-hide">
            {[{ label: "ALL UNITS", value: "all" }].map((tab) => (
              <button
                key={tab.value}
                onClick={() =>
                  setFilters((p) => ({ ...p, purpose: tab.value }))
                }
                className={`px-10 py-1 text-sm font-semibold
                border border-b-0 whitespace-nowrap
                rounded-t-3xl
                transition-all duration-300
                ${
                  filters.purpose === tab.value
                    ? "bg-white text-black border-gray-300"
                    : "bg-blue-500 text-white border-blue-500"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* 🔽 MOBILE SEARCH */}
          <div className="lg:hidden mt-4">
            <button
              onClick={() => setOpen(!open)}
              className="w-full bg-white/10 border border-white/30
              text-white px-4 py-3 rounded-md
              flex items-center justify-between"
            >
              <span className="text-sm font-semibold">Search Properties</span>
              {open ? <FiChevronUp /> : <FiChevronDown />}
            </button>

            <AnimatePresence>
              {open && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="mt-3
                  border border-white/30 rounded-lg
                  px-4 py-4 space-y-3 bg-transparent"
                >
                  <Select
                    value={filters.type}
                    onChange={(v) => setFilters((p) => ({ ...p, type: v }))}
                    placeholder="Property Type"
                    options={propertyTypes.map((t) => t.name)}
                  />

                  <Select
                    value={filters.city}
                    onChange={(v) => setFilters((p) => ({ ...p, city: v }))}
                    placeholder="All Cities"
                    options={cities.map((c) => c.name)}
                  />

                  <Select
                    value={filters.price}
                    onChange={(v) => setFilters((p) => ({ ...p, price: v }))}
                    placeholder="Max Price"
                    options={priceRanges}
                  />

                  <button
                    onClick={handleSearch}
                    className="w-full bg-blue-500
                    text-white py-3 rounded-md font-semibold"
                  >
                    Search
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 🖥 DESKTOP SEARCH */}
          <div
            className="hidden lg:flex -mt-[1px]
            px-6 py-5 gap-6
            items-end border border-white
            rounded-b-lg backdrop-blur-sm bg-transparent"
          >
            <Select
              value={filters.type}
              onChange={(v) => setFilters((p) => ({ ...p, type: v }))}
              placeholder="Property Type"
              options={propertyTypes.map((t) => t.name)}
            />

            <Select
              value={filters.city}
              onChange={(v) => setFilters((p) => ({ ...p, city: v }))}
              placeholder="All Cities"
              options={cities.map((c) => c.name)}
            />

            <Select
              value={filters.price}
              onChange={(v) => setFilters((p) => ({ ...p, price: v }))}
              placeholder="Max Price"
              options={priceRanges}
            />
            <div className="flex justify-end">
              <motion.button
                whileHover={{
                  y: -3,
                  scale: 1.05,
                }}
                whileTap={{ scale: 0.97 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 15,
                }}
                onClick={handleSearch}
                className="bg-blue-500 text-white
  px-10 py-3 rounded-md font-semibold
  shadow-lg shadow-blue-500/30"
              >
                Search
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 🔹 Reusable animated select */
function Select({ placeholder, options, value, onChange }) {
  return (
    <motion.select
      whileFocus={{ scale: 1.02 }}
      className="w-48 bg-transparent
      border border-white/30 text-white
      px-3 py-2 rounded-md text-sm"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="" className="text-black">
        {placeholder}
      </option>

      {options.map((opt) => (
        <option
          key={opt.value ?? opt}
          value={opt.value ?? opt}
          className="text-black"
        >
          {opt.label ?? opt}
        </option>
      ))}
    </motion.select>
  );
}
