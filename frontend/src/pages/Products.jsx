import React from 'react';
import { Package, GraduationCap, Sparkles, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';

const Products = () => {
  const productHighlights = [
    'Gel Nail Polish',
    'Builder Gel',
    'Rubber Base',
    'Nail Extensions',
    'Nail Art Supplies',
    'Chrome Powders',
    'Nail Brushes',
    'Manicure Tools',
    'Cuticle Care',
    'Top & Base Coats',
    'Nail Accessories',
    'Salon Essentials',
  ];

  const academyModules = [
    'Gel Nail Extensions',
    'Acrylic Extensions',
    'Russian Manicure',
    'BIAB (Builder in a Bottle)',
    'Structured Gel Manicures',
    'Advanced Nail Art',
    'E-file Techniques',
    'Salon Hygiene & Protocols',
    'Client Consultation & Retention',
    'Pricing Strategies',
    'Nail Salon Business Management',
    'Real Salon Exposure',
  ];

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section
        className="relative h-72 sm:h-96 flex items-center justify-center"
        style={{
          backgroundImage: `url('https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/i4kd7qfw_IMG-20260709-WA0010.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center text-white px-4">
          <Package className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4" />
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-3 sm:mb-4" style={{ fontFamily: 'TrajanPro, serif' }}>Nail Products & Academy</h1>
          <p className="text-sm sm:text-base md:text-lg max-w-3xl mx-auto" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Premium professional nail products and industry-focused nail technician courses by LOCA
          </p>
        </div>
      </section>

      {/* Nail Products Section */}
      <section className="section-container bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-center gap-3 mb-6 sm:mb-8">
            <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-stone-700" />
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-stone-800 text-center" style={{ fontFamily: 'TrajanPro, serif' }}>
              Nail Products
            </h2>
          </div>
          {/* Products Cover Image */}
          <div className="max-w-3xl mx-auto mb-8 sm:mb-10 rounded-3xl overflow-hidden shadow-lg">
            <img
              src="https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/dhdoihgu_WhatsApp%20Image%202026-07-06%20at%201.37.21%20AM.jpeg"
              alt="OOH! Nails Professional Products — Base Coat & Top Coat"
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="space-y-5 text-sm sm:text-base text-stone-700 leading-relaxed" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            <p>
              At LOCA Nails, we bring you a premium collection of professional nail products trusted by experienced nail technicians and beauty professionals. Whether you're a salon owner, certified nail artist, or nail enthusiast, our carefully curated range includes gel nail polish, builder gel, rubber base, nail extensions, nail art supplies, chrome powders, nail brushes, manicure tools, cuticle care, top coats, base coats, nail accessories, and salon essentials.
            </p>
            <p>
              Every product is selected for superior quality, long-lasting performance, and salon-grade results. From everyday manicures to intricate nail art, our products are designed to help you create flawless nails with confidence. Shop online and experience professional nail products that deliver exceptional durability, shine, and finish.
            </p>
          </div>

          {/* Product Range Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 mt-8 sm:mt-12">
            {productHighlights.map((item, index) => (
              <div key={index} className="flex items-center gap-2 p-3 sm:p-4 bg-stone-50 rounded-xl shadow-sm">
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-stone-600 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-stone-700" style={{ fontFamily: 'Montserrat, sans-serif' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCA Academy Section */}
      <section className="section-container" style={{ background: 'linear-gradient(135deg, #f5efe6 0%, #ebe0d0 100%)' }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-center gap-3 mb-6 sm:mb-8">
            <GraduationCap className="w-8 h-8 sm:w-10 sm:h-10 text-stone-700" />
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-stone-800 text-center" style={{ fontFamily: 'TrajanPro, serif' }}>
              LOCA Academy
            </h2>
          </div>
          {/* Academy Cover Image */}
          <div className="max-w-3xl mx-auto mb-8 sm:mb-10 rounded-3xl overflow-hidden shadow-lg">
            <img
              src="https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/cwfw2fsw_WhatsApp%20Image%202026-07-06%20at%201.37.21%20AM%20%281%29.jpeg"
              alt="LOCA Academy — Nail Technician Training in Session"
              className="w-full h-auto object-cover"
            />
          </div>
          <p className="text-center text-sm sm:text-base text-stone-600 mb-6 sm:mb-8 italic" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Where passion meets professional excellence.
          </p>
          <div className="space-y-5 text-sm sm:text-base text-stone-700 leading-relaxed" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            <p>
              Welcome to LOCA Academy, where passion meets professional excellence. Our professional nail technician courses are designed for beginners, aspiring nail artists, beauty professionals, and salon owners looking to master the latest techniques and build a successful career in the beauty industry.
            </p>
            <p>
              Our comprehensive training programs cover gel nail extensions, acrylic extensions, Russian manicure, BIAB (Builder in a Bottle), structured gel manicures, nail art, e-file techniques, salon hygiene, client consultation, retention techniques, pricing strategies, and nail salon business management. With hands-on practical training, expert mentorship, and real salon exposure, you'll graduate with the confidence and skills to succeed.
            </p>
            <p>
              Whether you dream of becoming a certified nail technician, starting your own nail studio, or upgrading your expertise, LOCA Academy provides industry-focused education that prepares you for long-term success.
            </p>
          </div>

          {/* Curriculum Grid */}
          <h3 className="text-xl sm:text-2xl font-bold text-stone-800 mt-10 sm:mt-14 mb-5 sm:mb-6 text-center" style={{ fontFamily: 'TrajanPro, serif' }}>
            What You'll Learn
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
            {academyModules.map((mod, index) => (
              <div key={index} className="flex items-start gap-3 p-3 sm:p-4 bg-white rounded-xl shadow-sm">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-stone-700" style={{ fontFamily: 'Montserrat, sans-serif' }}>{mod}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-stone-800 py-16 sm:py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white" style={{ fontFamily: 'TrajanPro, serif' }}>Interested in Buying Products or Joining the Academy?</h2>
          <p className="text-sm sm:text-lg text-white opacity-90 mb-6 sm:mb-8" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Serving nail artists, salon owners and aspiring nail technicians across Pune, Mumbai and anywhere in India.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+919145316111"
              className="inline-flex items-center justify-center gap-2 bg-white text-stone-800 hover:bg-stone-100 text-sm sm:text-base px-8 py-4 rounded-full font-medium transition-all"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              📞 Call — 9145316111
            </a>
            <a
              href="mailto:info@locanails.in"
              className="inline-flex items-center justify-center gap-2 bg-white text-stone-800 hover:bg-stone-100 text-sm sm:text-base px-8 py-4 rounded-full font-medium transition-all"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              ✉️ info@locanails.in
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
