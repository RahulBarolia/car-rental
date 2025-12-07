import React from "react";

const Services = () => {
  return (
    <section id="service" className="py-16 bg-gray-900">
      <div className="container px-4 mx-auto ">
        <h2 className="text-center font-semibold text-2xl text-orange-300 mb-2">
          our services
        </h2>
        <p className="text-gray-400 text-center mb-12">
          We provide top-quality car rental solutions designed to make your
          travel smooth, convenient, and enjoyable.
        </p>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:grid-cols-4">
          <div className="relative p-6 bg-white rounded-lg shadow-md transform -rotate-3">
            {/* Background layer */}
            <div className="absolute inset-0 -z-10 rounded-lg  bg-gradient-to-r from-rose-300 to-rose-400 transform rotate-3"></div>

            <h3 className="text-xl font-bold mb-2">Daily Car Rentals</h3>
            <p className="text-gray-600">
              Perfect for short trips, city travel, or day tours with flexible
              rent options.
            </p>
          </div>

          <div className="relative p-6 bg-white rounded-lg shadow-md transform -rotate-3">
            {/* Background layer */}
            <div className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-r from-rose-300 to-amber-300 transform rotate-3"></div>

            <h3 className="text-xl font-bold mb-2">Long-Term Rentals</h3>
            <p className="text-gray-600">
              Enjoy discounted long-term rental packages with full customer
              support.
            </p>
          </div>

          <div className="relative p-6 bg-white rounded-lg shadow-md transform -rotate-3">
            {/* Background layer */}
            <div className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-r from-rose-300 to-rose-400 transform rotate-3"></div>

            <h3 className="text-xl font-bold mb-2">Airport Pickup & Drop</h3>
            <p className="text-gray-600">
              On-time airport pickups and drop-offs with professional service.
            </p>
          </div>

          <div className="relative p-6 bg-white rounded-lg shadow-md transform -rotate-3">
            {/* Background layer */}
            <div className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-r from-rose-300 to-amber-300 transform rotate-3"></div>

            <h3 className="text-xl font-bold mb-2">Luxury Car Rentals</h3>
            <p className="text-gray-600">
              Choose premium sedans, SUVs, and luxury cars for events or
              business travel.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
