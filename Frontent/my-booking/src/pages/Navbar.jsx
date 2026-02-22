import { useState } from "react";
import { Link } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo / Title */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold text-indigo-600">
              ExpertBooking
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6">
            <Link
              to="/"
              className="text-gray-700 hover:text-indigo-600 font-medium transition"
            >
              Experts
            </Link>
            <Link
            
            
          
              to="/booking"
              className="text-gray-700 hover:text-indigo-600 font-medium transition"
            >
              All Bookings
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-indigo-600 focus:outline-none"
            >
              {isOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="block px-4 py-3 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition"
          >
            Experts
          </Link>
          <Link
            to="/my-bookings"
            onClick={() => setIsOpen(false)}
            className="block px-4 py-3 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition"
          >
            My Bookings
          </Link>
          <Link
            to="/booking"
            onClick={() => setIsOpen(false)}
            className="block px-4 py-3 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition"
          >
            Admin Panel
          </Link>
        </div>
      )}
    </header>
  );
}