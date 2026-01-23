"use client";

import Image from "next/image";
import Reveal from "../Reveal";

export default function Team() {
  return (
    <>
      {/* HERO SECTION */}
      <div className="relative w-full h-[420px] md:h-[520px]">
        <Image
          src="/img/heroteam.jpg"
          alt="Our Team"
          fill
          priority
          className="object-cover object-top"
        />
      </div>

      <section className="px-4 sm:px-7 py-10 max-w-6xl mx-auto">
        {/* TITLE */}
        <Reveal>
          <div className="text-center mb-12 md:mb-14">
            <h2 className="text-2xl font-semibold text-gray-800">
              Meet Our Team
            </h2>
          </div>
        </Reveal>
        {/* FOUNDER SECTION */}
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center mb-20 md:mb-24">
            <div className="relative w-full max-w-[320px] md:max-w-[380px] mx-auto rounded-2xl overflow-hidden">
              <Image
                src="/img/t1.jpg"
                alt="Rakesh Singh"
                width={380}
                height={420}
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 w-full px-5 py-4 text-white text-lg md:text-xl font-semibold bg-gradient-to-t from-[#0A1A4F]/90 to-[#0A1A4F]/40">
                Founder & Chairman
              </div>
            </div>

            <div className="text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-4">
                Rakesh Singh
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed max-w-[520px] mx-auto md:mx-0">
                It is a long established fact that a reader will be distracted
                by the readable content of a page when looking at its layout.
              </p>

              {/* FOUNDER SOCIALS - Updated with Links */}
              <div className="flex justify-center md:justify-start gap-5 mt-6">
                <a href="https://facebook.com" target="_blank" rel="noreferrer">
                  <img
                    src="/img/facebook.png"
                    className="w-5 md:hover:-translate-y-1 transition"
                    alt="FB"
                  />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer">
                  <img
                    src="/img/twitter.png"
                    className="w-5 md:hover:-translate-y-1 transition"
                    alt="TW"
                  />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                  <img
                    src="/img/linkedin.png"
                    className="w-5 md:hover:-translate-y-1 transition"
                    alt="LI"
                  />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
        {/* LEADERS SECTION */}
        <Reveal>
          <div className="text-center mb-10 md:mb-14">
            <h3 className="text-2xl font-semibold text-gray-900">
              Our Leaders
            </h3>
          </div>
        </Reveal>
        {/* DESKTOP GRID */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-10">
          {leaders.map((m, i) => (
            <Reveal key={i} delay={i * 0.12}>
              <div className="relative rounded-2xl overflow-hidden group shadow-[0_10px_30px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all">
                <div className="relative h-[360px] w-full">
                  <Image
                    src={m.img}
                    alt={m.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="absolute bottom-0 left-0 w-full px-5 py-6 text-center bg-gradient-to-t from-white via-white/90 to-transparent">
                  <h4 className="font-semibold text-gray-900">{m.name}</h4>
                  <p className="text-sm text-gray-600 mb-3">{m.role}</p>

                  {/* LEADER SOCIALS */}
                  <div className="flex justify-center gap-4">
                    <a href={m.links.fb} target="_blank" rel="noreferrer">
                      <img
                        src="/img/facebook.png"
                        className="w-4 opacity-70 hover:opacity-100 transition"
                        alt="FB"
                      />
                    </a>
                    <a href={m.links.tw} target="_blank" rel="noreferrer">
                      <img
                        src="/img/twitter.png"
                        className="w-4 opacity-70 hover:opacity-100 transition"
                        alt="TW"
                      />
                    </a>
                    <a href={m.links.li} target="_blank" rel="noreferrer">
                      <img
                        src="/img/linkedin.png"
                        className="w-4 opacity-70 hover:opacity-100 transition"
                        alt="LI"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        {/* TRUST & EXPERTISE */}
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-14 items-center mt-24 md:mt-28">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-semibold text-gray-900 mb-5">
                Trust & Expertise Focus
              </h3>

              <p className="text-sm text-gray-900 leading-relaxed max-w-[460px] mx-auto md:mx-0">
                Our team brings together deep market knowledge, ethical
                practice, and a client-first mindset to deliver transparent,
                reliable property solutions.
              </p>
            </div>

            <div className="relative w-full h-[300px] md:h-[420px] rounded-xl overflow-hidden">
              <Image
                src="/img/meeting.jpg"
                alt="Team Meeting"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>{" "}
      </section>
    </>
  );
}

const leaders = [
  {
    name: "Rajeev Singh",
    role: "Co-Founder",
    img: "/img/t1.jpg",
    // Replace these URLs with the actual profile links
    links: {
      fb: "https://facebook.com/profile1",
      tw: "https://twitter.com/profile1",
      li: "https://linkedin.com/in/profile1",
    },
  },
  {
    name: "Neha Rao",
    role: "Marketing Head",
    img: "/img/m2.jpg",
    links: {
      fb: "https://facebook.com/neha",
      tw: "https://twitter.com/neha",
      li: "https://linkedin.com/in/neha",
    },
  },
  {
    name: "Aman Dev",
    role: "Sales Head",
    img: "/img/t2.jpg",
    links: {
      fb: "https://facebook.com/neha",
      tw: "https://twitter.com/neha",
      li: "https://linkedin.com/in/neha",
    },
  },
  {
    name: "Preeti Jain",
    role: "Sales Head",
    img: "/img/m4.jpg",
    links: {
      fb: "https://facebook.com/neha",
      tw: "https://twitter.com/neha",
      li: "https://linkedin.com/in/neha",
    },
  },
  {
    name: "Rajeev Singh",
    role: "Co-Founder",
    img: "/img/t4.jpg",
    links: {
      fb: "https://facebook.com/neha",
      tw: "https://twitter.com/neha",
      li: "https://linkedin.com/in/neha",
    },
  },
  {
    name: "Pradeep Rathi",
    role: "Co-Founder",
    img: "/img/m6.jpg",
    links: {
      fb: "https://facebook.com/neha",
      tw: "https://twitter.com/neha",
      li: "https://linkedin.com/in/neha",
    },
  },
];
