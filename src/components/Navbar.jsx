import React from "react";
import logo from "../assets/getserve.png";
import Searchbar from "./Searchbar";

const Navbar = () => {
  return (
    <div className="flex gap-15">
      <div>
        <img src={logo} alt="logo" className="w-20 mt-3" />
      </div>
      <div>
        <Searchbar />
      </div>
      <div className="flex items-center gap-4 mt-5">
        <button className="px-6 py-2 rounded-full font-medium text-gray-700 hover:bg-gray-100 transition-all duration-300">
          Services
        </button>

        <button className="px-6 py-2 rounded-full font-medium text-gray-700 hover:bg-gray-100 transition-all duration-300">
          About
        </button>

        <button className="px-6 py-2 rounded-full font-medium text-gray-700 hover:bg-gray-100 transition-all duration-300">
          Login
        </button>

        <button className="px-6 py-2 rounded-full bg-black text-white font-medium hover:scale-105 hover:shadow-xl transition-all duration-300">
          Sign Up
        </button>
      </div>
    </div>
  );
};

export default Navbar;
