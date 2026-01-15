"use client";

import Image from "next/image";

export default function WideSelection() {
  return (
    <section className="w-full bg-white py-16">
      <div
        className="max-w-7xl mx-auto px-4 sm:px-6
        grid grid-cols-1 md:grid-cols-12 gap-8"
      >
        {/* LEFT BIG IMAGE */}
        <div
          className="md:col-span-5
          h-[320px] sm:h-[420px] md:h-[620px]
          overflow-hidden rounded-l-none md:rounded-l-[48px]"
        >
          <Image
            src="/img/p1.jpeg"
            alt="Main Interior"
            width={700}
            height={800}
            className="w-full h-full object-cover"
          />
        </div>

        {/* RIGHT SIDE */}
        <div className="md:col-span-7 flex flex-col gap-8">
          {/* TOP ROW */}
          <div
            className="grid grid-cols-1 sm:grid-cols-2
            gap-6 md:gap-8 items-center"
          >
            <div className="overflow-hidden h-[220px] sm:h-48">
              <Image
                src="/img/p6.png"
                alt=""
                width={300}
                height={300}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="text-center sm:text-left">
              <h3 className="text-2xl sm:text-3xl font-bold text-black mb-4">
                Wide Selection Of Properties
              </h3>

              <p
                className="text-gray-500 text-sm leading-relaxed
                max-w-xs mx-auto sm:mx-0"
              >
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard.
              </p>

              <div className="w-16 h-[3px] bg-blue-400 mt-6 mx-auto sm:mx-0" />
            </div>
          </div>

          {/* BOTTOM ROW */}
          <div
            className="grid grid-cols-1 sm:grid-cols-10
            gap-6 h-full"
          >
            {/* BIG WIDE IMAGE */}
            <div
              className="sm:col-span-7
              h-[240px] sm:h-auto
              overflow-hidden rounded-xl"
            >
              <Image
                src="/img/p2.png"
                alt=""
                width={600}
                height={400}
                className="w-full h-full object-cover"
              />
            </div>

            {/* STACKED SMALL IMAGES */}
            <div
              className="sm:col-span-3
              flex flex-row sm:flex-col gap-4"
            >
              <div
                className="flex-1 h-[160px] sm:h-auto
                overflow-hidden rounded-tr-[40px]"
              >
                <Image
                  src="/img/p4.png"
                  alt=""
                  width={300}
                  height={200}
                  className="w-full h-full object-cover"
                />
              </div>

              <div
                className="flex-1 h-[160px] sm:h-auto
                overflow-hidden rounded-br-[80px]"
              >
                <Image
                  src="/img/p6.png"
                  alt=""
                  width={300}
                  height={200}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
