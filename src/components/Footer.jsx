import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="bg-gray-200 text-gray-800 pt-20 pb-10 px-6 md:px-20">

      {/* Top Section */}
      <div className="flex flex-col md:flex-row justify-between items-start gap-10 mb-16">
        <div>
          <img src={assets.logo} className="w-36 mb-5" alt="logo" />
          <p className="max-w-sm text-gray-700 leading-relaxed">
            Redefining modern shopping with quality, trust, and innovation.
            Discover products that elevate your everyday lifestyle.
          </p>
        </div>

        {/* Newsletter */}
        <div className="w-full md:w-1/3">
          <p className="text-lg font-semibold mb-3">Subscribe to our newsletter</p>
          <div className="flex items-center bg-white rounded-lg overflow-hidden shadow">
            <input
              type="text"
              placeholder="Enter your email"
              className="flex-1 bg-transparent px-4 py-3 outline-none text-gray-800"
            />
            <button className="bg-black text-white px-5 py-3 font-semibold hover:bg-gray-800 transition">
              Join
            </button>
          </div>
        </div>
      </div>

      {/* Links Section */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10 mb-16">

        <div>
          <p className="text-lg font-semibold mb-4">Company</p>
          <ul className="space-y-2">
            <li className="hover:text-black cursor-pointer">About Us</li>
            <li className="hover:text-black cursor-pointer">Careers</li>
            <li className="hover:text-black cursor-pointer">Blog</li>
            <li className="hover:text-black cursor-pointer">Press</li>
          </ul>
        </div>

        <div>
          <p className="text-lg font-semibold mb-4">Support</p>
          <ul className="space-y-2">
            <li className="hover:text-black cursor-pointer">Help Center</li>
            <li className="hover:text-black cursor-pointer">Shipping Info</li>
            <li className="hover:text-black cursor-pointer">Returns</li>
            <li className="hover:text-black cursor-pointer">Track Order</li>
          </ul>
        </div>

        <div>
          <p className="text-lg font-semibold mb-4">Legal</p>
          <ul className="space-y-2">
            <li className="hover:text-black cursor-pointer">Privacy Policy</li>
            <li className="hover:text-black cursor-pointer">Terms of Service</li>
            <li className="hover:text-black cursor-pointer">Cookies</li>
            <li className="hover:text-black cursor-pointer">Licenses</li>
          </ul>
        </div>

        <div>
          <p className="text-lg font-semibold mb-4">Contact</p>
          <ul className="space-y-2">
            <li className="hover:text-black cursor-pointer">+20 123 456 789</li>
            <li className="hover:text-black cursor-pointer">support@max.com</li>
            <li className="hover:text-black cursor-pointer">Cairo, Egypt</li>
          </ul>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-400 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
        <p>© 2024 Max — All Rights Reserved</p>

        <div className="flex gap-5 mt-4 md:mt-0">
          <span className="hover:text-black cursor-pointer">Facebook</span>
          <span className="hover:text-black cursor-pointer">Instagram</span>
          <span className="hover:text-black cursor-pointer">Twitter</span>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
