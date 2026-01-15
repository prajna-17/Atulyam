// app/components/categories/Hero.jsx
"use client";

export default function Hero() {
  return (
    <>
      {/* HERO IMAGE */}
      <section className="relative w-full h-[420px]">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/img/hero2.jpg')",
          }}
        />

        {/* FILTER BAR */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-7xl">
          <div className="bg-[#0B1235] rounded-xl px-6 py-5 shadow-2xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
              {[
                "Property Type",
                "Locality",
                "Bedrooms",
                "Price Range",
                "Developer",
              ].map((label) => (
                <select
                  key={label}
                  className="
                    w-full bg-white text-gray-700
                    px-4 py-3 rounded-lg text-sm font-medium
                    outline-none border border-transparent
                    transition-all duration-300
                    hover:border-blue-400
                    focus:ring-2 focus:ring-blue-500
                  "
                >
                  <option>{label}</option>
                </select>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH ROW BELOW HERO */}
      <section className="w-full px-6 mt-10">
        <div className="max-w-7xl mx-auto border border-gray-300 rounded-xl p-5 flex flex-col md:flex-row items-center gap-4">
          {/* Input + Button */}
          <div className="flex w-full md:w-[60%]">
            <input
              type="text"
              placeholder="Search Properties"
              className="
                w-full px-4 py-3 border border-gray-300 rounded-l-lg
                focus:outline-none focus:ring-2 focus:ring-blue-500
              "
            />
            <button
              className="
                bg-blue-500 hover:bg-blue-600
                text-white px-8 rounded-r-lg
                transition-all duration-300
              "
            >
              Search
            </button>
          </div>

          {/* Result text */}
          <p className="text-sm text-gray-500 md:ml-auto">
            Showing <span className="font-semibold">20</span> result based on
            your selection
          </p>
        </div>
      </section>
    </>
  );
}
