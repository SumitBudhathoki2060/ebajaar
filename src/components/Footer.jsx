import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-center py-8">
      <div className="flex flex-col items-center justify-center gap-4">
        <p className="text-gray-800 text-lg">
          © {new Date().getFullYear()} All Rights Reserved.
        </p>

        <a
          className="text-gray-900 text-2xl hover:text-gray-700 transition-colors"
          href="https://github.com/ssahibsingh"
          target="_blank"
          rel="noreferrer"
        >
          <i className="fa fa-github"></i>
        </a>
      </div>
    </footer>
  );
};

export default Footer;
