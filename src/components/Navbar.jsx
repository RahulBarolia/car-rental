import React, { useState } from "react";
import { FaCar, FaUser, FaShoppingCart } from "react-icons/fa";
import { HiOutlineMenu } from "react-icons/hi";
const Navbar = () => {
  const [menuToggle, setMenuToggle] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 bg-black/50 backdrop-blur-md shadow-md z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-3xl font-semibold flex space-x-2 items-center bg-gradient-to-r from-amber-300 to-amber-500 text-transparent bg-clip-text">
            <FaCar className="text-amber-300" />
            <h1>CarRent</h1>
          </div>

          {/* menu */}
          <ul className="hidden md:flex space-x-6">
            <li>
              <a
                className="text-md text-white hover:text-orange-400 transition-colors"
                href="#home"
              >
                Home
              </a>
            </li>
            <li>
              <a
                className="text-md text-white hover:text-orange-400 transition-colors"
                href="#about"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                className="text-md text-white hover:text-orange-400 transition-colors"
                href="#service"
              >
                Our services
              </a>
            </li>
            <li>
              <a
                className="text-md text-white hover:text-orange-400 transition-colors"
                href="#fleet"
              >
                our fleet
              </a>
            </li>
            <li>
              <a
                className="text-md text-white hover:text-orange-400 transition-colors"
                href="#blog"
              >
                blogs
              </a>
            </li>
            <li>
              <a
                className="text-md text-white hover:text-orange-400 transition-colors"
                href="#contact"
              >
                contact
              </a>
            </li>
          </ul>

          {/* icons */}
          <div className="flex space-x-4">
            <FaUser className="text-md text-white hover:text-orange-400 transition-colors cursor-pointer" />
            <FaShoppingCart className="text-md text-white hover:text-orange-400 transition-colors cursor-pointer" />
            <HiOutlineMenu
              className="text-xl text-white hover:text-orange-400 transition-colors cursor-pointer md:hidden"
              onClick={() => setMenuToggle(!menuToggle)}
            />
          </div>
        </div>

        {menuToggle && (
          <ul className="md:hidden bg-black/50 backdrop-blur-xl text-white flex flex-col items-center space-y-6 py-6">
            <li>
              <a
                className="hover:text-orange-400 transition-colors"
                href="#home"
                onClick={() => setMenuToggle(false)}
              >
                Home
              </a>
            </li>
            <li>
              <a
                className="hover:text-orange-400 transition-colors"
                href="#about"
                onClick={() => setMenuToggle(false)}
              >
                About Us
              </a>
            </li>
            <li>
              <a
                className="hover:text-orange-400 transition-colors"
                href="#service"
                onClick={() => setMenuToggle(false)}
              >
                Our Services
              </a>
            </li>
            <li>
              <a
                className="hover:text-orange-400 transition-colors"
                href="#fleet"
                onClick={() => setMenuToggle(false)}
              >
                Our Fleet
              </a>
            </li>
            <li>
              <a
                className="hover:text-orange-400 transition-colors"
                href="#blog"
                onClick={() => setMenuToggle(false)}
              >
                Blogs
              </a>
            </li>
            <li>
              <a
                className="hover:text-orange-400 transition-colors"
                href="#contact"
                onClick={() => setMenuToggle(false)}
              >
                Contact
              </a>
            </li>
          </ul>
        )}
      </nav>
    </>
  );
};

export default Navbar;
