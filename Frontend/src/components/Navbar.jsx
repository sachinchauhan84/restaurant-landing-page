import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-6 md:px-8 py-4 shadow-md bg-white z-50">
      {/* Logo with hover effect */}
      <h1 className="text-2xl font-bold text-red-600 transition-transform duration-300 hover:scale-110 hover:text-red-700 cursor-pointer">
        FiveStar
      </h1>

      {/* Desktop Menu */}
      <div className="hidden md:flex space-x-6">
        <a
          href="#menu"
          className="transition duration-300 hover:text-red-500 hover:underline"
        >
          Menu
        </a>
        <a
          href="#about"
          className="transition duration-300 hover:text-red-500 hover:underline"
        >
          About
        </a>
        <a
          href="#contact"
          className="transition duration-300 hover:text-red-500 hover:underline"
        >
          Contact
        </a>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-2xl text-gray-700"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-md flex flex-col items-center space-y-4 py-6 md:hidden">
          <a
            href="#menu"
            className="transition duration-300 hover:text-red-500 hover:underline"
            onClick={() => setIsOpen(false)}
          >
            Menu
          </a>
          <a
            href="#about"
            className="transition duration-300 hover:text-red-500 hover:underline"
            onClick={() => setIsOpen(false)}
          >
            About
          </a>
          <a
            href="#contact"
            className="transition duration-300 hover:text-red-500 hover:underline"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}
