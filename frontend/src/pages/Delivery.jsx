import React from "react";
import deliveryBoy from "../assets/bike.png"; 
import { FaMotorcycle } from "react-icons/fa";

const Delivery = () => {
  return (
    <div className="bg-gradient-to-br from-pink-50 via-pink-50 to-orange-50 min-h-screen flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-10 font-[Poppins]">
    

      <div className="md:w-1/2 space-y-6">
        <h2 className="text-red-500 text-2xl font-semibold italic">Delivery</h2>
        
        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight">
          <span className="font-extrabold">
            A Moments Of <br />
            Delivered <span className="text-red-500">On Right Time & Place</span>
          </span>
        </h1>

        <p className="text-gray-600 max-w-md">
          Swad Seva is a restaurant, bar and coffee roastery located on a busy
          corner site in Farringdon's Exmouth Market. With glazed frontage on two
          sides of the building, overlooking the market and a bustling London inteon.
        </p>

        <div className="flex items-center gap-4">
          <FaMotorcycle className="text-4xl text-red-500" />
          <div>
            <p className="text-gray-700 text-sm">Delivery Order Num.</p>
            <p className="text-red-500 font-bold text-xl">123-59794069</p>
          </div>
        </div>

        <button className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-lg shadow-md transition">
          Order Now
        </button>
      </div>


      <div className="md:w-1/2 mt-10 md:mt-0">
        <img
          src={deliveryBoy}
          alt="Delivery Rider"
          className="w-full max-w-md mx-auto"
        />
      </div>
    </div>
  );
};

export default Delivery;
