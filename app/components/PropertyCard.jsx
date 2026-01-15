"use client";

import Image from "next/image";
import { IoBedOutline } from "react-icons/io5";
import { PiBathtub } from "react-icons/pi";
import { BsArrowsFullscreen } from "react-icons/bs";
import { FaParking } from "react-icons/fa";
import { HiOutlineLocationMarker } from "react-icons/hi";

export default function PropertyCard({ data, active }) {
  return (
    <div
      className={`relative w-full sm:w-[360px]
      rounded-2xl overflow-hidden transition-all duration-500
      ${active ? "sm:scale-110 opacity-100 z-20" : "sm:scale-90 opacity-50"}`}
    >
      {/* Image */}
      <div className="relative">
        <Image
          src={data.image}
          alt={data.title}
          width={420}
          height={280}
          className="w-full h-[300px] sm:h-[360px] object-cover"
        />

        {/* Bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40
        bg-gradient-to-t from-white/95 via-white/70 to-transparent"
        />
      </div>

      {/* Content */}
      <div className="absolute bottom-6 left-0 right-0 px-5">
        <h3 className="text-black font-semibold text-sm mb-2 text-left">
          {data.title}
        </h3>

        <div className="flex flex-wrap gap-4 text-[10px] text-gray-600 mb-2 font-medium">
          <span className="flex items-center gap-1">
            <IoBedOutline /> {data.beds} Beds
          </span>
          <span className="flex items-center gap-1">
            <PiBathtub /> {data.baths} Baths
          </span>
          <span className="flex items-center gap-1">
            <BsArrowsFullscreen /> {data.area}
          </span>
          <span className="flex items-center gap-1">
            <FaParking /> {data.parking} Parking
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="flex items-center gap-1 text-[10px] text-emerald-900 font-medium">
            <HiOutlineLocationMarker />
            {data.location}
          </span>

          <span className="text-emerald-900 font-semibold text-lg">
            ${data.price}
            <span className="text-sm">/month</span>
          </span>
        </div>
      </div>
    </div>
  );
}
