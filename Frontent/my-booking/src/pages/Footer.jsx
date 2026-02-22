import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-8">
      <div className="max-w-7xl mx-auto px-6 py-10 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-6 md:space-y-0">
          
          {/* Logo / Project Name */}
          <div className="text-2xl font-extrabold text-indigo-500 tracking-wide">
            ExpertBooking
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col md:flex-row md:space-x-6 space-y-2 md:space-y-0 text-gray-300 font-medium">
            <Link
              to="/"
              className="hover:text-indigo-400 transition-colors duration-300"
            >
              Experts
            </Link>
            <Link
              to="/booking"
              className="hover:text-indigo-400 transition-colors duration-300"
            >
         All Bookings
            </Link>
          </div>

          {/* Social Icons */}
          <div className="flex space-x-4">
            <a
              href="#"
              className="bg-gray-800 p-2 rounded-full hover:bg-indigo-500 hover:text-white transition-colors duration-300"
            >
              <FaFacebookF className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="bg-gray-800 p-2 rounded-full hover:bg-indigo-500 hover:text-white transition-colors duration-300"
            >
              <FaTwitter className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="bg-gray-800 p-2 rounded-full hover:bg-indigo-500 hover:text-white transition-colors duration-300"
            >
              <FaInstagram className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Divider */}
        <hr className="my-6 border-gray-700" />

        {/* Copyright */}
        <p className="text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} ExpertBooking. All rights reserved.
        </p>
      </div>
    </footer>
  );
}