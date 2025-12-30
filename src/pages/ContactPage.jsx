import React from "react";
import { Footer, Navbar } from "../components";

const ContactPage = () => {
  return (
    <>
      <Navbar />
      <div className="max-w-3xl mx-auto my-6 px-4">
        <h1 className="text-3xl font-semibold text-center mb-4">Contact Us</h1>
        <hr className="mb-6 border-gray-300" />

        <div className="my-4">
          <form className="space-y-4">
            {/* Name */}
            <div className="flex flex-col">
              <label htmlFor="Name" className="mb-1 font-medium">
                Name
              </label>
              <input
                type="text"
                id="Name"
                placeholder="Enter your name"
                className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col">
              <label htmlFor="Email" className="mb-1 font-medium">
                Email
              </label>
              <input
                type="email"
                id="Email"
                placeholder="name@example.com"
                className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
            </div>

            {/* Message */}
            <div className="flex flex-col">
              <label htmlFor="Message" className="mb-1 font-medium">
                Message
              </label>
              <textarea
                id="Message"
                rows={5}
                placeholder="Enter your message"
                className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
            </div>

            {/* Submit */}
            <div className="text-center">
              <button
                type="submit"
                className="bg-gray-800 text-white px-6 py-2 rounded hover:bg-gray-700 disabled:opacity-50"
                disabled
              >
                Send
              </button>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ContactPage;
