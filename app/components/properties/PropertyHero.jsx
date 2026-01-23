// app/components/properties/PropertyHero.jsx

"use client";

import Image from "next/image";
import { useState } from "react";
import { createPortal } from "react-dom";

import { FiMapPin, FiHome, FiMaximize2, FiLayers, FiTag } from "react-icons/fi";

export default function PropertyHero({ property }) {
  const images = property.images || [];
  if (!images.length) return null;

  const [showGallery, setShowGallery] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  return (
    <>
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
              src={images[0]}
              alt={property.name}
              fill
              className="object-cover"
            />
          </div>

          {/* ================= MOBILE THUMB SLIDER ================= */}
          <div className="lg:hidden overflow-x-auto no-scrollbar">
            <div className="flex gap-3 mt-3 px-1">
              {/* Thumb 1 */}
              {images.slice(1, 3).map((img, i) => (
                <Thumb key={i} img={img} />
              ))}

              {/* SEE MORE */}
              <div
                onClick={() => {
                  setActiveImage(0);
                  setShowGallery(true);
                }}
                className="relative min-w-[120px] h-[90px] rounded-lg overflow-hidden cursor-pointer group"
              >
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
          {/* ================= DESKTOP SIDE IMAGES ================= */}
          {/* ================= DESKTOP SIDE IMAGES ================= */}
          <div className="hidden lg:grid grid-rows-3 gap-4 h-full">
            {images.slice(1, 3).map((img, i) => (
              <div
                key={i}
                className="rounded-xl overflow-hidden relative cursor-pointer"
                onClick={() => {
                  setActiveImage(i + 1);
                  setShowGallery(true);
                }}
              >
                <Image src={img} alt="" fill className="object-cover" />
              </div>
            ))}

            {/* SEE MORE */}
            <div
              onClick={() => setShowGallery(true)}
              className="relative rounded-xl overflow-hidden cursor-pointer group"
            >
              <Image
                src={images[3] || images[0]}
                alt=""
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
              <InfoItem icon={<FiMapPin />} text={property.location} />
              <InfoItem icon={<FiHome />} text={property.type} />
              <InfoItem
                icon={<FiMaximize2 />}
                text={property.configuration.size}
              />
              <InfoItem icon={<FiLayers />} text={property.configuration.bhk} />
              <InfoItem icon={<FiTag />} text={property.price} />
            </div>
          </div>
        </div>
      </section>
      {showGallery &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center">
            {/* BACKDROP */}
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-md animate-fadeIn"
              onClick={() => setShowGallery(false)}
            />

            {/* MODAL */}
            <div
              className="relative z-10 w-[95%] max-w-5xl
                       bg-white rounded-2xl shadow-2xl
                       p-4 sm:p-6
                       animate-modalIn"
            >
              {/* CLOSE */}
              <button
                onClick={() => setShowGallery(false)}
                className="absolute top-4 right-4
                         w-9 h-9 rounded-full
                         bg-black text-white
                         flex items-center justify-center
                         hover:scale-105 transition"
              >
                ✕
              </button>

              {/* MAIN IMAGE */}
              <div
                className="relative w-full max-w-[720px]
             h-[220px] sm:h-[320px]
             mx-auto
             rounded-xl overflow-hidden"
              >
                <Image
                  key={activeImage}
                  src={images[activeImage]}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 900px"
                  priority
                  className="object-cover animate-imageFade"
                />
              </div>

              {/* THUMBNAILS */}
              <div className="flex gap-3 mt-5 flex-wrap justify-center">
                {images.map((img, i) => (
                  <div
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`relative min-w-[90px] h-[70px]
                              rounded-lg overflow-hidden cursor-pointer
                              ${
                                activeImage === i
                                  ? "ring-2 ring-[#0A1A4F] scale-105"
                                  : "opacity-80 hover:opacity-100"
                              }`}
                  >
                    <Image src={img} alt="" fill className="object-cover" />
                  </div>
                ))}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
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
