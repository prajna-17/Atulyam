"use client";

import Image from "next/image";
import { useState } from "react";

export default function WhyChooseUs() {
  const whyChooseUs = [
    {
      title: "Trusted Property Experts",
      desc: "We bring deep market knowledge and honest advice to help you make confident property decisions.",
    },
    {
      title: "Personalized Property Solutions",
      desc: "Your needs matter. We carefully shortlist properties that fit your budget, lifestyle, and future plans.",
    },
    {
      title: "Smooth & Hassle-Free Process",
      desc: "From the first inquiry to final paperwork, we manage everything so you don’t have to worry.",
    },
  ];

  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // 🔊 play sound
    const audio = new Audio("/sounds/pop.mp3");
    audio.play();

    // show popup
    setShowPopup(true);

    // auto close popup
    setTimeout(() => {
      setShowPopup(false);
    }, 2500);

    // reset form
    e.target.reset();
  };

  return (
    <section className="w-full bg-[#050B2E] py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <h2 className="text-white text-2xl sm:text-3xl font-semibold mb-12 max-w-md">
          Why Our Service Is The <br /> Perfect Choice?
        </h2>

        {/* ================= DESKTOP VERSION (UNCHANGED) ================= */}
        <div className="relative rounded-2xl overflow-hidden hidden md:block">
          <Image
            src="/img/p3.png"
            alt="Why choose us"
            width={1400}
            height={700}
            className="w-full h-[600px] object-cover"
          />

          <div className="absolute inset-0 bg-black/35" />

          <div className="absolute inset-0 flex items-center justify-between px-16">
            {/* LEFT TEXT */}
            <div className="text-white max-w-md space-y-10">
              {whyChooseUs.map((item, index) => (
                <div key={index}>
                  <h3 className="text-3xl font-bold mb-2">
                    {String(index + 1).padStart(2, "0")}. <br />
                    <span className="text-xl font-semibold">{item.title}</span>
                  </h3>
                  <p className="text-white/80 text-sm leading-relaxed max-w-[360px]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* RIGHT FORM */}
            <div className="bg-white rounded-2xl p-5 w-[380px] shadow-xl">
              <h4 className="text-lg font-semibold text-[#050B2E] mb-2">
                Real Estate Inquiry Form
              </h4>
              <div className="w-20 h-[2px] bg-gray-400 mb-6"></div>

              <form onSubmit={handleSubmit} className="space-y-4 text-sm">
                {[
                  { label: "Inquiry Type", type: "select" },
                  { label: "Name", type: "text", placeholder: "John Doe" },
                  {
                    label: "Email",
                    type: "email",
                    placeholder: "example@domain.com",
                  },
                  {
                    label: "Phone (Optional)",
                    type: "tel",
                    placeholder: "+1 (123) 456-0509",
                  },
                ].map((field, i) => (
                  <div key={i}>
                    <label className="block text-gray-900 mb-1 font-semibold">
                      {field.label}
                    </label>
                    {field.type === "select" ? (
                      <select
                        required
                        className="w-full border border-gray-300 rounded-md px-3 py-2"
                      >
                        <option>Renting Property</option>
                      </select>
                    ) : (
                      <input
                        required={field.type !== "tel"}
                        type={field.type}
                        placeholder={field.placeholder}
                        className="w-full border border-gray-300 rounded-md px-3 py-2"
                      />
                    )}
                  </div>
                ))}

                <div>
                  <label className="block text-gray-900 mb-1 font-semibold">
                    Message
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Please Enter Your Message"
                    className="w-full border border-gray-300 rounded-md px-3 py-2 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#050B2E] text-white py-2.5 rounded-md font-semibold"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* ================= MOBILE VERSION (UNCHANGED) ================= */}
        <div className="md:hidden">
          <div className="relative rounded-2xl overflow-hidden">
            <Image
              src="/img/p3.png"
              alt="Why choose us"
              width={1400}
              height={700}
              className="w-full h-[420px] object-cover"
            />
            <div className="absolute inset-0 bg-black/45" />

            <div className="absolute inset-0 p-6 flex flex-col justify-center space-y-8">
              {whyChooseUs.map((item, index) => (
                <div key={index} className="text-white">
                  <h3 className="text-sm font-bold mb-1">
                    {String(index + 1).padStart(2, "0")}. <br />
                    <span className="text-lg font-semibold">{item.title}</span>
                  </h3>
                  <p className="text-white/80 text-sm leading-relaxed">
                    {item.desc}{" "}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 mt-6 shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-4 text-sm">
              <select
                required
                className="w-full border border-gray-300 rounded-md px-3 py-2"
              >
                <option>Renting Property</option>
              </select>

              <input
                required
                type="text"
                placeholder="John Doe"
                className="w-full border border-gray-300 rounded-md px-3 py-2"
              />

              <input
                required
                type="email"
                placeholder="example@domain.com"
                className="w-full border border-gray-300 rounded-md px-3 py-2"
              />

              <input
                type="tel"
                placeholder="+1 (123) 456-0509"
                className="w-full border border-gray-300 rounded-md px-3 py-2"
              />

              <textarea
                rows={3}
                placeholder="Please Enter Your Message"
                className="w-full border border-gray-300 rounded-md px-3 py-2 resize-none"
              />

              <button
                type="submit"
                className="w-full bg-[#050B2E] text-white py-2.5 rounded-md font-semibold"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* ================= SUCCESS POPUP ================= */}
      {showPopup && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative bg-white px-6 py-4 rounded-xl shadow-xl text-center">
            <p className="text-[#050B2E] font-semibold text-lg">
              Inquiry Sent Successfully 🎉
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Our team will contact you shortly.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
