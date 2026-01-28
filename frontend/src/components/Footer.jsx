import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-stone-100 text-stone-700">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <span className="text-2xl font-normal text-stone-700" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
              The <span className="font-semibold">HAIR STUDIO</span>
            </span>
            <p className="text-stone-600 text-sm leading-relaxed font-normal" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Your destination for luxury beauty services and premium products. Experience elegance and excellence.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-stone-500 hover:text-stone-700 transition-all duration-300">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-stone-500 hover:text-stone-700 transition-all duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-stone-500 hover:text-stone-700 transition-all duration-300">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base font-normal mb-6 text-stone-700" style={{ fontFamily: 'Cormorant Garamond, serif' }}>Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/about" className="text-stone-600 hover:text-stone-800 transition-colors text-sm font-normal" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-stone-600 hover:text-stone-800 transition-colors text-sm font-normal" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-stone-600 hover:text-stone-800 transition-colors text-sm font-normal" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Products
                </Link>
              </li>
              <li>
                <Link to="/franchise" className="text-stone-600 hover:text-stone-800 transition-colors text-sm font-normal" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Franchise
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-base font-normal mb-6 text-stone-700" style={{ fontFamily: 'Cormorant Garamond, serif' }}>Services</h3>
            <ul className="space-y-3">
              <li className="text-stone-600 text-sm font-normal" style={{ fontFamily: 'Montserrat, sans-serif' }}>Hair Styling</li>
              <li className="text-stone-600 text-sm font-normal" style={{ fontFamily: 'Montserrat, sans-serif' }}>Nail Care</li>
              <li className="text-stone-600 text-sm font-normal" style={{ fontFamily: 'Montserrat, sans-serif' }}>Makeup Services</li>
              <li className="text-stone-600 text-sm font-normal" style={{ fontFamily: 'Montserrat, sans-serif' }}>Spa Treatments</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-base font-normal mb-6 text-stone-700" style={{ fontFamily: 'Cormorant Garamond, serif' }}>Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-sm">
                <Phone className="w-5 h-5 text-stone-500 flex-shrink-0" />
                <span className="text-stone-600 font-normal" style={{ fontFamily: 'Montserrat, sans-serif' }}>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start space-x-3 text-sm">
                <Mail className="w-5 h-5 text-stone-500 flex-shrink-0" />
                <span className="text-stone-600 font-normal" style={{ fontFamily: 'Montserrat, sans-serif' }}>info@locabeautyspot.com</span>
              </li>
              <li className="flex items-start space-x-3 text-sm">
                <MapPin className="w-5 h-5 text-stone-500 flex-shrink-0" />
                <span className="text-stone-600 font-normal" style={{ fontFamily: 'Montserrat, sans-serif' }}>123 Beauty Street<br/>Los Angeles, CA 90001</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-200 mt-12 pt-8 text-center">
          <p className="text-stone-600 text-sm font-normal" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            © 2024 Loca Beauty Spot. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
