import React from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';

const Services = () => {
  const manicurePedicure = [
    {
      title: 'MANICURE & PEDICURE',
      process: 'Soak → Cuticle Care → Exfoliation → Massage & Polish',
      description: 'Relax and refresh with soft, clean, beautifully groomed hands and feet.',
    },
    {
      title: 'BASIC MANICURE',
      process: 'Cleanse → Cuticle Care → Nail Shaping → Polish Finish',
      description: 'Keep your hands neat, clean, and polished with a refreshing basic manicure.',
    },
    {
      title: 'BASIC PEDICURE',
      process: 'Soak → Exfoliation → Cuticle Care → Polish Finish',
      description: 'Refresh tired feet with smooth skin, clean nails, and relaxing pedicure care.',
    },
    {
      title: 'SPA MANICURE',
      process: 'Soak → Scrub → Massage → Hydration Finish',
      description: 'Indulge in a luxurious spa manicure for soft, nourished, and beautifully groomed hands.',
    },
    {
      title: 'SPA PEDICURE',
      process: 'Foot Soak → Exfoliation → Massage → Moisturizing Finish',
      description: 'Relax with a rejuvenating spa pedicure designed for soft, refreshed, and healthy feet.',
    },
    {
      title: 'MANICURE PEDICURE COMBO',
      process: 'Hand Care → Foot Care → Massage → Polish Finish',
      description: 'Complete hand and foot grooming for a clean, polished, and refreshed look.',
    },
    {
      title: 'SPA MANICURE PEDICURE COMBO',
      process: 'Spa Hand Care → Spa Foot Care → Massage Therapy → Luxury Finish',
      description: 'Enjoy the ultimate spa experience with deep relaxation and premium nail care.',
    },
    {
      title: 'DETAN SERVICE',
      process: 'Cleanse → Detan Application → Exfolation → Glow Finish',
      description: 'Remove tan, brighten skin, and restore a fresh, radiant glow with professional detan care.',
    },
  ];

  const gelNails = [
    {
      title: 'GEL POLISH HANDS OR FEET',
      process: 'Nail Prep → Gel Application → UV Cure → Gloss Finish',
      description: 'Long-lasting gel polish for shiny, chip-resistant nails on hands or feet.',
    },
    {
      title: 'SHELLAC',
      process: 'Cleanse → Shellac Application → UV Cure → Smooth Finish',
      description: 'Get ultra-glossy, lightweight shellac nails with long-lasting shine and durability.',
    },
    {
      title: 'NAIL EXTENSIONS',
      process: 'Prep → Extension Application → Shaping → Polish Finish',
      description: 'Get long, flawless nails with custom extensions designed for durability and style.',
    },
    {
      title: 'REFILLS',
      process: 'Extension Maintenance → Refill Application → Reshaping → Gloss Finish',
      description: 'Maintain fresh and flawless nail extensions with smooth, long-lasting refills.',
    },
    {
      title: 'OVERLAYS',
      process: 'Natural Nail Prep → Gel Overlay → Strengthening → Shine Finish',
      description: 'Strengthen natural nails with durable overlays for a smooth and elegant finish.',
    },
    {
      title: 'GEL POLISH REMOVAL',
      process: 'Soak Off → Gentle Removal → Nail Cleanup → Nourishing Care',
      description: 'Safe gel polish removal that protects and maintains healthy natural nails.',
    },
    {
      title: 'NAIL EXTENSIONS REMOVAL',
      process: 'Soak & Removal → Nail Buffing → Cleanup → Nail Care Finish',
      description: 'Professional extension removal with gentle care to protect natural nails.',
    },
    {
      title: 'BIG TOE EXTENSIONS',
      process: 'Toe Prep → Extension Application → Shaping → Gel Finish',
      description: 'Enhance damaged or short toenails with natural-looking big toe extensions for a clean and flawless appearance.',
    },
    {
      title: 'BRIDAL NAILS',
      process: 'Consultation → Custom Nail Design → Art Detailing → Luxury Finish',
      description: 'Elegant bridal nails designed to perfectly match your wedding look with premium finishes and detailed nail art.',
    },
    {
      title: 'GEL X',
      process: 'Nail Prep → Gel X Application → Shaping → Gloss Finish',
      description: 'Lightweight, durable Gel X nail extensions for a natural feel and flawless long-lasting style.',
    },
    {
      title: 'CUSTOM DESIGN STICK ON NAILS',
      process: 'Design Selection → Custom Artwork → Nail Sizing → Ready-to-Wear Set',
      description: 'Personalized stick on nails with custom designs, perfect for stylish, reusable, salon-quality nails at home.',
    },
    {
      title: 'RUSSIAN MANICURE',
      process: 'Dry Cuticle Work → Precision Cleaning → Nail Prep → Smooth Finish',
      description: 'A premium deep-clean manicure technique for perfectly groomed cuticles, cleaner nail beds, and long-lasting flawless nails.',
    },
  ];

  const nailArt = [
    {
      title: 'FRENCH TIPS',
      process: 'Base Application → White Tip Design → Gloss Finish',
      description: 'Classic French tip nails for a timeless, elegant, and clean nail look.',
    },
    {
      title: 'GLITTER NAIL TIPS',
      process: 'Glitter Application → Tip Design → Sealing → Shine Finish',
      description: 'Sparkling glitter tips that add glamour and shine to every manicure.',
    },
    {
      title: 'OMBRE NAILS',
      process: 'Color Blend → Gradient Effect → Gloss Finish',
      description: 'Beautiful ombre nails with smooth color transitions for a trendy finish.',
    },
    {
      title: 'BASIC NAIL ART',
      process: 'Design Selection → Art Application → Detailing → Top Coat Finish',
      description: 'Simple and stylish nail art designs perfect for everyday elegance.',
    },
    {
      title: 'STONE NAIL ART',
      process: 'Stone Placement → Nail Design → Secure Finish → Shine Coat',
      description: 'Luxury stone nail art with sparkling embellishments for a glamorous look.',
    },
    {
      title: 'GLITTER FRENCH TIPS',
      process: 'French Tip Design → Glitter Detailing → Gloss Finish',
      description: 'A sparkling twist on classic French nails with elegant glitter accents.',
    },
    {
      title: 'HOLOGRAPHIC NAILS',
      process: 'Holographic Powder → Shine Application → Mirror Finish',
      description: 'Eye-catching holographic nails with multidimensional shine and effects.',
    },
    {
      title: 'CHROME MIRROR NAILS',
      process: 'Chrome Application → Buffing → Mirror Shine Finish',
      description: 'Trendy chrome mirror nails with a sleek, metallic high-gloss finish.',
    },
    {
      title: 'SWIRLS NAIL ART',
      process: 'Custom Swirl Design → Detailing → Gloss Finish',
      description: 'Modern swirl nail art designs for a stylish and artistic manicure.',
    },
    {
      title: 'BRUSH ART',
      process: 'Hand-Painted Design → Fine Detailing → Protective Finish',
      description: 'Creative brush art nail designs with elegant hand-painted detailing.',
    },
    {
      title: '3D NAIL ART',
      process: '3D Design Application → Artistic Detailing → Secure Finish',
      description: 'Unique 3D nail art with textured designs for a bold statement look.',
    },
    {
      title: 'CAT EYE NAILS',
      process: 'Magnetic Gel Application → Cat Eye Effect → Gloss Finish',
      description: 'Mesmerizing cat eye nails with stunning reflective depth and shine.',
    },
    {
      title: 'MARBLE NAIL ART',
      process: 'Marble Effect Design → Blending → Gloss Finish',
      description: 'Elegant marble nail art inspired by luxurious natural stone textures.',
    },
    {
      title: 'INBUILT GLITTER NAILS',
      process: 'Glitter Infusion → Nail Application → Sealed Shine Finish',
      description: 'Long-lasting glitter nails with sparkling effects built directly into the design.',
    },
    {
      title: 'CHROME FRENCH NAILS',
      process: 'French Tip Styling → Chrome Finish → Mirror Shine',
      description: 'Modern chrome French nails combining elegance with metallic glamour.',
    },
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
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-3 sm:mb-4" style={{ fontFamily: 'TrajanPro, serif' }}>Our Services</h1>
          <p className="text-xs sm:text-sm md:text-base max-w-4xl mx-auto font-normal leading-relaxed" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Best Nail Salon in Pune serving Kalyani Nagar, Viman Nagar, Wadgaon Sheri, Yerawada, Koregaon Park, Mundhwa, Kharadi, Magarpatta, Hadapsar, Amanora Park Town, Fatima Nagar, Wanowrie, NIBM, Kondhwa, Loni Kalbhor, and nearby areas with premium nail extensions, gel polish, bridal nail art, manicures, and pedicures.
          </p>
        </div>
      </section>

      {/* Manicure & Pedicure Section */}
      <section className="section-container bg-white">
        <div className="text-center mb-12">
          <div className="inline-block p-6 rounded-full mb-6 overflow-hidden" style={{ background: 'linear-gradient(135deg, #8b6f47 0%, #a8956e 100%)' }}>
            <img 
              src="https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/wi84e012_WhatsApp%20Image%202026-06-25%20at%204.24.52%20PM%20%286%29.jpeg" 
              alt="Manicure Pedicure" 
              className="w-32 h-32 object-cover rounded-full"
            />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-stone-800" style={{ fontFamily: 'TrajanPro, serif' }}>
            MANICURE & PEDICURE
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {manicurePedicure.map((service, index) => (
            <Card key={index} className="border-0 shadow-sm rounded-2xl bg-stone-50 hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold mb-3 text-stone-800" style={{ fontFamily: 'TrajanPro, serif' }}>
                  {service.title}
                </h3>
                <p className="text-xs text-stone-600 mb-3 font-medium" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {service.process}
                </p>
                <p className="text-sm text-stone-600 leading-relaxed" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Gel Nails Section */}
      <section className="section-container bg-stone-50">
        <div className="text-center mb-12">
          <div className="inline-block p-6 rounded-full mb-6 overflow-hidden" style={{ background: 'linear-gradient(135deg, #8b6f47 0%, #a8956e 100%)' }}>
            <img 
              src="https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/3gy3mm7c_IMG_0473.JPG" 
              alt="Gel Nails" 
              className="w-32 h-32 object-cover rounded-full"
            />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-stone-800" style={{ fontFamily: 'TrajanPro, serif' }}>
            GEL NAILS
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {gelNails.map((service, index) => (
            <Card key={index} className="border-0 shadow-sm rounded-2xl bg-white hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold mb-3 text-stone-800" style={{ fontFamily: 'TrajanPro, serif' }}>
                  {service.title}
                </h3>
                <p className="text-xs text-stone-600 mb-3 font-medium" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {service.process}
                </p>
                <p className="text-sm text-stone-600 leading-relaxed" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Nail Art Section */}
      <section className="section-container bg-white">
        <div className="text-center mb-12">
          <div className="inline-block p-6 rounded-full mb-6 overflow-hidden" style={{ background: 'linear-gradient(135deg, #8b6f47 0%, #a8956e 100%)' }}>
            <img 
              src="https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/czv9sncz_IMG_0475.JPG" 
              alt="Nail Art" 
              className="w-32 h-32 object-cover rounded-full"
            />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-stone-800" style={{ fontFamily: 'TrajanPro, serif' }}>
            NAIL ART
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {nailArt.map((service, index) => (
            <Card key={index} className="border-0 shadow-sm rounded-2xl bg-stone-50 hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold mb-3 text-stone-800" style={{ fontFamily: 'TrajanPro, serif' }}>
                  {service.title}
                </h3>
                <p className="text-xs text-stone-600 mb-3 font-medium" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {service.process}
                </p>
                <p className="text-sm text-stone-600 leading-relaxed" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-stone-800 py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-6 text-white" style={{ fontFamily: 'TrajanPro, serif' }}>Ready to Transform Your Nails?</h2>
          <p className="text-lg text-white opacity-90 mb-8" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Book your appointment today and experience the best nail salon near you
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+919145316111"
              className="bg-white text-stone-800 hover:bg-stone-100 text-base px-8 py-4 rounded-full font-medium transition-all"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              📞 CALL KLN: 9145316111
            </a>
            <a
              href="tel:+917030334411"
              className="bg-white text-stone-800 hover:bg-stone-100 text-base px-8 py-4 rounded-full font-medium transition-all"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              📞 CALL MP: 7030334411
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
