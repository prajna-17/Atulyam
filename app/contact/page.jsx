"use client";

import { motion } from "framer-motion";

import ContactHero from "@/app/components/contact/HeroSection";
import ContactIntro from "@/app/components/contact/ContactIntro";
import ContactInfoCards from "@/app/components/contact/ContactInfoCards";
import ReachUs from "@/app/components/contact/ReachUs";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18, // relay effect
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

const ContactPage = () => {
  return (
    <motion.main variants={container} initial="hidden" animate="show">
      <motion.div variants={item}>
        <ContactHero />
      </motion.div>

      <motion.div variants={item}>
        <ContactIntro />
      </motion.div>

      <motion.div variants={item}>
        <ContactInfoCards />
      </motion.div>

      <motion.div variants={item}>
        <ReachUs />
      </motion.div>
    </motion.main>
  );
};

export default ContactPage;
