"use client";

import Image from "next/image";
import { FaStar, FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";

const reviews = [
  {
    name: "Pravin Shah",
    image: "/img/r1.jpeg",
    rating: "4.5 / 5",
    text: "Lorem Ipsum is basically just dummy text that is latin. It's a content filler for when you don't really have content to put in there yet. It tends to help you make sure you have your font how you want it, such as size, color, line height, font-family, etc.",
  },
  {
    name: "Kiran Patil",
    image: "/img/r2.jpeg",
    rating: "4.5 / 5",
    text: "Lorem Ipsum is basically just dummy text that is latin. It's a content filler for when you don't really have content to put in there yet. It tends to help you make sure you have your font how you want it, such as size, color, line height, font-family, etc.",
  },
];

export default function ClientsReview() {
  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Title */}
        <h2 className="text-2xl font-semibold text-center mb-16 text-black">
          Clients Review
        </h2>

        {/* ================= MOBILE SLIDER ================= */}
        <div className="md:hidden overflow-x-auto blue-scrollbar pb-6">
          <div className="flex gap-6 snap-x snap-mandatory px-4">
            {reviews.map((item, i) => (
              <div
                key={i}
                className="snap-start min-w-[280px] pt-10 overflow-visible"
              >
                <ReviewCard item={item} index={i} />
              </div>
            ))}
          </div>
        </div>

        {/* ================= DESKTOP GRID (UNTOUCHED) ================= */}
        <div className="hidden md:grid grid-cols-2 gap-16">
          {reviews.map((item, i) => (
            <ReviewCard key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CARD ---------------- */

function ReviewCard({ item, index }) {
  return (
    <motion.div
      className="
  relative bg-[#EAF2FA] rounded-xl shadow-md
  px-6 sm:px-10
  pt-20 sm:pt-16 pb-10
  overflow-visible 
"
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        ease: "easeOut",
      }}
      whileHover={{ y: -6, scale: 1.02 }}
    >
      {/* Avatar */}
      <div
        className="
    absolute -top-10
    left-1/2 -translate-x-1/2
    sm:left-10 sm:translate-x-0
    w-20 h-20 rounded-full
    overflow-hidden bg-white shadow-md
  "
      >
        <Image src={item.image} alt={item.name} fill className="object-cover" />
      </div>

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-black">{item.name}</h3>

        <div className="flex items-center gap-2 text-blue-500 font-semibold">
          <FaStar />
          {item.rating}
        </div>
      </div>

      {/* Text */}
      <p className="text-sm text-gray-700 leading-relaxed mb-6">{item.text}</p>

      {/* Read more */}
      <button className="flex items-center gap-2 text-blue-500 font-semibold">
        Read More <FaArrowRight />
      </button>
    </motion.div>
  );
}
