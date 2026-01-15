"use client";

import { motion } from "framer-motion";

const SuccessStory = () => {
  return (
    <section className="py-24 px-6">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-3xl font-semibold text-center mb-12"
      >
        Our Awesome Success Story
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto relative rounded-2xl overflow-hidden group"
      >
        <img
          src="/img/success.jpg"
          alt="Success Story"
          className="w-full h-[420px] object-cover group-hover:scale-105 transition duration-700"
        />

        {/* Play Button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition">
            ▶
          </div>
        </div>

        {/* Text overlay */}
        <div className="absolute bottom-6 left-6 right-6 text-gray-800 text-sm bg-white/80 backdrop-blur-md p-4 rounded-lg">
          It is a long established fact that a reader will be distracted by the
          readable content of a page when looking at its layout.
        </div>
      </motion.div>
    </section>
  );
};

export default SuccessStory;
