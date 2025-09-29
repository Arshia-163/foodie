import React from 'react';
import burgerImage from '../assets/burger.png'; 
import { ArrowRight } from 'lucide-react'; 

const Choose = () => {
  return (
    <section className="w-full min-h-screen bg-gradient-to-br from-orange-100 via-pink-50 to-pink-50 px-6 md:px-16 py-10 flex flex-col items-center">
      <h2 className="text-xl md:text-2xl text-red-500 font-semibold mb-2 italic">Why Choose US?</h2>
      <h1 className="text-3xl md:text-5xl font-extrabold text-center text-[#1d3557]">
        Best Quality <span className='text-red-500'> Item <br className="hidden md:block" /> Ingredients</span>
      </h1>

      <div className="relative mt-10 w-full max-w-7xl flex flex-col lg:flex-row items-center justify-center gap-10">
        
        <div className="flex flex-col gap-8 text-center lg:text-right w-full lg:w-1/3">
          <div className="relative">
            <h3 className="text-xl md:text-2xl font-bold text-[#1d3557]">Moist Sour Cream Bread</h3>
            <p className="text-gray-700">Shrimp, Squid, Pineapple</p>
            <p className="text-black font-semibold mt-1">Price: $5.00</p>
            <ArrowRight className="absolute -right-10 top-2 hidden lg:block text-red-600" />
          </div>
          <div className="relative">
            <h3 className="text-xl md:text-2xl font-bold text-[#1d3557]">Ground Beef</h3>
            <p className="text-gray-700">Mutton, Squid, Chicken</p>
            <p className="text-black font-semibold mt-1">Price: $5.00</p>
            <ArrowRight className="absolute -right-10 top-2 hidden lg:block text-red-600" />
          </div>
        </div>

        
        <div className="relative w-[250px] sm:w-[300px] md:w-[400px] lg:w-[500px] aspect-square mx-auto">
          <img
            src={burgerImage}
            alt="Burger Ingredients"
            className="object-contain w-full h-full"
          />
          
          <div className="absolute top-[18%] left-[24%] w-6 h-6 bg-red-600 text-white flex items-center justify-center rounded-full text-sm font-bold">
            +
          </div>
          <div className="absolute top-[18%] right-[24%] w-6 h-6 bg-red-600 text-white flex items-center justify-center rounded-full text-sm font-bold">
            +
          </div>
          <div className="absolute bottom-[24%] left-[20%] w-6 h-6 bg-red-600 text-white flex items-center justify-center rounded-full text-sm font-bold">
            +
          </div>
          <div className="absolute bottom-[20%] right-[25%] w-6 h-6 bg-red-600 text-white flex items-center justify-center rounded-full text-sm font-bold">
            +
          </div>
        </div>

    
        <div className="flex flex-col gap-8 text-center lg:text-left w-full lg:w-1/3">
          <div className="relative">
            <ArrowRight className="absolute -left-10 top-2 hidden lg:block rotate-180 text-red-600" />
            <h3 className="text-xl md:text-2xl font-bold text-[#1d3557]">Green Vegetable</h3>
            <p className="text-gray-700">Tomato, Cucumber, Onion, Egg</p>
            <p className="text-black font-semibold mt-1">Price: $5.00</p>
          </div>
          <div className="relative">
            <ArrowRight className="absolute -left-10 top-2 hidden lg:block rotate-180 text-red-600" />
            <h3 className="text-xl md:text-2xl font-bold text-[#1d3557]">Artisen Bunas</h3>
            <p className="text-gray-700">Mutton, Squid, Chicken</p>
            <p className="text-black font-semibold mt-1">Price: $5.00</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Choose;
