"use client";

import Image from "next/image";
import { HiOutlineHome, HiOutlineOfficeBuilding } from "react-icons/hi";
import { MdApartment, MdStore } from "react-icons/md";
import { FaBed, FaBath } from "react-icons/fa";
import { BsArrowsFullscreen } from "react-icons/bs";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { motion } from "framer-motion";

const tabs = [
  { label: "For Rent", icon: <HiOutlineHome /> },
  { label: "Villas", icon: <HiOutlineHome /> },
  { label: "Apartments", icon: <MdApartment /> },
  { label: "Houses", icon: <HiOutlineHome /> },
  { label: "Condos", icon: <HiOutlineOfficeBuilding /> },
  { label: "Retail", icon: <MdStore /> },
];

const properties = [
  {
    title: "Light And Modern House",
    image: "/img/hero2.jpg",
    location: "7409 Knollwood Cove, Austin, TX, 78731",
    beds: 3,
    baths: 2,
    area: "1950 m2",
  },
  {
    title: "Light And Modern House",
    image: "/img/hero2.jpg",
    location: "7409 Knollwood Cove, Austin, TX, 78731",
    beds: 3,
    baths: 2,
    area: "1950 m2",
  },
  {
    title: "Light And Modern House",
    image: "/img/hero2.jpg",
    location: "7409 Knollwood Cove, Austin, TX, 78731",
    beds: 3,
    baths: 2,
    area: "1950 m2",
  },
  {
    title: "Light And Modern House",
    image: "/img/hero2.jpg",
    location: "7409 Knollwood Cove, Austin, TX, 78731",
    beds: 3,
    baths: 2,
    area: "1950 m2",
  },
  {
    title: "Light And Modern House",
    image: "/img/hero2.jpg",
    location: "7409 Knollwood Cove, Austin, TX, 78731",
    beds: 3,
    baths: 2,
    area: "1950 m2",
  },
  {
    title: "Light And Modern House",
    image: "/img/hero2.jpg",
    location: "7409 Knollwood Cove, Austin, TX, 78731",
    beds: 3,
    baths: 2,
    area: "1950 m2",
  },
];

export default function FeaturedProperties() {
  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
        {/* Title */}
        <h2 className="text-2xl font-semibold mb-10 text-black">
          Our Featured Properties
        </h2>

        {/* Tabs */}
        <div
          className="
    flex gap-4 mb-14
    overflow-x-auto md:overflow-visible
    justify-start md:justify-center
    px-1
    blue-scrollbar
  "
        >
          {tabs.map((tab, i) => (
            <button
              key={i}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm whitespace-nowrap
                ${
                  i === 0
                    ? "bg-blue-500 text-white"
                    : "bg-gray-100 text-blue-500"
                }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* ================= MOBILE SLIDER ================= */}
        <div className="lg:hidden overflow-x-auto pb-4 blue-scrollbar">
          <div className="flex gap-6 snap-x snap-mandatory">
            {properties.map((item, i) => (
              <div key={i} className="snap-start min-w-[280px] text-left">
                <PropertyCardLite item={item} />
              </div>
            ))}
          </div>
        </div>

        {/* ================= DESKTOP GRID (UNTOUCHED) ================= */}
        <div
          className="
            hidden lg:grid
            grid-cols-3
            gap-x-10 gap-y-14
            max-w-5xl mx-auto
          "
        >
          {properties.map((item, i) => (
            <motion.div
              key={i}
              className="text-left"
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: "easeOut",
              }}
            >
              <PropertyCardLite item={item} />
            </motion.div>
          ))}
        </div>

        {/* Button */}
        <div className="mt-16">
          <button className="bg-[#050B2E] text-white px-8 py-3 rounded-md font-semibold">
            Load More
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---------------- CARD (reused) ---------------- */

function PropertyCardLite({ item }) {
  return (
    <>
      <div className="relative rounded-xl overflow-hidden">
        <Image
          src={item.image}
          alt={item.title}
          width={360}
          height={230}
          className="w-full h-[220px] object-cover"
        />

        <span className="absolute top-3 left-3 bg-green-600 text-white text-xs px-2 py-1 rounded">
          FOR RENT
        </span>

        <div className="absolute bottom-0 left-0 right-0 h-7 bg-black/55" />

        <div className="absolute bottom-1 left-3 right-3 text-white text-xs flex gap-4">
          <span className="flex items-center gap-1">
            <FaBed /> {item.beds}
          </span>
          <span className="flex items-center gap-1">
            <FaBath /> {item.baths}
          </span>
          <span className="flex items-center gap-1">
            <BsArrowsFullscreen /> {item.area}
          </span>
        </div>
      </div>

      <h3 className="font-semibold mt-3 text-black">{item.title}</h3>

      <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
        <HiOutlineLocationMarker />
        {item.location}
      </p>
    </>
  );
}
