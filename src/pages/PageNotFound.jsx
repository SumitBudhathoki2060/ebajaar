import React from "react";
import { Link } from "react-router-dom";
import { Navbar } from "../components";

const PageNotFound = () => {
  return (
    <>
      <Navbar />
      <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
        <div className="text-center bg-white p-8 rounded shadow-md max-w-md w-full">
          <h1 className="text-4xl font-bold mb-4">404: Page Not Found</h1>
          <Link
            to="/"
            className="inline-flex items-center px-6 py-2 border border-gray-800 rounded hover:bg-gray-800 hover:text-white transition"
          >
            <i className="fa fa-arrow-left mr-2"></i> Go Back to Home
          </Link>
        </div>
      </div>
    </>
  );
};

export default PageNotFound;
