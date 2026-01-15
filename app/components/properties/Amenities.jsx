import { FaSwimmingPool, FaParking } from "react-icons/fa";
import { MdElevator } from "react-icons/md";
import { GiGate } from "react-icons/gi";

export default function Amenities() {
  return (
    <section className="px-4 sm:px-7 py-6 max-w-6xl mx-auto">
      <div
        className="
          bg-white rounded-2xl p-6
          shadow-[0_10px_30px_rgba(0,0,0,0.06)]
          transition-all duration-500 ease-out
          hover:-translate-y-[4px]
          hover:shadow-[0_18px_45px_rgba(0,0,0,0.10)]
        "
      >
        <h3 className="text-sm font-semibold underline mb-6">Amenities</h3>

        <div
          className="
            grid grid-cols-1
            sm:grid-cols-2
            gap-y-6 sm:gap-y-8
            gap-x-8 lg:gap-x-24
            px-0 sm:px-6 lg:px-20
          "
        >
          {/* LEFT COLUMN */}
          <div className="pl-0 sm:pl-4 lg:pl-10 space-y-6 sm:space-y-8">
            <AmenityItem icon={<MdElevator />} label="Lift" />
            <AmenityItem icon={<FaParking />} label="Car parking" />
          </div>

          {/* RIGHT COLUMN */}
          <div className="pl-0 sm:pl-4 lg:pl-6 space-y-6 sm:space-y-8">
            <AmenityItem icon={<FaSwimmingPool />} label="Swimming Pool" />
            <AmenityItem icon={<GiGate />} label="Paved Compound" />
          </div>
        </div>
      </div>
    </section>
  );
}

function AmenityItem({ icon, label }) {
  return (
    <div
      className="
        flex items-center gap-4 h-[48px]
        transition-all duration-300 ease-out
        hover:translate-x-1
      "
    >
      <span
        className="
          text-2xl text-[#0A1A4F] flex-shrink-0
          transition-all duration-300
          hover:scale-110 hover:text-[#122a7a]
        "
      >
        {icon}
      </span>

      <span className="text-sm font-medium text-gray-700">{label}</span>
    </div>
  );
}
