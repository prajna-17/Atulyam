"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AboutStats() {
  const router = useRouter();
  const [clicked, setClicked] = useState(false);

  const handleLoadMore = () => {
    const audio = new Audio("/sounds/pop.mp3");
    audio.play();

    setClicked(true);

    setTimeout(() => {
      router.push("/listings");
    }, 300);
  };

  return (
    <section className="w-full bg-white py-16 lg:py-24">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* BLUE CONTAINER */}
        <div
          className="
            relative bg-[#050B2E] rounded-3xl overflow-hidden
            flex flex-col lg:flex-row
            min-h-[auto] lg:min-h-[420px]
          "
        >
          {/* LEFT CONTENT */}
          <div
            className="
              relative z-10
              w-full lg:w-1/2
              px-6 sm:px-10 lg:px-14
              py-12 lg:py-0
              text-white
              flex flex-col justify-center
            "
          >
            <p className="text-sm mb-3 opacity-80">About Us</p>

            <h2 className="text-2xl sm:text-3xl font-semibold leading-snug mb-5">
              Search, Find, and Invest Good <br className="hidden sm:block" />
              Properties for You with Us
            </h2>

            <p className="text-sm text-white/75 leading-relaxed max-w-md mb-8">
              We simplify your property journey by offering verified listings,
              prime locations, and transparent guidance. Whether you’re buying,
              renting, or investing — we help you make smarter decisions with
              ease.
            </p>

            <button
              onClick={handleLoadMore}
              className={`
    border border-white/60 px-6 py-2 rounded-md text-sm
    transition-all duration-300 w-fit
    hover:bg-white hover:text-[#050B2E]
    ${clicked ? "scale-95" : "scale-100"}
  `}
            >
              Load More →
            </button>
          </div>

          {/* RIGHT IMAGE */}
          <div
            className="
    relative lg:absolute
    right-0 bottom-0
    w-full lg:w-[48%]
    h-[300px] sm:h-[320px] lg:h-full
    overflow-hidden
  "
          >
            <Image
              src="/img/about.jpeg"
              alt="About"
              fill
              className="object-cover object-bottom"
              style={{
                clipPath: "ellipse(95% 100% at 100% 100%)",
              }}
            />
          </div>

          {/* CIRCLE STATS */}
          {/* CIRCLE STATS */}
          <div
            className="
    absolute
    left-1/2
    -translate-x-1/2
    bottom-[150px]
    z-20

    lg:left-auto
    lg:bottom-auto
    lg:right-[20%]
    lg:top-1/2
    lg:-translate-y-1/2
  "
          >
            <div className="w-[180px] h-[180px] sm:w-[220px] sm:h-[220px] rounded-full border-[6px] border-white flex flex-col items-center justify-center text-white bg-[#050B2E]">
              <h3 className="text-4xl sm:text-5xl font-bold">10K+</h3>
              <p className="text-sm mt-1 text-center">Properties in List</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
