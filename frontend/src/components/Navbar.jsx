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
        scrolled ? 'bg-white shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-[95%] mx-auto px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <span className={`text-2xl font-normal transition-colors ${scrolled ? 'text-stone-700' : 'text-white'}`} style={{ fontFamily: 'Cormorant Garamond, serif' }}>
              LOCA NAILS
            </span>
          </Link>

          {/* Desktop Menu - Centered */}
          <div className="hidden lg:flex items-center justify-center flex-1 mx-16">
            <div className="inline-flex items-center space-x-1 bg-white/90 backdrop-blur-md px-3 py-2 rounded-full shadow-sm">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-[13px] font-normal transition-all duration-300 px-5 py-2.5 rounded-full ${
                    location.pathname === link.path
                      ? 'bg-stone-700 text-white'
                      : 'text-stone-600 hover:bg-stone-100 hover:text-stone-800'
                  }`}
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Right Side - Book Button */}
          <div className="hidden lg:flex items-center">
            <Button 
              className={`font-normal px-7 py-2.5 rounded-full transition-all duration-300 text-[13px] ${
                scrolled 
                  ? 'bg-stone-700 hover:bg-stone-800 text-white' 
                  : 'bg-white/90 hover:bg-white text-stone-800 backdrop-blur-md'
              }`}
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Book Online
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <X className={`w-6 h-6 ${scrolled ? 'text-stone-700' : 'text-white'}`} />
            ) : (
              <Menu className={`w-6 h-6 ${scrolled ? 'text-stone-700' : 'text-white'}`} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-stone-200 mt-4">
          <div className="px-6 py-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block py-3 px-5 text-sm font-normal transition-colors rounded-full ${
                  location.pathname === link.path
                    ? 'bg-stone-700 text-white'
                    : 'text-stone-600 hover:bg-stone-100'
                }`}
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                {link.name}
              </Link>
            ))}
            <Button className="w-full bg-stone-700 hover:bg-stone-800 text-white font-normal py-6 rounded-full mt-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Book Online
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
