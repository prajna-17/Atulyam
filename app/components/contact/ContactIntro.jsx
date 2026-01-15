"use client";

import { motion } from "framer-motion";

const ContactIntro = () => {
  return (
    <section className="py-20 px-6 text-center bg-white">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-3xl font-semibold"
      >
        <span className="text-blue-500">Contact</span> & Join Together
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        viewport={{ once: true }}
        className="mt-6 max-w-3xl mx-auto text-gray-600 leading-relaxed"
      >
        It is a long established fact that a reader will be distracted by the
        readable content of a page when looking at its layout. The point of
        using Lorem Ipsum is that it has a more-or-less normal distribution of
        letters.
      </motion.p>
    </section>
  );
};

export default ContactIntro;
