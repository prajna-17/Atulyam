"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const ReachUs = () => {
  const [showSuccess, setShowSuccess] = useState(false);

  /* 🔊 SAFE SOUND PLAYER */
  const playSound = () => {
    try {
      const audio = new Audio("/sounds/pop.mp3");
      audio.volume = 0.6;
      audio.play().catch(() => {});
    } catch {
      // silent fail
    }
  };

  /* 💬 CHAT LIVE (WhatsApp) */
  const handleChat = () => {
    playSound();
    window.open(
      "https://wa.me/919999999999?text=Hi%20I%20am%20interested%20in%20your%20properties",
      "_blank"
    );
  };

  /* 📩 FORM SUBMIT */
  const handleSubmit = (e) => {
    e.preventDefault();

    playSound();
    setShowSuccess(true);

    setTimeout(() => {
      setShowSuccess(false);
    }, 2500);

    e.target.reset();
  };

  return (
    <section className="py-24 bg-white relative">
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

            <button
              onClick={handleChat}
              className="bg-white text-[#2A93F4] px-6 py-2 rounded-lg font-medium hover:scale-105 transition"
            >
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
              src="/img/chat.png"
              alt="Support"
              className="max-h-[1200px] object-contain"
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

            <form onSubmit={handleSubmit} className="space-y-5 max-w-xl">
              <div className="grid grid-cols-2 gap-4">
                <input
                  required
                  type="text"
                  placeholder="First Name*"
                  className="contact-input-exact"
                />
                <input
                  required
                  type="text"
                  placeholder="Last Name*"
                  className="contact-input-exact"
                />
              </div>

              <input
                required
                type="email"
                placeholder="Email*"
                className="contact-input-exact"
              />

              <input
                required
                type="text"
                placeholder="Phone Number*"
                className="contact-input-exact"
              />

              <textarea
                required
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

      {/* ✅ SUCCESS POPUP */}
      {showSuccess && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" />
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative bg-white rounded-xl px-8 py-6 text-center shadow-2xl"
          >
            <h4 className="text-lg font-semibold text-[#0A1230] mb-2">
              Message Sent Successfully 🎉
            </h4>
            <p className="text-sm text-gray-600">
              Our team will contact you shortly.
            </p>
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default ReachUs;
