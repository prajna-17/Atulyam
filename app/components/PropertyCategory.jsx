"use client";

import { motion } from "framer-motion";
import {
  HiOutlineHome,
  HiOutlineBuildingOffice2,
  HiOutlineBuildingOffice,
  HiOutlineBuildingStorefront,
} from "react-icons/hi2";

const categories = [
  {
    title: "House",
    desc: "Lorem ipsum dolor sit amet consectetur. Ante pellentesque tristique et lobortis interdum mollis.",
    icon: <HiOutlineHome />,
    active: false,
  },
  {
    title: "Apartment",
    desc: "Lorem ipsum dolor sit amet consectetur. Ante pellentesque tristique et lobortis interdum mollis.",
    icon: <HiOutlineBuildingOffice2 />,
    active: true,
  },
  {
    title: "Home Office",
    desc: "Lorem ipsum dolor sit amet consectetur. Ante pellentesque tristique et lobortis interdum mollis.",
    icon: <HiOutlineBuildingOffice />,
    active: false,
  },
  {
    title: "Warehouse",
    desc: "Lorem ipsum dolor sit amet consectetur. Ante pellentesque tristique et lobortis interdum mollis.",
    icon: <HiOutlineBuildingStorefront />,
    active: false,
  },
];

export default function PropertyCategory() {
  return (
    <section className="w-full bg-gradient-to-b from-[#050B2E] to-[#060F3A] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-blue-400 text-[26px] sm:text-[30px] font-medium mb-2">
          Property Category
        </p>

        <h2 className="text-white text-2xl sm:text-3xl font-bold mb-14">
          Choose Property by Category
        </h2>

        {/* ✅ RESPONSIVE GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 250 }}
              className={`rounded-2xl p-8 text-left cursor-pointer
                ${
                  cat.active
                    ? "bg-blue-500 text-white shadow-xl"
                    : "bg-white text-gray-800 shadow-md hover:shadow-xl"
                }`}
            >
              <div
                className={`text-4xl mb-4 ${
                  cat.active ? "text-white" : "text-gray-900"
                }`}
              >
                {cat.icon}
              </div>

              <h3 className="text-lg font-semibold mb-3">{cat.title}</h3>

              <p
                className={`text-sm mb-4 ${
                  cat.active ? "text-blue-100" : "text-gray-500"
                }`}
              >
                {cat.desc}
              </p>

              <span
                className={`text-sm font-semibold ${
                  cat.active ? "text-white" : "text-blue-500"
                }`}
              >
                Check it
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
