import React from "react";

const Hero = () => {
  return (
    <section
      id="home"
      className="bg-[url('/car.webp')] bg-cover bg-center min-h-screen relative flex items-center"
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/70 z-10"></div>

      {/* Container */}
      <div className="container mx-auto px-6 relative z-20 flex flex-col lg:flex-row items-center justify-between gap-4 pt-16">
        {/* Left Side: Text */}
        <div className="lg:w-1/2 text-white">
          <h1 className="text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-orange-300 to-orange-500 bg-clip-text text-transparent">
            Rent Your Dream Car Today
          </h1>
          <p className="text-md mb-6">
            Choose from our wide range of luxury, SUV, and economy cars for your
            journey.
          </p>
        </div>

        <div className="lg:w-1/2 bg-white backdrop-blur-md bg-opacity-90 p-4 rounded-lg shadow-lg w-full">
          <h2 className="text-3xl font-semibold mb-4 text-orange-400 text-center">
            Book Your Car
          </h2>
          <form action="" className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="choose car type"
                className="w-full px-4 py-4  rounded-full bg-gray-900 placeholder:text-white text-white"
              />
            </div>

            <div className="flex flex-col gap-2 md:flex-row justify-between">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Pick up location"
                  className="w-full px-4 py-4  rounded-full bg-gray-900 placeholder:text-white text-white"
                />
              </div>

              <div className="flex-1">
                <input
                  type="text"
                  placeholder="pick up date"
                  className="w-full px-4 py-4  rounded-full bg-gray-900 placeholder:text-white text-white"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 md:flex-row justify-between">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="drop off location"
                  className="w-full px-4 py-4  rounded-full bg-gray-900 placeholder:text-white text-white"
                />
              </div>

              <div className="flex-1">
                <input
                  type="text"
                  placeholder="return date"
                  className="w-full px-4 py-4  rounded-full bg-gray-900 placeholder:text-white text-white"
                />
              </div>
            </div>

            <button className="w-full py-4 bg-amber-400 rounded-full mt-2 cursor-pointer text-md">
              rent now
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Hero;
