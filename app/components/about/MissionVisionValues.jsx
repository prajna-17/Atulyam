"use client";

import { motion } from "framer-motion";

const Card = ({ title }) => (
  <motion.div
    whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.25)" }}
    transition={{ duration: 0.3 }}
    className="relative bg-[#141931] rounded-xl p-6 pl-10 text-white"
  >
    {/* Blue strip */}
    <div className="absolute left-0 top-0 h-full w-2 bg-[#2f80ff] rounded-l-xl" />

    <h3 className="text-xl font-semibold mb-3">{title}</h3>
    <p className="text-sm text-gray-300 leading-relaxed">
      It is a long established fact that a reader will be distracted by the
      readable content of a page when looking at its layout. The point of using
      Lorem Ipsum is that it has a more-or-less normal distribution of letters,
      as opposed to using &apos;Content here, content here&apos;.
    </p>
  </motion.div>
);

const MissionVisionValues = () => {
  return (
    <section className="py-24 px-6 md:ml-30">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* LEFT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-xl"
        >
          <img
            src="/img/left.jpg"
            alt="Team"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* RIGHT CARDS */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="
            space-y-6
            md:-ml-50 md:w-[600px]
          "
        >
          <Card title="Our Mission" />
          <Card title="Our Vision" />
          <Card title="Our Value" />
        </motion.div>
      </div>
    </section>
  );
};

export default MissionVisionValues;
