"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  HiOutlineHome,
  HiOutlineBuildingOffice2,
  HiOutlineBuildingOffice,
  HiOutlineBuildingStorefront,
} from "react-icons/hi2";
import { properties, propertyTypes } from "@/data/data";

// icon mapping (clean & scalable)
const iconMap = {
  residential: <HiOutlineBuildingOffice2 />,
  commercial: <HiOutlineBuildingOffice />,
  villas: <HiOutlineHome />,
  plots: <HiOutlineBuildingStorefront />,
};

// generate ONLY valid categories from data
const categories = propertyTypes
  .map((t) => t.type) // 👈 USE type, not name
  .filter((type) => properties.some((p) => p.type.toLowerCase() === type))
  .map((type) => ({
    title: type.charAt(0).toUpperCase() + type.slice(1),
    type,
    icon: iconMap[type] ?? <HiOutlineHome />,
    desc: [
      "Carefully curated premium properties.",
      "Located in high-demand locations.",
    ],
  }));

export default function PropertyCategory() {
  const router = useRouter();

  return (
    <section className="w-full bg-gradient-to-b from-[#050B2E] to-[#060F3A] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-blue-400 text-[26px] sm:text-[30px] font-medium mb-2">
          Property Category
        </p>

        <h2 className="text-white text-2xl sm:text-3xl font-bold mb-14">
          Choose Property by Category
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              onClick={() => router.push(`/listings?type=${cat.type}`)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{
                y: -12,
                scale: 1.04,
              }}
              transition={{
                duration: 0.35,
                ease: "easeOut",
              }}
              className="
  rounded-2xl p-8 text-left cursor-pointer
  bg-white text-gray-800 shadow-md
  transition-colors duration-300
  hover:bg-blue-500 hover:text-white
"
            >
              {/* Icon */}
              <div className="text-4xl mb-4">{cat.icon}</div>

              {/* Title */}
              <h3 className="text-lg font-semibold mb-3">{cat.title}</h3>

              {/* EXACTLY 3 lines */}
              <div className="space-y-1 mb-5">
                {cat.desc.map((line, idx) => (
                  <p key={idx} className="text-sm opacity-90">
                    {line}
                  </p>
                ))}
              </div>

              {/* CTA */}
              <span className="text-sm font-semibold inline-flex items-center gap-1">
                Check it →
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
