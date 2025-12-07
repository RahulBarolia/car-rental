import React from "react";
import contactImage from "../assets/20943953.jpg";
const Contact = () => {
  return (
    <section id="contact" className="py-16 bg-white">
      <div className="container px-4 mx-auto">
        <h2 className="text-center font-semibold text-2xl text-orange-300 mb-2">
          Get in Touch
        </h2>
        <p className="text-gray-400 text-center mb-12">
          We’d love to hear from you! Send us a message or reach out via our
          contact details.
        </p>

        <div className="flex flex-col gap-4 p-4 md:flex-row justify-between items-center shadow-sm">
          <div className="flex-1">
            <img src={contactImage} alt="" className="object-cover" />
          </div>
          <div className="flex-1 w-full">
            <div className="py-2">
              <div className="flex flex-col space-y-6">
                <input
                  type="text"
                  className="px-4 py-3 rounded bg-gray-100 w-full"
                  placeholder="Enter your fullName"
                />
                <input
                  type="text"
                  className="px-4 py-3 bg-gray-100 w-full"
                  placeholder="Enter your email"
                />
                <textarea
                  type="text"
                  className="px-4 py-3 bg-gray-100 w-full"
                  placeholder="Type your message"
                />
                <button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-md font-semibold transition"
                >
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
