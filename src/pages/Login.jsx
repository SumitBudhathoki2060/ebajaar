import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Footer, Navbar } from "../components";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email && password) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userEmail", email);

      navigate("/");
    } else {
      alert("Please enter email and password");
    }
  };

  return (
    <>
      <Navbar />
      <div className="max-w-md mx-auto my-6 px-4">
        <h1 className="text-3xl font-semibold text-center mb-4">Login</h1>
        <hr className="mb-6 border-gray-300" />

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div className="flex flex-col">
            <label htmlFor="email" className="mb-1 font-medium">
              Email address
            </label>
            <input
              type="email"
              id="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
          </div>

          {/* Password */}
          <div className="flex flex-col">
            <label htmlFor="password" className="mb-1 font-medium">
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
          </div>

          {/* Register link */}
          <p className="text-center text-gray-600">
            New Here?{" "}
            <Link to="/register" className="underline text-blue-600 hover:text-blue-700">
              Register
            </Link>
          </p>

          {/* Submit */}
          <div className="text-center">
            <button
              type="submit"
              className="bg-gray-800 text-white px-6 py-2 rounded hover:bg-gray-700"
            >
              Login
            </button>
          </div>
        </form>
      </div>

      <Footer />
    </>
  );
};

export default Login;
