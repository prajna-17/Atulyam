const HeroSection = () => {
  return (
    <section className="relative w-full">
      {/* Background Image */}
      <div
        className="h-[70vh] w-full bg-cover bg-center rounded-xl"
        style={{
          backgroundImage: "url('/img/abouthero.jpg')",
        }}
      >
        {/* Dark Overlay */}

        {/* Text */}
        <div className="relative z-10 h-full flex items-center px-6 md:px-20">
          <h1 className="text-white text-3xl md:text-5xl font-bold leading-tight max-w-lg mt-50">
            Your Trusted <br />
            Real Estate Partner
          </h1>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="static md:absolute md:left-1/2 md:-translate-x-1/2 md:bottom-[40px] w-full md:w-[80%] bg-[#0A1230] shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-3 text-center py-8 gap-6">
          <div>
            <h2 className="text-white text-3xl font-bold">330+</h2>
            <p className="text-gray-300 mt-1">Families Served</p>
          </div>
          <div>
            <h2 className="text-white text-3xl font-bold">550+</h2>
            <p className="text-gray-300 mt-1">Sales Closed</p>
          </div>
          <div>
            <h2 className="text-white text-3xl font-bold">990+</h2>
            <p className="text-gray-300 mt-1">Home Sold</p>
          </div>
        </div>
      </div>

      {/* Spacer so next section doesn’t overlap */}
      <div className="h-32"></div>
    </section>
  );
};

export default HeroSection;
