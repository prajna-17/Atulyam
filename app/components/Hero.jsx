"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import Image from "next/image";

export default function Hero() {
  const [open, setOpen] = useState(false);

  return (
    <section className="w-full overflow-x-clip bg-[#050B2E] py-8">
      <div
        className="relative max-w-[82rem] mx-auto
        h-[60vh] sm:h-[75vh] lg:h-[95vh]
        rounded-xl bg-cover bg-center"
        style={{ backgroundImage: "url('/img/hero2.jpg')" }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 rounded-xl" />

        {/* Content */}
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
            transition={{ duration: 0.8 }}
            className="text-white
            text-3xl sm:text-4xl lg:text-5xl
            font-bold leading-tight max-w-2xl"
          >
            YOUR DREAM PROPERTY <br />
            <span className="text-[24px] sm:text-[30px] lg:text-[35px]">
              IS ONE CLICK AWAY
            </span>
          </motion.h1>

          {/* Tabs (unchanged) */}
          <div className="mt-6 flex z-30 relative overflow-x-auto scrollbar-hide">
            {["ALL UNITS", "FOR RENT", "FOR SALE"].map((tab, i) => (
              <button
                key={i}
                className={`px-10 py-1 text-sm font-semibold
                border border-b-0 whitespace-nowrap
                rounded-t-3xl rounded-b-none
                ${
                  i === 0
                    ? "bg-white text-black border-gray-300"
                    : "bg-blue-500 text-white border-blue-500"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* 🔽 MOBILE COLLAPSIBLE SEARCH */}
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
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="overflow-hidden mt-3
                  border border-white/30 rounded-lg
                  px-4 py-4 space-y-3 bg-black/30"
                >
                  {["Property Type", "All Cities", "Bedrooms", "Max Price"].map(
                    (opt, i) => (
                      <select
                        key={i}
                        className="w-full bg-transparent
                      border border-white/30 text-white
                      px-3 py-2 rounded-md text-sm"
                      >
                        <option className="text-black">{opt}</option>
                      </select>
                    )
                  )}

                  <button
                    className="w-full bg-blue-500
                  text-white py-3 rounded-md font-semibold"
                  >
                    Search
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 🖥 DESKTOP SEARCH (UNTOUCHED) */}
          <div
            className="hidden lg:flex -mt-[1px]
            px-6 py-5 gap-6
            items-end border border-white
            rounded-b-lg"
          >
            {["Property Type", "All Cities", "Bedrooms", "Max Price"].map(
              (opt, i) => (
                <div key={i} className="w-48 text-white text-sm">
                  <select
                    className="w-full bg-transparent
                  border border-white/30 text-white
                  px-3 py-2 rounded-md"
                  >
                    <option className="text-black">{opt}</option>
                  </select>
                </div>
              )
            )}

            <button
              className="bg-blue-500 text-white
            px-10 py-3 rounded-md font-semibold h-[42px]"
            >
              Search
            </button>
          </div>
        </div>
        {/* 🖥 DESKTOP STATS PILLS (RESTORED – UNTOUCHED) */}
        <div className="hidden lg:flex absolute -bottom-6 right-10 max-w-full gap-4 z-20">
          <motion.div
            whileHover={{ y: -4 }}
            className="bg-white rounded-full px-9 py-3 flex items-center gap-3 shadow-lg"
          >
            <div className="flex -space-x-2">
              {["/img/r1.jpeg", "/img/r2.jpeg"].map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt="user"
                  className="w-7 h-7 rounded-full border-2 border-white object-cover"
                />
              ))}
            </div>
            <div className="text-sm font-semibold text-gray-900">
              <p>72k+ Happy</p>
              <p>Customers</p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="bg-white rounded-full px-6 py-3 flex items-center gap-3 shadow-lg"
          >
            <img
              src="/img/r1.jpeg"
              alt="home"
              className="w-7 h-7 rounded-full object-cover"
            />
            <div className="text-sm font-semibold text-gray-900">
              <p>200+ New</p>
              <p>Listings Everyday!</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
