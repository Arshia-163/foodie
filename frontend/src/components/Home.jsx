import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { UtensilsCrossed, Star } from 'lucide-react';
import Choose from '../pages/Choose.jsx';
import Delivery from '../pages/Delivery.jsx';

const Home = () => {
  const navigate = useNavigate();

  const handleExploreClick = () => {
    navigate('/menu');
  };

  return (
    <div>
    <div className="flex flex-col items-center justify-center px-4 sm:px-6 md:px-10 py-16 bg-gradient-to-br from-yellow-50 via-orange-100 to-pink-50 mt-14 min-h-112">

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="w-full backdrop-blur-lg bg-orange-100/60 rounded-2xl p-6 sm:p-10 md:p-20 flex flex-col-reverse md:flex-row items-center justify-between gap-10 border-2 border-dashed border-red-500 shadow-2xl"
      >

        <div className="w-full md:max-w-xl mt-6 md:mt-0 flex flex-col items-center md:items-start text-center md:text-left">

          <motion.h1
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-gray-800 mb-4 drop-shadow-md"
          >
            Crave. Click. Enjoy with{' '}
            <span className="text-red-500 drop-shadow-md inline-flex items-center gap-2">
              Eatzy</span>
          </motion.h1>

          <motion.p
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-gray-700 font-semibold text-base sm:text-lg md:text-xl mb-6"
          >
            Wholesome meals crafted with care, bringing the joy of home-style cooking to your plate.
          </motion.p>

          <motion.button
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleExploreClick}
            className="bg-red-500 hover:bg-red-600 w-full sm:w-64 text-white font-semibold px-6 py-3 rounded-md text-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-md"
          >
            <motion.span
              initial={{ rotate: -30 }}
              animate={{ rotate: 0 }}
              transition={{ duration: 0.4 }}
            >
              <UtensilsCrossed size={20} />
            </motion.span>
            Explore the Menu
          </motion.button>

          <p className="mt-6 text-sm text-gray-600 italic flex items-center gap-2">
            <Star size={16} className="text-yellow-500" />
            Trusted by 1,200+ happy customers across the city
          </p>
        </div>

      
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="w-full sm:w-80 md:w-[500px] h-auto flex justify-center"
        >
          <DotLottieReact
            src="https://lottie.host/1768d54a-0fcd-437c-9276-480042183e23/0MiF6QtMBR.lottie"
            loop
            autoplay
          />
        </motion.div>

      </motion.div>


     
    </div>
     <Choose/>

     <Delivery/>
    </div>
  );
};

export default Home;
