// app/components/properties/PropertyHero.jsx
import Image from "next/image";
import { FiMapPin, FiHome, FiMaximize2, FiLayers, FiTag } from "react-icons/fi";

export default function PropertyHero() {
  return (
    <section className="px-4 sm:px-7 py-4 max-w-6xl mx-auto">
      {/* ================= GALLERY ================= */}
      <div
        className="
          grid grid-cols-1
          lg:grid-cols-3
          gap-4
          h-auto lg:h-[450px]
        "
      >
        {/* ================= MAIN IMAGE ================= */}
        <div
          className="
            lg:col-span-2
            rounded-xl overflow-hidden relative
            h-[300px] sm:h-[360px] lg:h-full
          "
        >
          <Image
            src="/img/main.jpeg"
            alt="Property"
            fill
            className="object-cover"
          />
        </div>

        {/* ================= MOBILE THUMB SLIDER ================= */}
        <div className="lg:hidden overflow-x-auto no-scrollbar">
          <div className="flex gap-3 mt-3 px-1">
            {/* Thumb 1 */}
            <Thumb img="/img/p2.png" />

            {/* Thumb 2 */}
            <Thumb img="/img/p2.png" />

            {/* SEE MORE */}
            <div className="relative min-w-[120px] h-[90px] rounded-lg overflow-hidden cursor-pointer group">
              <Image
                src="/img/p2.png"
                alt="See more"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-xs font-semibold group-hover:bg-black/70 transition">
                See More
              </div>
            </div>
          </div>
        </div>

        {/* ================= DESKTOP SIDE IMAGES (UNCHANGED) ================= */}
        <div className="hidden lg:grid grid-rows-3 gap-4 h-full">
          <div className="rounded-xl overflow-hidden relative">
            <Image src="/img/p2.png" alt="" fill className="object-cover" />
          </div>

          <div className="rounded-xl overflow-hidden relative">
            <Image src="/img/p2.png" alt="" fill className="object-cover" />
          </div>

          <div className="relative rounded-xl overflow-hidden cursor-pointer group">
            <Image
              src="/img/p2.png"
              alt="See more"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white font-semibold group-hover:bg-black/70 transition">
              See More Photos
            </div>
          </div>
        </div>
      </div>

      {/* ================= INFO BAR ================= */}
      <div className="mt-4">
        <div className="w-full bg-[#0A1A4F] rounded-xl px-3 py-3">
          <div className="flex flex-wrap gap-3">
            <InfoItem icon={<FiMapPin />} text="550 Hudson Hills" />
            <InfoItem icon={<FiHome />} text="Villa" />
            <InfoItem icon={<FiMaximize2 />} text="4000 sq. ft." />
            <InfoItem icon={<FiLayers />} text="3 BHK" />
            <InfoItem icon={<FiTag />} text="₹ 85.51 Lac*" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= THUMB COMPONENT ================= */

function Thumb({ img }) {
  return (
    <div className="min-w-[120px] h-[90px] rounded-lg overflow-hidden relative">
      <Image src={img} alt="" fill className="object-cover" />
    </div>
  );
}

/* ================= INFO ITEM ================= */

function InfoItem({ icon, text }) {
  return (
    <div className="flex-1 min-w-[140px] flex items-center gap-2 bg-gray-200 text-[#0A1A4F] px-3 py-2 rounded-md text-xs font-semibold justify-center">
      <span className="text-sm">{icon}</span>
      {text}
    </div>
  );
}
