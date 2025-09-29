import React from 'react';
import { motion } from 'framer-motion';
import photo from "../assets/saquib.jpg"

const testimonials = [
  { name: 'Armaan', feedback: 'Delicious meals that taste like home!', rating: 5, image: `${photo}`},
  { name: 'Abhinav', feedback: 'Every bite was fresh and flavorful!', rating: 5, image: 'https://randomuser.me/api/portraits/men/41.jpg' },
  { name: 'Ram', feedback: 'Loved the variety and quick delivery!', rating: 4, image: 'https://randomuser.me/api/portraits/men/14.jpg' },
  { name: 'Sameer', feedback: 'Truly satisfying food. Highly recommended!', rating: 3, image: 'https://randomuser.me/api/portraits/men/23.jpg' },
];

const Testimonial = () => {
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          fill={i < rating ? 'yellow' : 'gray'}
          viewBox="0 0 24 24"
          width="20"
          height="20"
          className="mr-1"
        >
          <path d="M12 .587l3.668 7.431 8.19 1.194-5.91 5.451 1.398 8.131-7.446-3.913-7.446 3.913 1.398-8.131-5.91-5.451 8.19-1.194z" />
        </svg>
      );
    }
    return stars;
  };

  return (
    <div className="bg-gradient-to-r from-orange-100 to-yellow-100 py-16 px-6 md:px-20 mt-14">
      <motion.h2
        initial={{ y: -50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-3xl md:text-4xl font-bold text-center text-red-500 mb-12"
      >
        What Our Customers Say
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="bg-white p-6 rounded-lg shadow-lg hover:shadow-2xl transition duration-300 transform hover:scale-105 border-1 border-dashed border-red-500"
          >
            <div className="flex justify-center mb-4">
              <img
                src={testimonial.image}
                alt={`${testimonial.name}'s Avatar`}
                className="w-16 h-16 rounded-full object-cover mr-4"
              />
              <div>
                <h3 className="text-red-500 font-bold text-center">{testimonial.name}</h3>
                <div className="flex justify-center mt-1">
                  {renderStars(testimonial.rating)}
                </div>
              </div>
            </div>
            <p className="text-gray-700 text-center mb-4 italic">
              "{testimonial.feedback}"
            </p>
            <div className="text-center text-sm text-gray-500">"A happy customer!"</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Testimonial;
