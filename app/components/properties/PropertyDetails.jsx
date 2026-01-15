import Image from "next/image";
import { FiMapPin, FiPhone, FiMessageSquare } from "react-icons/fi";

export default function PropertyDetails() {
  return (
    <section className="px-4 sm:px-7 py-4 max-w-6xl mx-auto mt-10">
      <div
        className="
          grid grid-cols-1
          lg:grid-cols-12
          gap-6
        "
      >
        {/* LEFT */}
        <div className="lg:col-span-8 space-y-6">
          {/* Title + Description */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-800">
              Allampus Villa, Noida
            </h2>

            <p className="mt-3 text-sm text-gray-600 leading-relaxed max-w-[620px]">
              It is a long established fact that a reader will be distracted by
              the readable content of a page when looking at its layout. The
              point of using Lorem Ipsum is that it has a more or less normal
              distribution of letters making it readable. Many desktop
              publishing packages use Lorem Ipsum as default text. Various
              versions have evolved over the years with slight changes. This
              helps designers focus more on layout rather than content.
            </p>
          </div>

          {/* Configuration Card */}
          <div
            className="
              bg-white rounded-2xl p-6
              shadow-[0_10px_30px_rgba(0,0,0,0.06)]
              transition-all duration-300
              hover:shadow-[0_14px_40px_rgba(0,0,0,0.08)]
            "
          >
            <h3 className="text-sm font-semibold mb-4 underline">
              Configuration
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <ConfigItem label="Developer Name" value="Hariom Builder" />
              <ConfigItem label="Project Name" value="Hariom Builder" />
              <ConfigItem label="Rera No." value="ABCD123456789" />
              <ConfigItem label="Property Type" value="Personal" />
              <ConfigItem label="Apartment/Villa" value="Villa" />
              <ConfigItem label="Possession Status" value="From March, 2026" />
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="lg:col-span-4 space-y-6">
          {/* Agent Card */}
          <div
            className="
              bg-white rounded-2xl p-6 text-center
              shadow-[0_10px_30px_rgba(0,0,0,0.06)]
              transition-all duration-500 ease-out
              hover:-translate-y-[4px]
              hover:shadow-[0_18px_45px_rgba(0,0,0,0.10)]
              group
            "
          >
            <div className="relative w-[80px] h-[80px] mx-auto">
              <Image
                src="/img/r1.jpeg"
                alt="Agent"
                fill
                className="rounded-full object-cover
                transition-transform duration-500
                group-hover:scale-105"
              />
            </div>

            <h4 className="mt-4 font-semibold text-gray-800 group-hover:text-[#0A1A4F] transition-colors">
              Lorem Ipsum
            </h4>

            <span className="text-[11px] bg-blue-100 text-blue-700 px-3 py-1 rounded-full inline-block mt-1">
              AGENT
            </span>

            <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mt-4">
              <FiMapPin />
              550 Hudson Hills
            </div>

            <div className="flex gap-3 mt-5">
              <button className="flex-1 flex items-center justify-center gap-2 bg-blue-500 text-white py-2 rounded-lg text-sm hover:bg-blue-600 transition">
                <FiMessageSquare /> Chat
              </button>

              <button className="flex-1 flex items-center justify-center gap-2 bg-green-500 text-white py-2 rounded-lg text-sm hover:bg-green-600 transition">
                <FiPhone /> Call
              </button>
            </div>
          </div>

          {/* Inquiry Form */}
          <div
            className="
              bg-white rounded-2xl p-4
              shadow-[0_10px_30px_rgba(0,0,0,0.06)]
              transition-all duration-500
              hover:-translate-y-[4px]
              hover:shadow-[0_18px_45px_rgba(0,0,0,0.10)]
            "
          >
            <h4 className="text-sm font-semibold mb-5 underline underline-offset-4">
              Real Estate Inquiry Form
            </h4>

            <form className="space-y-2">
              <FormField label="Inquiry Type">
                <input className="form-input" placeholder="Renting Property" />
              </FormField>

              <FormField label="Name">
                <input className="form-input" placeholder="John Doe" />
              </FormField>

              <FormField label="Email">
                <input className="form-input" placeholder="example@email.com" />
              </FormField>

              <FormField label="Phone (Optional)">
                <input className="form-input" placeholder="+91 XXXXX XXXXX" />
              </FormField>

              <FormField label="Message">
                <textarea
                  className="form-input h-16 resize-none"
                  placeholder="Please enter your message"
                />
              </FormField>

              <button className="w-full bg-[#0A1A4F] text-white py-2.5 rounded-lg text-sm hover:bg-[#122a7a] transition">
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= SUB COMPONENTS ================= */

function ConfigItem({ label, value }) {
  return (
    <div
      className="
        bg-[#F8FAFC] rounded-xl p-4
        shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)]
        transition-all duration-300
        hover:shadow-[0_8px_20px_rgba(0,0,0,0.08)]
        hover:-translate-y-[2px]
      "
    >
      <p className="text-[11px] uppercase tracking-wide text-gray-400">
        {label}
      </p>
      <p className="text-sm font-semibold text-gray-800 mt-1">{value}</p>
    </div>
  );
}

function FormField({ label, children }) {
  return (
    <div>
      <label className="text-[11px] uppercase tracking-wide text-gray-400 block mb-1">
        {label}
      </label>
      {children}
    </div>
  );
}
