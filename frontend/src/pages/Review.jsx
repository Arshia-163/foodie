import React, { useState } from 'react';
import bgImage from '../assets/image.png';
import axios from 'axios';

// --- SVG Icons ---
// Animated checkmark for success modal
const AnimatedCheckmark = () => (
  <svg
    className="w-24 h-24 mx-auto mb-4 text-amber-400"
    viewBox="0 0 100 100"
  >
    <circle
      cx="50"
      cy="50"
      r="45"
      fill="none"
      stroke="currentColor"
      strokeWidth="5"
      className="stroke-dash-slow"
    />
    <path
      d="M30 50 l20 20 l30 -30"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="stroke-dash-fast"
    />
    <style>{`
      @keyframes draw { to { stroke-dashoffset: 0; } }
      .stroke-dash-slow { stroke-dasharray: 283; stroke-dashoffset: 283; animation: draw 1s ease-out forwards 0.2s; }
      .stroke-dash-fast { stroke-dasharray: 100; stroke-dashoffset: 100; animation: draw 0.8s ease-out forwards 0.5s; }
    `}</style>
  </svg>
);

// Star icon for rating
const StarIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

// --- Child Components ---
// Star rating input component
const StarRating = ({ rating, setRating }) => (
  <div className="flex justify-center items-center space-x-1 my-4">
    {[...Array(5)].map((_, index) => {
      const starValue = index + 1;
      return (
        <button
          type="button"
          key={starValue}
          onClick={() => setRating(starValue)}
          className="focus:outline-none transform transition-transform duration-200 hover:scale-125"
        >
          <StarIcon
            className={`w-10 h-10 transition-colors ${
              starValue <= rating ? 'text-yellow-400' : 'text-gray-400'
            }`}
          />
        </button>
      );
    })}
  </div>
);

// --- Input Field Component ---
const InputField = ({ id, name, type, placeholder, value, onChange, error }) => (
  <div className="relative">
    <input
      type={type}
      id={id}
      name={name}
      value={value}
      onChange={onChange}
      className={`w-full px-4 py-3 bg-white/10 text-white border ${
        error ? 'border-red-400' : 'border-white/30'
      } rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 transition placeholder:text-gray-300`}
      placeholder={placeholder}
    />
    {error && <p className="text-red-300 text-xs mt-1 absolute">{error}</p>}
  </div>
);

// --- Main App Component ---
export default function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contact: '',
    review: '',
    rating: 0,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const setRating = (rating) => {
    setFormData((prev) => ({ ...prev, rating }));
    if (errors.rating) {
      setErrors((prev) => ({ ...prev, rating: null }));
    }
  };

  const validateForm = () => {
    let newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.contact.trim()) {
      newErrors.contact = 'Contact number is required';
    } else if (!/^\d{10}$/.test(formData.contact.replace(/\s/g, ''))) {
      newErrors.contact = 'Please enter a valid 10-digit number';
    }
    if (formData.rating === 0) newErrors.rating = 'Please select a rating';
    if (!formData.review.trim() || formData.review.length < 10) {
      newErrors.review = 'Review must be at least 10 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      try {
        await axios.post('http://localhost:8080/api/reviews', formData);
        setIsSubmitted(true);
      } catch (error) {
        alert('Error submitting review. Please try again.');
        console.error(error);
      }
    }
  };

  const closeModal = () => {
    setIsSubmitted(false);
    setFormData({ name: '', email: '', contact: '', review: '', rating: 0 });
    setErrors({});
  };

  return (
    <div
      className="relative min-h-screen min-w-full font-sans overflow-y-auto mt-24 bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Overlay */}
      <div className="fixed inset-0 bg-black bg-opacity-60 z-10 pointer-events-none" />
      {/* Content */}
      <div className="relative z-20 flex items-center justify-center min-h-screen p-4">
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>

        {/* Form Card */}
        <div className="relative z-10 bg-white/20 backdrop-blur-xl rounded-2xl shadow-2xl p-8 w-full max-w-lg transition-all duration-500 border border-white/20">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white tracking-tight">
              How Was Everything?
            </h1>
            <p className="text-amber-100 mt-2">
              Your feedback helps us serve you better.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-6">
          <InputField
            id="name"
            name="name"
            type="text"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            error={errors.name}
          />

          <InputField
            id="email"
            name="email"
            type="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
          />

          <InputField
            id="contact"
            name="contact"
            type="tel"
            placeholder="Your Contact Number"
            value={formData.contact}
            onChange={handleChange}
            error={errors.contact}
          />

          <div className="text-center">
            <StarRating rating={formData.rating} setRating={setRating} />
            {errors.rating && (
              <p className="text-red-300 text-sm -mt-2">{errors.rating}</p>
            )}
          </div>

          <div>
            <textarea
              id="review"
              name="review"
              value={formData.review}
              onChange={handleChange}
              rows="4"
              className={`w-full px-4 py-3 bg-white/10 text-white border ${
                errors.review ? 'border-red-400' : 'border-white/30'
              } rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 transition placeholder:text-gray-300`}
              placeholder="Tell us about your experience..."
            ></textarea>
            {errors.review && (
              <p className="text-red-300 text-xs mt-1">{errors.review}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-amber-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-amber-600 focus:outline-none focus:ring-4 focus:ring-amber-500 focus:ring-opacity-50 transform hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-amber-500/20"
          >
            Submit Feedback
          </button>
        </form>
      </div>

      {/* Success Modal */}
      {isSubmitted && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50">
          <div
            className={`bg-gray-800 text-white rounded-2xl shadow-xl p-8 text-center max-w-sm mx-auto transition-all duration-500 ease-out transform ${
              isSubmitted ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
            }`}
          >
            <AnimatedCheckmark />
            <h2 className="text-3xl font-bold mb-2">Thank You!</h2>
            <p className="text-gray-300 mb-6">
              We appreciate your valuable feedback.
            </p>
            <button
              onClick={closeModal}
              className="bg-amber-500 text-white font-bold py-2 px-8 rounded-lg hover:bg-amber-600 focus:outline-none focus:ring-4 focus:ring-amber-500 focus:ring-opacity-50 transition-all"
            >
              Done
            </button>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
