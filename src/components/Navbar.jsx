import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gray-900 bg-opacity-80 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-5">
        {/* Logo / Brand */}
        {/* "AIME" removed, leaving space empty or optional */}
        <h1 className="text-2xl font-bold cursor-pointer"></h1>

        {/* Desktop Navbar */}
        <div className="hidden md:flex space-x-8">
          <a href="#hero" className="hover:text-gray-300 transition">Home</a>
          <a href="#about" className="hover:text-gray-300 transition">About</a>
          <a href="#skills" className="hover:text-gray-300 transition">Skills</a>
          <a href="#projects" className="hover:text-gray-300 transition">Projects</a>
          <a href="#contact" className="hover:text-gray-300 transition">Contact</a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="focus:outline-none text-white"
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-900 bg-opacity-95 text-white w-full flex flex-col items-center space-y-4 py-4">
          <a href="#hero" className="hover:text-gray-300 transition" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#about" className="hover:text-gray-300 transition" onClick={() => setIsOpen(false)}>About</a>
          <a href="#skills" className="hover:text-gray-300 transition" onClick={() => setIsOpen(false)}>Skills</a>
          <a href="#projects" className="hover:text-gray-300 transition" onClick={() => setIsOpen(false)}>Projects</a>
          <a href="#contact" className="hover:text-gray-300 transition" onClick={() => setIsOpen(false)}>Contact</a>
        </div>
      )}
    </nav>
  );
}
