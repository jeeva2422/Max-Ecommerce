import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import Collection from "../pages/Collection";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full bg-white py-12 bg-amber-100">
      <div className="max-w-6xl mx-auto flex flex-col-reverse sm:flex-row items-center gap-10 px-4">
        <div className="flex-1 text-center sm:text-left">
          <p className="text-sm tracking-wide text-gray-600 mb-2">
            OUR BESTSELLERS
          </p>

          <h1 className="prata-regular text-4xl sm:text-5xl lg:text-6xl text-gray-900 leading-tight mb-4">
            Latest Arrivals
          </h1>

          <button
            className="mt-4 px-6 py-3 bg-black text-white text-sm font-semibold tracking-wide hover:bg-gray-800 transition"
            onClick={() => navigate("/collection")}
          >
            SHOP NOW
          </button>
        </div>

        <div className="flex-1 flex justify-center">
          <img
            src={assets.hero_img}
            alt="Hero"
            className="w-full max-w-md rounded-lg shadow-md"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
