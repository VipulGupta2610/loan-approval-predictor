import React from 'react';

const Footer = () => {
  return (
    <div>
      {/* FOOTER */}
<footer className="bg-gray-900 text-gray-300 mt-12">
  <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">

    {/* Company Info */}
    <div>
      <h2 className="text-2xl font-bold text-white mb-4">
        LoanPredict AI
      </h2>

      <p className="text-sm leading-7">
        AI-powered loan approval prediction system built using
        Machine Learning, React, TailwindCSS, Flask, and Scikit-learn.
      </p>
    </div>

    {/* Quick Links */}
    <div>
      <h2 className="text-xl font-semibold text-white mb-4">
        Quick Links
      </h2>

      <ul className="space-y-3">
        <li>
          <a href="#" className="hover:text-white transition">
            Home
          </a>
        </li>

        <li>
          <a href="#" className="hover:text-white transition">
            About
          </a>
        </li>

        <li>
          <a href="#" className="hover:text-white transition">
            Services
          </a>
        </li>

        <li>
          <a href="#" className="hover:text-white transition">
            Contact
          </a>
        </li>
      </ul>
    </div>

    {/* Tech Stack */}
    <div>
      <h2 className="text-xl font-semibold text-white mb-4">
        Technologies Used
      </h2>

      <div className="flex flex-wrap gap-3">
        <span className="bg-gray-800 px-4 py-2 rounded-lg">
          React
        </span>

        <span className="bg-gray-800 px-4 py-2 rounded-lg">
          TailwindCSS
        </span>

        <span className="bg-gray-800 px-4 py-2 rounded-lg">
          Flask
        </span>

        <span className="bg-gray-800 px-4 py-2 rounded-lg">
          Scikit-learn
        </span>

        <span className="bg-gray-800 px-4 py-2 rounded-lg">
          Machine Learning
        </span>
      </div>
    </div>
  </div>

  {/* Bottom Footer */}
  <div className="border-t border-gray-700 py-4 text-center text-sm text-gray-400">
    © 2026 LoanPredict AI | Developed by Vipul Gupta
  </div>
</footer>
    </div>
  );
}

export default Footer;
