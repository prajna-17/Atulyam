"use client";

import { motion } from "framer-motion";

const properties = [
  { type: "Apartment", image: "/images/p1.jpg" },
  { type: "Villa", image: "/images/p2.jpg" },
  { type: "Apartment", image: "/images/p3.jpg" },
  { type: "Apartment", image: "/images/p4.jpg" },
  { type: "Apartment", image: "/images/p5.jpg" },
  { type: "Apartment", image: "/images/p6.jpg" },
  { type: "Apartment", image: "/images/p7.jpg" },
  { type: "Apartment", image: "/images/p8.jpg" },
  { type: "Apartment", image: "/images/p9.jpg" },
];

export default function PropertyCards() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16 mt-30">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
        {properties.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="group max-w-[320px] mx-auto"
          >
            {/* Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-lg">
              <img
                src={item.image}
                alt="property"
                className="w-full h-[260px] object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Top label */}
              <span className="absolute top-3 left-3 bg-[#1c2a44] text-white text-xs px-3 py-1 rounded-md">
                {item.type}
              </span>

              {/* Bottom overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-black/40 backdrop-blur-sm px-4 py-2 flex items-center gap-2">
                {/* Blue filled location icon */}
                <svg
                  className="w-4 h-4 text-white"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" />
                </svg>

                <span className="text-white text-sm font-medium">
                  Sector 3, Noida
                </span>
              </div>
            </div>

            {/* Text */}
            <div className="pt-4">
              <h3 className="text-lg font-semibold text-gray-900">
                The City Hight
              </h3>

              <p className="text-sm text-gray-500 leading-relaxed mt-2">
                It is a long established fact that a reader will be distracted
                by the readable content of a page when looking at its layout.
              </p>

              {/* Full width button */}
              <button className="mt-5 w-full px-5 py-2.5 rounded-lg border border-gray-400 text-sm font-medium text-gray-700 hover:bg-gray-900 hover:text-white transition-all duration-300">
                View More Details
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Show all */}
      <div className="flex justify-center mt-16">
        <button className="bg-[#0b1437] text-white px-12 py-3 rounded-xl shadow-lg hover:scale-105 transition">
          Show All Properties
        </button>
      </div>
    </section>
  );
}
