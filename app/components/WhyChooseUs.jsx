"use client";

import Image from "next/image";

export default function WhyChooseUs() {
  return (
    <section className="w-full bg-[#050B2E] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <h2 className="text-white text-2xl sm:text-3xl font-semibold mb-12 max-w-md">
          Why Our Service Is The <br /> Perfect Choice?
        </h2>

        {/* ================= DESKTOP VERSION (UNTOUCHED) ================= */}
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
              {[1, 2, 3].map((num) => (
                <div key={num}>
                  <h3 className="text-3xl font-bold mb-2">
                    {String(num).padStart(2, "0")}. <br />
                    <span className="text-xl font-semibold">Lorem Ipsum</span>
                  </h3>
                  <p className="text-white/80 text-sm leading-relaxed max-w-[360px]">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    diam nonummy nibh euismod.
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

              <form className="space-y-4 text-sm">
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
                      <select className="w-full border border-gray-300 rounded-md px-3 py-2">
                        <option>Renting Property</option>
                      </select>
                    ) : (
                      <input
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

        {/* ================= MOBILE VERSION ================= */}
        <div className="md:hidden">
          {/* IMAGE + TEXT */}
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
              {[1, 2, 3].map((num) => (
                <div key={num} className="text-white">
                  <h3 className="text-2xl font-bold mb-1">
                    {String(num).padStart(2, "0")}.{" "}
                    <span className="text-lg font-semibold">Lorem Ipsum</span>
                  </h3>
                  <p className="text-white/80 text-sm leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* FORM BELOW IMAGE */}
          <div className="bg-white rounded-2xl p-5 mt-6 shadow-xl">
            <h4 className="text-lg font-semibold text-[#050B2E] mb-2">
              Real Estate Inquiry Form
            </h4>
            <div className="w-20 h-[2px] bg-gray-400 mb-6"></div>

            <form className="space-y-4 text-sm">
              <select className="w-full border border-gray-300 rounded-md px-3 py-2">
                <option>Renting Property</option>
              </select>

              <input
                type="text"
                placeholder="John Doe"
                className="w-full border border-gray-300 rounded-md px-3 py-2"
              />

              <input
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
    </section>
  );
}
