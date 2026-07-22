"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-600">
          Accredian
        </h1>


        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-gray-700 font-medium">
          <li>Programs</li>
          <li>Features</li>
          <li>Testimonials</li>
          <li>FAQ</li>
        </ul>


        {/* Button */}
        <button className="hidden md:block bg-blue-600 text-white px-5 py-2 rounded-lg">
          Refer Now
        </button>


        {/* Mobile Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

      </div>


      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden px-6 pb-4 space-y-3 text-gray-700">
          <p>Programs</p>
          <p>Features</p>
          <p>Testimonials</p>
          <p>FAQ</p>
          <button className="bg-blue-600 text-white px-5 py-2 rounded-lg">
            Refer Now
          </button>
        </div>
      )}

    </nav>
  );
}