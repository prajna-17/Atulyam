export default function MapSection() {
  return (
    <section className="px-4 sm:px-7 py-6 sm:py-8 max-w-6xl mx-auto">
      <div
        className="
          bg-white rounded-2xl p-3 sm:p-4
          shadow-[0_10px_30px_rgba(0,0,0,0.06)]
          transition-all duration-300
          hover:shadow-[0_14px_40px_rgba(0,0,0,0.08)]
        "
      >
        <iframe
          title="Property Location"
          src="https://www.google.com/maps?q=33.8025,-84.2871&z=14&output=embed"
          className="
            w-full
            h-[240px] sm:h-[280px] md:h-[320px]
            rounded-xl
          "
          loading="lazy"
        />
      </div>
    </section>
  );
}
