import React from "react";
import aboutImage from "../assets/about_2.jpg";
const About = () => {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="container px-4 mx-auto flex flex-col gap-4 md:flex-row items-center">
        <div className=" flex flex-col gap-4   lg:w-1/2">
          <h1 className="font-semibold text-2xl text-orange-300">
            about cart rent
          </h1>
          <p className="text-md text-gray-400">
            CarRent is your trusted partner for affordable and reliable car
            rental services. We aim to make every journey smooth, comfortable,
            and stress-free.
          </p>
          <p className="text-md text-gray-400">
            With a wide range of vehicles and flexible rental plans, we cater to
            business trips, vacations, and daily travel needs.
          </p>
          <ul className="space-y-4">
            <li className="text-md text-gray-500">
              <span className="text-orange-300 mr-2">✔</span> Wide range of
              vehicles
            </li>
            <li className="text-md text-gray-500">
              <span className="text-orange-300 mr-2">✔</span> Affordable pricing
            </li>
            <li className="text-md text-gray-500">
              <span className="text-orange-300 mr-2">✔</span> 24/7 customer
              support
            </li>
            <li className="text-md text-gray-500">
              <span className="text-orange-300 mr-2">✔</span> Trusted &
              professional service
            </li>
          </ul>
        </div>
        <div className="lg:w-1/2">
          <img src={aboutImage} alt="" className="rounded" />
        </div>
      </div>
    </section>
  );
};

export default About;
