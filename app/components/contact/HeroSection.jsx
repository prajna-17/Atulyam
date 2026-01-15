"use client";

const ContactHero = () => {
  return (
    <section className="relative w-full h-[70vh] min-h-[420px]">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/img/contact-hero.jpg')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#0A1230]/80" />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto w-full px-6 md:px-20">
          <h1 className="text-white text-sm md:text-5xl font-semibold leading-tight">
            Contact Us
          </h1>
          <p className="text-gray-200 mt-3 text-base md:text-lg">
            We will be happy to assist you
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;
