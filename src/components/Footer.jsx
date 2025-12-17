import React from "react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      id="Footer"
      className="bg-gray-900 text-gray-400 pt-16 px-6 md:px-20 lg:px-32"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">

        <div>
          <h2 className="text-white text-2xl font-bold tracking-wide">
            MH Designing & Construction
          </h2>
          <p className="mt-4 text-sm leading-relaxed">
            We specialize in modern architectural design and quality construction,
            delivering elegant and durable solutions for your dream projects.
          </p>

          <div className="flex gap-4 mt-6">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-blue-600 text-gray-400 hover:text-white transition"
            >
              <FaFacebookF />
            </a>

            <a
              href="https://www.instagram.com/mh.desighningandconstruction?igsh=bHh3Yjh5MGFud2Z3"
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-pink-600 text-gray-400 hover:text-white transition"
            >
              <FaInstagram />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-white text-lg font-semibold mb-4">
            Quick Links
          </h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a href="#Header" className="hover:text-white transition">
                Home
              </a>
            </li>
            <li>
              <a href="#About" className="hover:text-white transition">
                About Us
              </a>
            </li>
            <li>
              <a href="#Contact" className="hover:text-white transition">
                Contact Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-white text-lg font-semibold mb-4">
            Contact Info
          </h3>
          <ul className="space-y-3 text-sm">
            <li>📍 India</li>
            <li>📞 +91 92634 15862</li>
            <li>✉️ mhdesigningandconstruction@gmail.com</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-14 py-6 text-center text-sm">
        © 2026 <span className="text-white">MH Designing & Construction</span>. All
        Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
