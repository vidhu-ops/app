import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-sm' : 'bg-white/98'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center h-28">
          <Link to="/" className="flex items-center group">
            <span className="text-3xl font-normal text-stone-700 group-hover:text-stone-600 transition-colors" style={{ fontFamily: 'Playfair Display, serif' }}>
              The <span className="font-semibold">HAIR STUDIO</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-normal transition-colors px-4 py-2 rounded-full ${
                  location.pathname === link.path
                    ? 'bg-stone-200 text-stone-800'
                    : 'text-stone-600 hover:bg-stone-100 hover:text-stone-800'
                }`}
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                {link.name}
              </Link>
            ))}
            <Button className="bg-stone-200 hover:bg-stone-300 text-stone-800 font-normal px-8 py-6 rounded-full transition-all duration-300" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Book Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-stone-700"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-stone-200">
          <div className="px-6 py-6 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block py-3 px-4 text-sm font-normal transition-colors rounded-full ${
                  location.pathname === link.path
                    ? 'bg-stone-200 text-stone-800'
                    : 'text-stone-600 hover:bg-stone-100'
                }`}
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                {link.name}
              </Link>
            ))}
            <Button className="w-full bg-stone-200 hover:bg-stone-300 text-stone-800 font-normal py-6 rounded-full" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Book Now
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
