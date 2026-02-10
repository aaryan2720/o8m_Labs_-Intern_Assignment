import React from 'react';
import { Link } from 'react-router-dom';
import { FaLinkedin, FaTwitter, FaGithub } from 'react-icons/fa';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-giakaa-dark text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-giakaa-green">Giakaa</h3>
            <p className="text-gray-300 text-sm">
              Growth for All - AI-first consulting firm delivering high-impact solutions.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-giakaa-green transition-colors"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-giakaa-green transition-colors"
                aria-label="Twitter"
              >
                <FaTwitter size={20} />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-giakaa-green transition-colors"
                aria-label="GitHub"
              >
                <FaGithub size={20} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link to="/" className="hover:text-giakaa-green transition-colors">
                  Strategy & Digital Transformation
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-giakaa-green transition-colors">
                  Application Services
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-giakaa-green transition-colors">
                  Cloud Services
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-giakaa-green transition-colors">
                  Data & AI
                </Link>
              </li>
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Industries</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link to="/" className="hover:text-giakaa-green transition-colors">
                  Banking & Finance
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-giakaa-green transition-colors">
                  Healthcare
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-giakaa-green transition-colors">
                  Retail & E-commerce
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-giakaa-green transition-colors">
                  Technology
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link to="/" className="hover:text-giakaa-green transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-giakaa-green transition-colors">
                  Blog & Insights
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-giakaa-green transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-giakaa-green transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              © {currentYear} Giakaa Clone. Built for o8m Labs Internship Assignment.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              <Link to="/" className="hover:text-giakaa-green transition-colors">
                Privacy Policy
              </Link>
              <Link to="/" className="hover:text-giakaa-green transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;