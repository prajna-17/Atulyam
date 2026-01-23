export default function MapSection({ property }) {
  const lat = property?.coordinates?.lat;
  const lng = property?.coordinates?.lng;

  if (!lat || !lng) return null;

  const mapSrc = `https://www.google.com/maps?q=${lat},${lng}&z=14&output=embed`;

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
          src={mapSrc}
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
