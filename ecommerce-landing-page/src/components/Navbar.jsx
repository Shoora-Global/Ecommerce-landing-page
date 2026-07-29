import React, { useState } from "react";
import { Search, ShoppingCart, User, Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-blue-600">
              EcomWeb
            </h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-700 hover:text-blue-600">
              Home
            </a>

            <a href="#products" className="text-gray-700 hover:text-blue-600">
              Products
            </a>

            <a href="#categories" className="text-gray-700 hover:text-blue-600">
              Categories
            </a>

            <a href="#about" className="text-gray-700 hover:text-blue-600">
              About
            </a>

            <a href="#contact" className="text-gray-700 hover:text-blue-600">
              Contact
            </a>
          </div>


          {/* Right Icons */}
          <div className="hidden md:flex items-center space-x-5">

            <button className="text-gray-700 hover:text-blue-600">
              <Search size={22} />
            </button>

            <button className="text-gray-700 hover:text-blue-600">
              <ShoppingCart size={22} />
            </button>

            <button className="text-gray-700 hover:text-blue-600">
              <User size={22} />
            </button>

          </div>


          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>

        </div>
      </div>


      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white shadow-lg px-5 py-4">

          <div className="flex flex-col space-y-4">

            <a href="#home" className="text-gray-700 hover:text-blue-600">
              Home
            </a>

            <a href="#products" className="text-gray-700 hover:text-blue-600">
              Products
            </a>

            <a href="#categories" className="text-gray-700 hover:text-blue-600">
              Categories
            </a>

            <a href="#about" className="text-gray-700 hover:text-blue-600">
              About
            </a>

            <a href="#contact" className="text-gray-700 hover:text-blue-600">
              Contact
            </a>

          </div>


          {/* Mobile Icons */}
          <div className="flex space-x-6 mt-5">

            <Search 
              size={22} 
              className="text-gray-700 hover:text-blue-600"
            />

            <ShoppingCart 
              size={22} 
              className="text-gray-700 hover:text-blue-600"
            />

            <User 
              size={22} 
              className="text-gray-700 hover:text-blue-600"
            />

          </div>

        </div>
      )}

    </nav>
  );
};

export default Navbar;