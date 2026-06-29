import React from 'react';
import { ShoppingBag, Package, Wrench } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';

const Products = () => {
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
          <Package className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4" />
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-3 sm:mb-4" style={{ fontFamily: 'TrajanPro, serif' }}>B2B Nail Products</h1>
          <p className="text-sm sm:text-base md:text-lg max-w-3xl mx-auto" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Pune's leading B2B nail salon solution provider offering complete turnkey nail salon setup services
          </p>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="section-container bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-stone-800 text-center" style={{ fontFamily: 'TrajanPro, serif' }}>
            Premium Nail Products for Professionals
          </h2>
          <div className="space-y-6 text-base text-stone-700 leading-relaxed" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            <p>
              Pune's leading B2B nail salon solution provider offering complete turnkey nail salon setup services for startups, beauty studios, and professional salons. We specialize in premium gel nail products including gel polish, Gel X systems, nail extensions, nail tips, milky gel polish, base gels, top coats, chrome powders, cat eye gels, glitter gels, acrylic systems, nail art accessories, and professional nail enhancement products trusted by nail artists across Pune.
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-container bg-stone-50">
        <h2 className="text-3xl font-bold mb-8 text-stone-800 text-center" style={{ fontFamily: 'TrajanPro, serif' }}>
          Our Product Range
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="border-0 shadow-sm rounded-2xl bg-white">
            <CardContent className="p-8 text-center">
              <div className="inline-block p-6 rounded-full mb-6" style={{ background: 'linear-gradient(135deg, #8b6f47 0%, #a8956e 100%)' }}>
                <span className="text-4xl">💅</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-stone-800" style={{ fontFamily: 'TrajanPro, serif' }}>Gel Systems</h3>
              <p className="text-stone-600" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Gel polish, Gel X systems, base gels, top coats, milky gel polish
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm rounded-2xl bg-white">
            <CardContent className="p-8 text-center">
              <div className="inline-block p-6 rounded-full mb-6" style={{ background: 'linear-gradient(135deg, #8b6f47 0%, #a8956e 100%)' }}>
                <span className="text-4xl">✨</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-stone-800" style={{ fontFamily: 'TrajanPro, serif' }}>Nail Art Products</h3>
              <p className="text-stone-600" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Chrome powders, cat eye gels, glitter gels, nail art accessories
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm rounded-2xl bg-white">
            <CardContent className="p-8 text-center">
              <div className="inline-block p-6 rounded-full mb-6" style={{ background: 'linear-gradient(135deg, #8b6f47 0%, #a8956e 100%)' }}>
                <span className="text-4xl">🔨</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-stone-800" style={{ fontFamily: 'TrajanPro, serif' }}>Extension Systems</h3>
              <p className="text-stone-600" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Nail extensions, nail tips, acrylic systems, professional enhancement products
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-stone-800 py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-4 text-white" style={{ fontFamily: 'TrajanPro, serif' }}>Interested in buying the best nail products?</h2>
          <p className="text-lg text-white opacity-90 mb-8" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Available in Mumbai, Pune, or anywhere in India
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+919145316111"
              className="bg-white text-stone-800 hover:bg-stone-100 text-base px-8 py-4 rounded-full font-medium transition-all"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              📞 Call: 9145316111
            </a>
            <a
              href="mailto:contact@locanails.in"
              className="bg-white text-stone-800 hover:bg-stone-100 text-base px-8 py-4 rounded-full font-medium transition-all"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              ✉️ Email Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;