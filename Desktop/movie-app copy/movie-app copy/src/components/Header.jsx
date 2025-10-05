import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const location = useLocation();

  return (
    <header className="bg-gray-900 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold hover:text-yellow-400 transition-colors">
            🎬 MovieLib
          </Link>
          
          <div className="flex space-x-6">
            <Link
              to="/"
              className={`hover:text-yellow-400 transition-colors ${
                location.pathname === '/' ? 'text-yellow-400 font-semibold' : ''
              }`}
            >
              Home
            </Link>
            <Link
              to="/watchlist"
              className={`hover:text-yellow-400 transition-colors ${
                location.pathname === '/watchlist' ? 'text-yellow-400 font-semibold' : ''
              }`}
            >
              My Watchlist
            </Link>
            <Link
              to="/contact"
              className={`hover:text-yellow-400 transition-colors ${
                location.pathname === '/contact' ? 'text-yellow-400 font-semibold' : ''
              }`}
            >
              Contact
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
