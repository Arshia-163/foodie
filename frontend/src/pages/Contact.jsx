import React, { useState } from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import axios from "axios";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://127.0.0.1:8080/Contact/create", formData);
      alert("Message sent successfully!");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Error sending message:", error);
      alert("Something went wrong. Please try again.");
    }
  };


  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 mt-18 bg-gradient-to-r from-orange-100 to-yellow-100">
      <h1 className="text-3xl font-bold text-red-500 mb-8">Contact Us</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-6xl "> 


        <form onSubmit={handleSubmit} className="bg-white p-8 shadow-md rounded-lg border-1 border-dashed border-red-500">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800">Get in Touch</h2>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full p-3 mb-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full p-3 mb-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
            rows="5"
            className="w-full p-3 mb-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-red-500 text-white py-3 rounded-md hover:bg-red-600 transition duration-300"
          >
            Send Message
          </button>
        </form>

        <div className="space-y-4 rounded-lg border-1 border-dashed border-red-500">
         <div className="bg-white p-4 shadow-md rounded-md flex items-center space-x-4">
  <FaMapMarkerAlt className="text-red-500 text-xl" />
  <p className="text-gray-700">Punjab, India</p>
       </div>
      <div className="bg-white p-4 shadow-md rounded-md flex items-center space-x-4">
        <FaPhoneAlt className="text-red-500 text-xl" />
       <p className="text-gray-700">+91 9135XXXXXX</p>
        </div>
       <div className="bg-white p-4 shadow-md rounded-md flex items-center space-x-4">
         <FaEnvelope className="text-red-500 text-xl" />
         <p className="text-gray-700">support@eatzy.com</p>
      </div>
      <div className="rounded-md overflow-hidden shadow-md">
  <iframe
  title="Punjab Location"
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d109771.24608644752!2d76.6904829!3d30.7414825!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fed0b2d3b9a25%3A0x4e9d6bbf6e4b1cd3!2sChandigarh!5e0!3m2!1sen!2sin!4v1700000000000"
      width="100%"
      height="250"
      allowFullScreen=""
      loading="lazy"
      className="border-0"
       ></iframe>
      </div>
 
         </div>
       </div>
     </div>
  );
};

export default Contact;
