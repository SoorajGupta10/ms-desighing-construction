import React, { useEffect, useState } from "react";
import { assets } from "../assets/assets";

const Navbar = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  useEffect(() => {
    document.body.style.overflow = showMobileMenu ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [showMobileMenu]);

  return (
    <>
      {/* Navbar */}
      <div className="fixed top-0 left-0 w-full z-50 bg-white shadow-md">
        <div className="container mx-auto flex justify-between items-center py-3 px-6 md:px-20 lg:px-32">
          
          {/* Logo */}
          <img
            src={assets.logo}
            alt="MH Designing & Construction"
            className="w-24 md:w-32 lg:w-40 object-contain"
          />

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-7 text-black font-medium">
            <a href="#Header" className="hover:text-gray-500">Home</a>
            <a href="#About" className="hover:text-gray-500">About</a>
            <a href="#Projects" className="hover:text-gray-500">Project</a>
            <a href="#Testimonials" className="hover:text-gray-500">Testimonials</a>
          </ul>

          {/* Mobile Menu Icon */}
         <img
  src={assets.menu_icon}
  className="md:hidden w-7 cursor-pointer filter invert"
  alt="menu"
  onClick={() => setShowMobileMenu(true)}
/>

        </div>
      </div>

      {/* Overlay */}
      {showMobileMenu && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setShowMobileMenu(false)}
        ></div>
      )}

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white z-50 transform transition-transform duration-300 ${
          showMobileMenu ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close Button */}
        <div className="flex justify-end p-5">
          <img
            src={assets.cross_icon}
            className="w-6 cursor-pointer"
            alt="close"
            onClick={() => setShowMobileMenu(false)}
          />
        </div>

        {/* Mobile Links */}
        <ul className="flex flex-col items-center gap-5 mt-10 text-lg font-medium">
          <a href="#Header" onClick={() => setShowMobileMenu(false)}>Home</a>
          <a href="#About" onClick={() => setShowMobileMenu(false)}>About</a>
          <a href="#Projects" onClick={() => setShowMobileMenu(false)}>Project</a>
          <a href="#Testimonials" onClick={() => setShowMobileMenu(false)}>Testimonials</a>
        </ul>
      </div>
    </>
  );
};

export default Navbar;
