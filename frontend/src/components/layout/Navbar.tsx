import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-giakaa-green">Giakaa</span>
            <span className="text-sm text-gray-600">Growth for All</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-gray-700 hover:text-giakaa-blue transition-colors"
            >
              Home
            </Link>
            <Link
              to="/blog"
              className="text-gray-700 hover:text-giakaa-blue transition-colors"
            >
              Blog
            </Link>
            <Link
              to="/admin"
              className="text-gray-700 hover:text-giakaa-blue transition-colors"
            >
              Admin
            </Link>
            <Link
              to="/admin/blogs/new"
              className="btn-primary"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-gray-700 hover:text-giakaa-blue transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <Link
                to="/"
                className="text-gray-700 hover:text-giakaa-blue transition-colors"
                onClick={toggleMenu}
              >
                Home
              </Link>
              <Link
                to="/blog"
                className="text-gray-700 hover:text-giakaa-blue transition-colors"
                onClick={toggleMenu}
              >
                Blog
              </Link>
              <Link
                to="/admin"
                className="text-gray-700 hover:text-giakaa-blue transition-colors"
                onClick={toggleMenu}
              >
                Admin
              </Link>
              <Link
                to="/admin/blogs/new"
                className="btn-primary text-center"
                onClick={toggleMenu}
              >
                Contact Us
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;