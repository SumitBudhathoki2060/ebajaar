import React, { useState } from "react";
import { Footer, Navbar } from "../components";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.name && formData.email && formData.password) {
      console.log("User Registered:", formData);

      // Save user data to localStorage
      localStorage.setItem("isRegistered", "true");
      localStorage.setItem("isLoggedIn", "true"); // Optional: auto-login
      localStorage.setItem("userName", formData.name); // NEW
      localStorage.setItem("userEmail", formData.email); // NEW

      navigate("/"); // redirect to home after registration
    } else {
      alert("Please fill all fields");
    }
  };

  return (
    <>
      <Navbar />
      <div className="container mx-auto px-4 my-8">
        <h1 className="text-center text-3xl font-semibold mb-4">Register</h1>
        <hr className="mb-6 border-gray-300" />

        <div className="max-w-md mx-auto">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block mb-1 font-medium">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                placeholder="Enter Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-gray-700"
              />
            </div>

            <div>
              <label htmlFor="email" className="block mb-1 font-medium">
                Email address
              </label>
              <input
                type="email"
                id="email"
                placeholder="name@example.com"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-gray-700"
              />
            </div>

            <div>
              <label htmlFor="password" className="block mb-1 font-medium">
                Password
              </label>
              <input
                type="password"
                id="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-gray-700"
              />
            </div>

            <div className="text-sm text-center">
              <p>
                Already have an account?{" "}
                <Link to="/Login" className="text-blue-600 underline">
                  Login
                </Link>
              </p>
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="w-full py-2 px-4 bg-gray-800 text-white rounded-md hover:bg-gray-700 transition"
              >
                Register
              </button>
            </div>
          </form>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Register;
