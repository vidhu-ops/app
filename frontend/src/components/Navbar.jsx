import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles } from 'lucide-react';
import { Button } from './ui/button';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Products', path: '/products' },
    { name: 'Own Your Salon', path: '/own-your-salon' },
    { name: 'Franchise', path: '/franchise' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-white shadow-lg' : 'bg-white/98 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          <Link to="/" className="flex items-center space-x-3 group">
            <Sparkles className="w-7 h-7 text-amber-800 transition-all duration-700 group-hover:rotate-180 group-hover:scale-110" />
            <span className="text-2xl font-light tracking-wider text-amber-900 group-hover:text-amber-700 transition-colors">
              LOCA BEAUTY
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-light tracking-wider uppercase transition-all duration-300 relative group ${
                  location.pathname === link.path
                    ? 'text-amber-800'
                    : 'text-gray-700 hover:text-amber-800'
                }`}
              >
                {link.name}
                <span className={`absolute -bottom-2 left-0 h-0.5 bg-amber-800 transition-all duration-300 ${
                  location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </Link>
            ))}
            <Button className="bg-amber-800 hover:bg-amber-900 text-white font-light tracking-wider px-8 py-6 rounded-none transition-all duration-300 hover:shadow-lg">
              BOOK NOW
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-amber-900"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-amber-100">
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block py-3 text-sm font-light tracking-wider uppercase transition-colors ${
                  location.pathname === link.path
                    ? 'text-amber-800 pl-4 border-l-2 border-amber-800'
                    : 'text-gray-700 hover:text-amber-800 hover:pl-4 hover:border-l-2 hover:border-amber-800'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Button className="w-full bg-amber-800 hover:bg-amber-900 text-white font-light tracking-wider py-6 rounded-none">
              BOOK NOW
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
