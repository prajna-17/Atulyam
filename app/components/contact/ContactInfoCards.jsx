"use client";

import { motion } from "framer-motion";

const cards = [
  {
    title: "Visit us at",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
      </svg>
    ),
    lines: ["Sector 3, Lane No. 10", "New Delhi, 444607"],
  },
  {
    title: "Call us on",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.07 21 3 13.93 3 5a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.24 1.01l-2.2 2.2z" />
      </svg>
    ),
    lines: ["Tel : +91 1234567890", "Mob : +91 1234567890"],
  },
  {
    title: "Drop an email",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
      </svg>
    ),
    lines: ["Info@Aatulyam.com"],
  },
  {
    title: "Opening Hours",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 1a11 11 0 1011 11A11 11 0 0012 1zm1 11.59l3.7 3.7-1.42 1.42L11 13V6h2z" />
      </svg>
    ),
    lines: ["Mon–Fri 9AM – 6PM", "Sunday (Closed)"],
  },
];

const ContactInfoCards = () => {
  return (
    <section className="bg-[#0A1230] py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.12 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="bg-white rounded-2xl px-8 py-10 shadow-xl transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#0A1230] text-white flex items-center justify-center">
                {card.icon}
              </div>
              <h3 className="font-semibold text-gray-900">{card.title}</h3>
            </div>

            {card.lines.map((line, idx) => (
              <p key={idx} className="text-sm text-gray-600 mt-1">
                {line}
              </p>
            ))}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ContactInfoCards;
