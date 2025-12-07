import React from "react";
import toyota from "../assets/toyota.webp";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
const Blog = () => {
  return (
    <section id="blog" className="py-16 bg-gray-900">
      <div className="container px-4 mx-auto">
        <h2 className="text-center font-semibold text-2xl text-orange-300 mb-2">
          Latest Blogs & Updates
        </h2>
        <p className="text-gray-400 text-center mb-12">
          Stay updated with travel tips, rental guides, and the latest insights
          from the automobile world.
        </p>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="p-6 rounded bg-gradient-to-tl from-gray-400 to-gray-700">
            <img
              src={toyota}
              alt=""
              className="object-cover aspect-[6/4]  w-full rounded"
            />
            <div className="space-y-4">
              <p className="text-gray-300 mt-2 text-sm">
                Jan 12, 2025 • Travel Tips
              </p>
              <h3 className="text-xl font-semibold">
                How to Choose the Perfect Rental Car for Your Trip
              </h3>
              <p className="text-gray-300 mt-2 text-md">
                {" "}
                Planning a trip? Here’s how to pick the right vehicle for your
                travel needs...
              </p>
              <button className="group text-md text-black cursor-pointer">
                read more{" "}
                <FaArrowRight className="inline ml-1 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>
          </div>

          <div className="p-6 rounded bg-gradient-to-tl from-gray-400 to-gray-700">
            <img
              src={toyota}
              alt=""
              className="object-cover aspect-[6/4]  w-full rounded"
            />
            <div className="space-y-4">
              <p className="text-gray-300 mt-2 text-sm">
                Jan 12, 2025 • Travel Tips
              </p>
              <h3 className="text-xl font-semibold">
                How to Choose the Perfect Rental Car for Your Trip
              </h3>
              <p className="text-gray-300 mt-2 text-md">
                {" "}
                Planning a trip? Here’s how to pick the right vehicle for your
                travel needs...
              </p>
              <button className="group text-md text-black cursor-pointer">
                read more{" "}
                <FaArrowRight className="inline ml-1 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>
          </div>

          <div className="p-6 rounded bg-gradient-to-tl from-gray-400 to-gray-700">
            <img
              src={toyota}
              alt=""
              className="object-cover aspect-[6/4]  w-full rounded"
            />
            <div className="space-y-4">
              <p className="text-gray-300 mt-2 text-sm">
                Jan 12, 2025 • Travel Tips
              </p>
              <h3 className="text-xl font-semibold">
                How to Choose the Perfect Rental Car for Your Trip
              </h3>
              <p className="text-gray-300 mt-2 text-md">
                {" "}
                Planning a trip? Here’s how to pick the right vehicle for your
                travel needs...
              </p>
              <button className="group text-md text-black cursor-pointer">
                read more{" "}
                <FaArrowRight className="inline ml-1 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>
          </div>

          <div className="p-6 rounded bg-gradient-to-tl from-gray-400 to-gray-700">
            <img
              src={toyota}
              alt=""
              className="object-cover aspect-[6/4] w-full rounded "
            />
            <div className="space-y-4">
              <p className="text-gray-300 mt-2 text-sm">
                Jan 12, 2025 • Travel Tips
              </p>
              <h3 className="text-xl font-semibold">
                How to Choose the Perfect Rental Car for Your Trip
              </h3>
              <p className="text-gray-300 mt-2 text-md">
                {" "}
                Planning a trip? Here’s how to pick the right vehicle for your
                travel needs...
              </p>
              <button className="group text-md text-black cursor-pointer">
                read more{" "}
                <FaArrowRight className="inline ml-1 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;
