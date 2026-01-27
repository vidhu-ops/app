import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Sparkles } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <Sparkles className="w-7 h-7 text-amber-500" />
              <span className="text-xl font-light tracking-wider">LOCA BEAUTY</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed font-light">
              Your destination for luxury beauty services and premium products. Experience elegance and excellence.
            </p>
            <div className="flex space-x-5">
              <a href="#" className="text-gray-400 hover:text-amber-500 transition-all duration-300 hover:scale-110">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-500 transition-all duration-300 hover:scale-110">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-500 transition-all duration-300 hover:scale-110">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base font-light tracking-wider mb-6 text-amber-400">QUICK LINKS</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/about" className="text-gray-400 hover:text-amber-500 transition-colors text-sm font-light hover:pl-2 inline-block duration-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-400 hover:text-amber-500 transition-colors text-sm font-light hover:pl-2 inline-block duration-300">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-400 hover:text-amber-500 transition-colors text-sm font-light hover:pl-2 inline-block duration-300">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/franchise" className="text-gray-400 hover:text-amber-500 transition-colors text-sm font-light hover:pl-2 inline-block duration-300">
                  Franchise
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-base font-light tracking-wider mb-6 text-amber-400">SERVICES</h3>
            <ul className="space-y-3">
              <li className="text-gray-400 text-sm font-light">Hair Styling</li>
              <li className="text-gray-400 text-sm font-light">Nail Care</li>
              <li className="text-gray-400 text-sm font-light">Makeup Services</li>
              <li className="text-gray-400 text-sm font-light">Spa Treatments</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-base font-light tracking-wider mb-6 text-amber-400">CONTACT US</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-sm group">
                <Phone className="w-5 h-5 text-amber-500 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span className="text-gray-400 font-light">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start space-x-3 text-sm group">
                <Mail className="w-5 h-5 text-amber-500 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span className="text-gray-400 font-light">info@locabeautyspot.com</span>
              </li>
              <li className="flex items-start space-x-3 text-sm group">
                <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span className="text-gray-400 font-light">123 Beauty Street<br/>Los Angeles, CA 90001</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400 text-sm font-light">
            © 2024 Loca Beauty Spot. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
