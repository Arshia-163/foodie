import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import { useForm } from "react-hook-form";
import axios from "axios";

const AuthPage = () => {


  const navigate = useNavigate();
  const [isSignIn, setIsSignIn] = useState(true);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();


  const onSubmit = async (data) => {
    try {
      const url = isSignIn
        ? "http://127.0.0.1:8080/api/auth/login"
        : "http://127.0.0.1:8080/api/auth/signup";
    
      const response = await axios.post(url, data);
      alert("Success: " + response.data.message);
    
      if (isSignIn) {
        localStorage.setItem("isLoggedIn", "true");
        // persist email for order linkage
        localStorage.setItem("userEmail", data.email);
        // name may not be returned on login; keep previously stored name if present
        window.dispatchEvent(new Event('auth-change'));
        navigate("/");  
      } else {
        // store name & email after signup so next login not needed for order
        localStorage.setItem("userEmail", data.email);
        localStorage.setItem("userName", data.name);
        window.dispatchEvent(new Event('auth-change'));
        setIsSignIn(true);  
      }
    } catch (error) {
      alert("Error: " + error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
    <div className="bg-orange-100 p-8 rounded-lg shadow-lg w-full max-w-md mx-4 sm:w-96 border-1 border-dashed border-red-500">
      <h2 className="text-3xl font-extrabold text-center text-red-500 mb-2">
        {isSignIn ? "Welcome Back" : "Create an Account"}
      </h2>
      <p className="text-center text-gray-600 mb-6 text-[16px]">
        {isSignIn ? "Sign in to continue" : "Join us for an amazing food experience!"}
      </p>
  
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {!isSignIn && (
          <div>
            <input
              type="text"
              placeholder="Full Name"
              className="w-full px-4 bg-orange-50 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              {...register("name", { required: "Name is required" })}
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name.message}</p>
            )}
          </div>
        )}
        <div>
          <input
            type="email"
            placeholder="Email Address"
            className="w-full px-4 bg-orange-50 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Invalid email address",
              },
            })}
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}
        </div>
        <div>
          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 bg-orange-50 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters",
              },
            })}
          />
          {errors.password && (
            <p className="text-red-500 text-sm">{errors.password.message}</p>
          )}
        </div>
  
        <button
          type="submit"
          className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-md font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500"
        >
          {isSignIn ? "Sign In" : "Sign Up"}
        </button>
      </form>
  
      <p className="text-center text-sm text-gray-700 mt-4">
        {isSignIn ? "Don't have an account?" : "Already have an account?"}{" "}
        <button
          onClick={() => setIsSignIn(!isSignIn)}
          className="text-green-600 font-semibold hover:underline focus:outline-none"
        >
          {isSignIn ? "Sign Up" : "Sign In"}
        </button>
      </p>
    </div>
  </div>
  
  );
};

export default AuthPage;
