"use client";

import { motion } from "framer-motion";

const team = [
  { name: "Rajeev Singh", role: "Founder", img: "/img/t1.jpg" },
  { name: "Rucha Ray", role: "Co-Founder", img: "/img/t2.jpg" },
  { name: "Amandeep Rai", role: "CEO", img: "/img/t3.jpg" },
  { name: "Pradeep Soni", role: "Marketing Head", img: "/img/t4.jpg" },
];

const TeamSection = () => {
  return (
    <section className="py-24 px-10">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-3xl font-semibold text-center mb-16"
      >
        Meet Our Team
      </motion.h2>

      {/* ================= MOBILE SLIDER ================= */}
      <div className="md:hidden overflow-x-auto overflow-y-hidden blue-scrollbar">
        <div className="flex gap-6 px-8">
          {team.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="min-w-[260px] relative rounded-xl overflow-hidden shadow-lg group"
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-full h-72 object-cover group-hover:scale-105 transition duration-500"
              />

              <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-white/95 via-white/80 to-transparent" />

              <div className="absolute bottom-4 left-0 right-0 text-center z-10">
                <h3 className="font-semibold text-gray-900">{member.name}</h3>
                <p className="text-sm text-gray-600">{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ================= DESKTOP GRID (UNTOUCHED) ================= */}
      <div className="hidden md:grid max-w-7xl mx-auto grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {team.map((member, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="relative rounded-xl overflow-hidden shadow-lg group"
          >
            <img
              src={member.img}
              alt={member.name}
              className="w-full h-[360px] object-cover group-hover:scale-105 transition duration-500"
            />

            <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-white/95 via-white/80 to-transparent" />

            <div className="absolute bottom-4 left-0 right-0 text-center z-10">
              <h3 className="font-semibold text-gray-900">{member.name}</h3>
              <p className="text-sm text-gray-600">{member.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TeamSection;
