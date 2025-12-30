import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar, Footer } from "../components";

const Profile = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    const userName = localStorage.getItem("userName") || "";
    const userEmail = localStorage.getItem("userEmail");

    if (!loggedIn || !userEmail) {
      navigate("/login"); // redirect if not logged in
    } else {
      setName(userName);
      setEmail(userEmail);
    }
  }, [navigate]);

  return (
    <>
      <Navbar />

      <div className="max-w-lg mx-auto my-10 p-6 bg-white shadow rounded-lg">
        <h1 className="text-3xl font-semibold text-center mb-4">My Profile</h1>
        <hr className="mb-6 border-gray-300" />

        <div className="space-y-4 text-lg">
          {name && (
            <p>
              <strong>Name:</strong> {name}
            </p>
          )}

          <p>
            <strong>Email:</strong> {email}
          </p>

          <p>
            <strong>Account Status:</strong>{" "}
            <span className="text-green-600 font-semibold">Active</span>
          </p>

          <button
            className="w-full bg-gray-800 text-white py-2 mt-6 rounded hover:bg-gray-700"
            onClick={() => navigate("/")}
          >
            Back to Home
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Profile;
