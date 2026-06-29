import React from 'react';
import { Store, Target, Briefcase, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';

const OwnYourSalon = () => {
  const services = [
    'Nail salon consultation',
    'Nail studio interior guidance',
    'Salon furniture planning',
    'Product sourcing',
    'Technician hiring',
    'SOP development',
    'Business owner training',
    'Retail strategy',
    'Operational support'
  ];

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section
        className="relative h-72 sm:h-96 flex items-center justify-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1637777277435-3c44f82fd0c9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODR8MHwxfHNlYXJjaHwyfHxiZWF1dHklMjBzYWxvbiUyMGludGVyaW9yfGVufDB8fHx8MTc2OTU0MzkxMHww&ixlib=rb-4.1.0&q=85')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white px-4">
          <Store className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4" />
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-3 sm:mb-4 leading-tight" style={{ fontFamily: 'TrajanPro, serif' }}>Open Your Own Nail Salon</h1>
          <p className="text-sm sm:text-base md:text-lg max-w-3xl mx-auto" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Complete turnkey nail salon setup services for startups, beauty studios, and professional salons
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-container bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-stone-800 text-center" style={{ fontFamily: 'TrajanPro, serif' }}>
            Your Complete Nail Salon Solution
          </h2>
          <div className="space-y-6 text-base text-stone-700 leading-relaxed" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            <p>
              Pune's leading B2B nail salon solution provider offering complete turnkey nail salon setup services for startups, beauty studios, and professional salons. We specialize in premium gel nail products including gel polish, Gel X systems, nail extensions, nail tips, milky gel polish, base gels, top coats, chrome powders, cat eye gels, glitter gels, acrylic systems, nail art accessories, and professional nail enhancement products trusted by nail artists across Pune.
            </p>
            <p>
              With our own professional nail product line, we seamlessly integrate the complete backend of your nail business — from premium nail products and inventory support to skilled manpower, nail technician training, managerial training, and salon operations. Our end-to-end solutions ensure consistency in service quality, staff performance, and customer experience while helping salon owners scale efficiently.
            </p>
            <p>
              Our turnkey nail salon setup services include nail salon consultation, nail studio interior guidance, salon furniture planning, product sourcing, technician hiring, SOP development, business owner training, retail strategy, and operational support. From backend setup to front-end retail experience, we help you build a successful and profitable nail salon brand with expert guidance and ongoing support.
            </p>
            <p>
              Serving nail salons, beauty studios, nail academies, and entrepreneurs across Pune including Kalyani Nagar, Viman Nagar, Koregaon Park, Kharadi, Magarpatta, Hadapsar, Kondhwa, Wanowrie, and nearby areas with premium nail products, professional training, manpower solutions, and complete nail salon business support — all seamlessly integrated into YOUR NAIL SALON.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-container bg-stone-50">
        <h2 className="text-3xl font-bold mb-8 text-stone-800 text-center" style={{ fontFamily: 'TrajanPro, serif' }}>
          What We Provide
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <div key={index} className="flex items-start space-x-3 p-4 bg-white rounded-2xl shadow-sm">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <span className="text-stone-700 font-medium" style={{ fontFamily: 'Montserrat, sans-serif' }}>{service}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-stone-800 py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <Briefcase className="w-16 h-16 mx-auto mb-6 text-white" />
          <h2 className="text-4xl font-bold mb-6 text-white" style={{ fontFamily: 'TrajanPro, serif' }}>Ready to Start Your Nail Salon?</h2>
          <p className="text-lg text-white opacity-90 mb-8" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Contact us for complete turnkey solutions and expert guidance
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+919145316111"
              className="bg-white text-stone-800 hover:bg-stone-100 text-base px-8 py-4 rounded-full font-medium transition-all"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              📞 KALYANI NAGAR 9145316111
            </a>
            <a
              href="tel:+917030334411"
              className="bg-white text-stone-800 hover:bg-stone-100 text-base px-8 py-4 rounded-full font-medium transition-all"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              📞 MAGARPATTA 7030334411
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OwnYourSalon;
