import React from "react";
import swiftImage from "../assets/swift.webp";
import cretaImage from "../assets/creta.webp";
import tharImage from "../assets/thar.webp";
import toyotaImage from "../assets/toyota.webp";
import { AiOutlineCar } from "react-icons/ai";
import { FaUserFriends } from "react-icons/fa";
import { GiGearStick } from "react-icons/gi";
import { BsSuitcase } from "react-icons/bs";
import { FaRupeeSign } from "react-icons/fa";

const Fleet = () => {
  return (
    <section id="fleet" className="py-16 bg-white">
      <div className="container px-4 mx-auto">
        <h2 className="text-center font-semibold text-2xl text-orange-300 mb-2">
          our fleet
        </h2>
        <p className="text-gray-400 text-center mb-12">
          Choose from a wide range of well-maintained vehicles to match your
          travel needs.
        </p>

        <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          <div className="p-6 bg-gray-100 rounded">
            <img
              src={swiftImage}
              alt=""
              className="object-cover rounded aspect-[6/4]"
            />
            <h1 className="text-2xl text-black font-semibold mt-4">swift</h1>

            <div className="flex flex-col mt-4 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex space-x-2 items-center">
                  <span>
                    <AiOutlineCar className="text-md text-orange-400 font-semibold" />
                  </span>
                  <span className="text-md text-black font-semibold">
                    doors
                  </span>
                </div>
                <div>
                  <span className="text-md text-gray-500 font-semibold">5</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex space-x-2 items-center">
                  <span>
                    <FaUserFriends className="text-md text-orange-400 font-semibold" />
                  </span>
                  <span className="text-md text-black font-semibold">
                    Passengers
                  </span>
                </div>
                <div>
                  <span className="text-md text-gray-500 font-semibold">5</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex space-x-2 items-center">
                  <span>
                    <GiGearStick className="text-md text-orange-400 font-semibold" />
                  </span>
                  <span className="text-md text-black font-semibold">
                    transmission
                  </span>
                </div>
                <div>
                  <span className="text-md text-gray-500 font-semibold">
                    manual
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex space-x-2 items-center">
                  <span>
                    <BsSuitcase className="text-md text-orange-400 font-semibold" />
                  </span>
                  <span className="text-md text-black font-semibold">
                    luggage
                  </span>
                </div>
                <div>
                  <span className="text-md text-gray-500 font-semibold">
                    2 bags
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between mt-4">
                <div className="flex space-x-2 items-center">
                  <span>
                    <FaRupeeSign className="text-md text-orange-400 font-semibold" />
                  </span>
                  <span className="text-md text-black font-semibold">
                    2000.00{" "}
                    <span className="text-md text-gray-400 font-semibold">
                      /day
                    </span>
                  </span>
                </div>
                <div>
                  <span className="text-md text-black font-semibold px-4 py-2 bg-amber-400 rounded-full">
                    book
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 bg-gray-100 rounded">
            <img
              src={cretaImage}
              alt=""
              className="object-cover rounded aspect-[6/4]"
            />
            <h1 className="text-2xl text-black font-semibold mt-4">creta</h1>

            <div className="flex flex-col mt-4 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex space-x-2 items-center">
                  <span>
                    <AiOutlineCar className="text-md text-orange-400 font-semibold" />
                  </span>
                  <span className="text-md text-black font-semibold">
                    doors
                  </span>
                </div>
                <div>
                  <span className="text-md text-gray-500 font-semibold">5</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex space-x-2 items-center">
                  <span>
                    <FaUserFriends className="text-md text-orange-400 font-semibold" />
                  </span>
                  <span className="text-md text-black font-semibold">
                    Passengers
                  </span>
                </div>
                <div>
                  <span className="text-md text-gray-500 font-semibold">5</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex space-x-2 items-center">
                  <span>
                    <GiGearStick className="text-md text-orange-400 font-semibold" />
                  </span>
                  <span className="text-md text-black font-semibold">
                    transmission
                  </span>
                </div>
                <div>
                  <span className="text-md text-gray-500 font-semibold">
                    manual
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex space-x-2 items-center">
                  <span>
                    <BsSuitcase className="text-md text-orange-400 font-semibold" />
                  </span>
                  <span className="text-md text-black font-semibold">
                    luggage
                  </span>
                </div>
                <div>
                  <span className="text-md text-gray-500 font-semibold">
                    3 bags
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between mt-4">
                <div className="flex space-x-2 items-center">
                  <span>
                    <FaRupeeSign className="text-md text-orange-400 font-semibold" />
                  </span>
                  <span className="text-md text-black font-semibold">
                    3500.00{" "}
                    <span className="text-md text-gray-400 font-semibold">
                      /day
                    </span>
                  </span>
                </div>
                <div>
                  <span className="text-md text-black font-semibold px-4 py-2 bg-amber-400 rounded-full">
                    book
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 bg-gray-100 rounded">
            <img
              src={tharImage}
              alt=""
              className="object-cover rounded aspect-[6/4]"
            />
            <h1 className="text-2xl text-black font-semibold mt-4">thar 4x4</h1>

            <div className="flex flex-col mt-4 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex space-x-2 items-center">
                  <span>
                    <AiOutlineCar className="text-md text-orange-400 font-semibold" />
                  </span>
                  <span className="text-md text-black font-semibold">
                    doors
                  </span>
                </div>
                <div>
                  <span className="text-md text-gray-500 font-semibold">5</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex space-x-2 items-center">
                  <span>
                    <FaUserFriends className="text-md text-orange-400 font-semibold" />
                  </span>
                  <span className="text-md text-black font-semibold">
                    Passengers
                  </span>
                </div>
                <div>
                  <span className="text-md text-gray-500 font-semibold">5</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex space-x-2 items-center">
                  <span>
                    <GiGearStick className="text-md text-orange-400 font-semibold" />
                  </span>
                  <span className="text-md text-black font-semibold">
                    transmission
                  </span>
                </div>
                <div>
                  <span className="text-md text-gray-500 font-semibold">
                    Auto 4x4
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex space-x-2 items-center">
                  <span>
                    <BsSuitcase className="text-md text-orange-400 font-semibold" />
                  </span>
                  <span className="text-md text-black font-semibold">
                    luggage
                  </span>
                </div>
                <div>
                  <span className="text-md text-gray-500 font-semibold">
                    2 bags
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between mt-4">
                <div className="flex space-x-2 items-center">
                  <span>
                    <FaRupeeSign className="text-md text-orange-400 font-semibold" />
                  </span>
                  <span className="text-md text-black font-semibold">
                    4500.00{" "}
                    <span className="text-md text-gray-400 font-semibold">
                      /day
                    </span>
                  </span>
                </div>
                <div>
                  <span className="text-md text-black font-semibold px-4 py-2 bg-amber-400 rounded-full">
                    book
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 bg-gray-100 rounded">
            <img
              src={toyotaImage}
              alt=""
              className="object-cover rounded aspect-[6/4]"
            />
            <h1 className="text-2xl text-black font-semibold mt-4">
              toyota fortuner
            </h1>

            <div className="flex flex-col mt-4 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex space-x-2 items-center">
                  <span>
                    <AiOutlineCar className="text-md text-orange-400 font-semibold" />
                  </span>
                  <span className="text-md text-black font-semibold">
                    doors
                  </span>
                </div>
                <div>
                  <span className="text-md text-gray-500 font-semibold">5</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex space-x-2 items-center">
                  <span>
                    <FaUserFriends className="text-md text-orange-400 font-semibold" />
                  </span>
                  <span className="text-md text-black font-semibold">
                    Passengers
                  </span>
                </div>
                <div>
                  <span className="text-md text-gray-500 font-semibold">5</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex space-x-2 items-center">
                  <span>
                    <GiGearStick className="text-md text-orange-400 font-semibold" />
                  </span>
                  <span className="text-md text-black font-semibold">
                    transmission
                  </span>
                </div>
                <div>
                  <span className="text-md text-gray-500 font-semibold">
                    manual
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex space-x-2 items-center">
                  <span>
                    <BsSuitcase className="text-md text-orange-400 font-semibold" />
                  </span>
                  <span className="text-md text-black font-semibold">
                    luggage
                  </span>
                </div>
                <div>
                  <span className="text-md text-gray-500 font-semibold">
                    2 bags
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between mt-4">
                <div className="flex space-x-2 items-center">
                  <span>
                    <FaRupeeSign className="text-md text-orange-400 font-semibold" />
                  </span>
                  <span className="text-md text-black font-semibold">
                    2000.00{" "}
                    <span className="text-md text-gray-400 font-semibold">
                      /day
                    </span>
                  </span>
                </div>
                <div>
                  <span className="text-md text-black font-semibold px-4 py-2 bg-amber-400 rounded-full">
                    book
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Fleet;
