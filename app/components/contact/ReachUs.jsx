"use client";

import { motion } from "framer-motion";

const ReachUs = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          {/* LEFT – CHAT CARD */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-[#0e75d4] rounded-2xl p-10 text-white text-center shadow-xl w-[300px] lg:ml-auto"
          >
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center text-4xl">
                ?
              </div>
            </div>

            <h3 className="text-xl font-semibold mb-4">Chat Live</h3>

            <p className="text-sm leading-relaxed mb-6">
              It is a long established fact that a reader will be distracted by
              the readable
            </p>

            <button className="bg-white text-[#2A93F4] px-6 py-2 rounded-lg font-medium hover:scale-105 transition">
              Let’s Chat
            </button>
          </motion.div>

          {/* CENTER – PERSON IMAGE */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="hidden lg:flex justify-center"
          >
            <img
              src="/img/contact-person.png"
              alt="Support"
              className="max-h-[420px] object-contain"
            />
          </motion.div>

          {/* RIGHT – FORM */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-semibold mb-8">
              <span className="text-[#2A93F4]">Reach</span> & Get In Touch With
              Us !
            </h2>

            <form className="space-y-5 max-w-xl">
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="First Name*"
                  className="contact-input-exact"
                />
                <input
                  type="text"
                  placeholder="Last Name*"
                  className="contact-input-exact"
                />
              </div>

              <input
                type="email"
                placeholder="Email*"
                className="contact-input-exact"
              />

              <input
                type="text"
                placeholder="Phone Number*"
                className="contact-input-exact"
              />

              <textarea
                placeholder="Your message..."
                rows={4}
                className="contact-input-exact resize-none"
              />

              <motion.button
                type="submit"
                whileHover={{
                  y: -2,
                  boxShadow: "0px 12px 25px rgba(10,18,48,0.35)",
                }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="w-full bg-[#0A1230] text-white py-3 rounded-xl font-medium"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ReachUs;
