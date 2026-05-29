import React from 'react';

const Header = () => {
  return (
    <div>
      {/* HEADER */}
<header className="bg-blue-700 text-white shadow-lg">
  <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
    
    {/* Logo */}
    <div>
      <h1 className="text-3xl font-bold tracking-wide">
        LoanPredict AI
      </h1>
      <p className="text-sm text-blue-100">
        Smart Loan Approval Prediction System
      </p>
    </div>

    {/* Navigation */}
    {/* <nav className="hidden md:flex gap-8 text-lg font-medium">
      <a href="#" className="hover:text-yellow-300 transition">
        Home
      </a>

      <a href="#" className="hover:text-yellow-300 transition">
        About
      </a>

      <a href="#" className="hover:text-yellow-300 transition">
        Services
      </a>

      <a href="#" className="hover:text-yellow-300 transition">
        Contact
      </a>
    </nav> */}
    <nav className='font-serif font-stretch-200% text-xl text-gray-300'>
      Built by Vipul Gupta
    </nav>
  </div>
</header>
    </div>
  );
}

export default Header;
