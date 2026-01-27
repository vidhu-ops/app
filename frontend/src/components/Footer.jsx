import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Sparkles } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-8 h-8 text-amber-600" />
              <span className="text-xl font-bold">Loca Beauty Spot</span>
            </div>
            <p className="text-gray-400 text-sm">
              Your destination for luxury beauty services and premium products.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-amber-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-600 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-gray-400 hover:text-amber-600 transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-400 hover:text-amber-600 transition-colors text-sm">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-400 hover:text-amber-600 transition-colors text-sm">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/franchise" className="text-gray-400 hover:text-amber-600 transition-colors text-sm">
                  Franchise
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li className="text-gray-400 text-sm">Hair Styling</li>
              <li className="text-gray-400 text-sm">Nail Care</li>
              <li className="text-gray-400 text-sm">Makeup</li>
              <li className="text-gray-400 text-sm">Spa Treatments</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 text-sm">
                <Phone className="w-5 h-5 text-amber-600 flex-shrink-0" />
                <span className="text-gray-400">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start space-x-2 text-sm">
                <Mail className="w-5 h-5 text-amber-600 flex-shrink-0" />
                <span className="text-gray-400">info@locabeautyspot.com</span>
              </li>
              <li className="flex items-start space-x-2 text-sm">
                <MapPin className="w-5 h-5 text-amber-600 flex-shrink-0" />
                <span className="text-gray-400">123 Beauty Street, Los Angeles, CA 90001</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 Loca Beauty Spot. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
