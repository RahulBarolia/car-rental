import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <h1 className="text-2xl font-bold text-orange-500 mb-4">CarRental</h1>
          <p className="text-gray-400">
            Rent your dream car with ease. Luxury, SUV, and Economy cars
            available for your journey.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a href="#home" className="hover:text-orange-500">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-orange-500">
                About Us
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-orange-500">
                Our Services
              </a>
            </li>
            <li>
              <a href="#fleet" className="hover:text-orange-500">
                Our Fleet
              </a>
            </li>
            <li>
              <a href="#blog" className="hover:text-orange-500">
                Blogs
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-orange-500">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact Us</h3>

          <div className="flex items-center mb-2 gap-2">
            <FaPhoneAlt className="text-orange-500" />
            <p>+91 90909 90909</p>
          </div>

          <div className="flex items-center mb-2 gap-2">
            <FaEnvelope className="text-orange-500" />
            <p>support@carrental.com</p>
          </div>

          <div className="flex items-center gap-2">
            <FaMapMarkerAlt className="text-orange-500" />
            <p>123 Main Street, India</p>
          </div>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
          <div className="flex gap-4">
            <a href="#" className="hover:text-orange-500">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-orange-500">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-orange-500">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-orange-500">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} CarRental. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
