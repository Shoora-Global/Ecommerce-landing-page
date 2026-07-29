import React from "react";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaLinkedin
} from "react-icons/fa";


const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">


      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">


          {/* Brand */}
          <div>

            <h2 className="text-2xl font-bold text-white">
              EcomWeb
            </h2>

            <p className="mt-4 text-gray-400 leading-relaxed">
              Your trusted online shopping destination for premium
              products at affordable prices.
            </p>

          </div>



          {/* Company */}
          <div>

            <h3 className="text-lg font-semibold text-white mb-4">
              Company
            </h3>


            <ul className="space-y-3">

              <li>
                <a href="#about" className="hover:text-white transition">
                  About
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white transition">
                  Careers
                </a>
              </li>

              <li>
                <a href="#contact" className="hover:text-white transition">
                  Contact
                </a>
              </li>

            </ul>

          </div>




          {/* Customer Support */}
          <div>

            <h3 className="text-lg font-semibold text-white mb-4">
              Customer Support
            </h3>


            <ul className="space-y-3">

              <li>
                <a href="#" className="hover:text-white transition">
                  Help Center
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white transition">
                  FAQ
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white transition">
                  Privacy Policy
                </a>
              </li>

            </ul>

          </div>




          {/* Social Media */}
          <div>

            <h3 className="text-lg font-semibold text-white mb-4">
              Follow Us
            </h3>


            <div className="flex gap-4">


              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-blue-600 transition"
              >
                <FaFacebook size={20}/>
              </a>


              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-pink-600 transition"
              >
                <FaInstagram size={20}/>
              </a>


              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-sky-500 transition"
              >
                <FaTwitter size={20}/>
              </a>


              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-blue-700 transition"
              >
                <FaLinkedin size={20}/>
              </a>


            </div>


          </div>


        </div>


      </div>




      {/* Copyright */}
      <div className="border-t border-gray-800">

        <div className="max-w-7xl mx-auto px-6 py-5 text-center text-sm text-gray-400">

          © {new Date().getFullYear()} EcomWeb. All rights reserved.

        </div>

      </div>


    </footer>
  );
};


export default Footer;