import React from 'react';
import { Phone, MapPin, HelpCircle } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';

const Contact = () => {
  const faqs = [
    {
      q: 'How do I Book an appointment?',
      a: 'You can call us or whatsapp us on 9145316111 to make a booking or enquire about our offers and discounts on art and effects'
    },
    {
      q: 'What are the list of services?',
      a: 'At LOCA, we offer a wide range of premium nail and beauty services including Basic Manicure, Basic Pedicure, Spa Manicure, Spa Pedicure, Manicure Pedicure Combos, Gel Polish for Hands & Feet, Shellac Nails, Nail Extensions, Gel X Extensions, Refills, Overlays, Gel Polish Removal, Nail Extensions Removal, Big Toe Extensions, Bridal Nails, French Tips, Glitter French Tips, Chrome French Nails, Ombre Nails, Cat Eye Nails, Chrome Mirror Nails, Holographic Nails, Marble Nail Art, Swirls Nail Art, Brush Art, 3D Nail Art, Stone Nail Art, Basic Nail Art, Inbuilt Glitter Nails, Custom Design Stick On Nails, and professional Detan Services — all designed to deliver luxurious, trend-forward, and long-lasting beauty experiences. Proudly serving clients across Kalyani Nagar, Viman Nagar, Wadgaon Sheri, Yerawada, Koregaon Park, Mundhwa, Kharadi, Magarpatta, Hadapsar, Amanora Park Town, Sopan Baug, BT Kawade Road, Fatima Nagar, Wanowrie, NIBM, Kondhwa, Loni Kalbhor, and nearby Pune areas.'
    },
    {
      q: 'Do you accept walk-in and what are the mode of payments?',
      a: 'Yes, we do accept walk-ins based on availability. However, we recommend booking an appointment in advance for a seamless experience and preferred time slots. We accept multiple payment modes including Cash, UPI, Credit Cards, Debit Cards, Net Banking, and Digital Wallets for your convenience.'
    },
    {
      q: 'What is the price of Nail Extensions and do you have any offers?',
      a: 'The price of Nail Extensions is currently at 1599/-. We offer a variety of options including Gel Extensions, Gel X, Ombre, French Tips, Chrome Nails, and Custom Nail Art to suit every style and budget. We also regularly offer exciting salon packages, seasonal offers, bridal packages, and exclusive discounts on selected nail services. Please contact us or visit the salon to know about the latest pricing, ongoing offers, and customized nail packages. However we strongly recommend calling us to get the on going offers everyday such as Happy Hours.'
    },
    {
      q: 'Which is Pune\'s Nail salon?',
      a: 'LOCA is proudly recognized as one of Pune\'s best premium nail salons located in Kalyani nagar, known for luxury nail services, trend-forward nail artistry, premium products, and exceptional customer experiences. From flawless nail extensions and Gel X to bridal nails, nail art, manicures, pedicures, and professional nail care, LOCA offers a modern and luxurious salon experience trusted by clients across Magarpatta, Hadapsar, Amanora, Mundhwa, Kharadi, Sopan Baug, Fatima Nagar, Wanowrie, NIBM, Kondhwa, BT Kawade Road, Ghorpadi, Camp, Loni Kalbhor, Keshav Nagar, Koregaon Park, Kalyani Nagar, Viman Nagar, Wadgaon Sheri, Yerawada, and nearby Pune areas.'
    },
    {
      q: 'DO you run offers?',
      a: 'Yes, LOCA regularly offers exciting salon deals, seasonal discounts, bridal packages, nail extension offers, manicure-pedicure combos, festive promotions, and exclusive membership benefits. Follow us on social media or contact our salon team to stay updated on the latest offers, beauty packages, and ongoing discounts across our Pune nail salon locations.'
    },
    {
      q: 'Do you have bridal packages and Manicure Pedicures?',
      a: 'Yes, we offer premium Bridal Nail Packages along with professional Manicure and Pedicure services designed for flawless grooming and self-care. Our services include Basic & Spa Manicures, Pedicures, Bridal Nail Extensions, Nail Art, Gel Polish, and luxury nail treatments for every occasion. • Manicure – ₹699 • Pedicure – ₹999 • Manicure & Pedicure Combo – ₹1499. Contact our team for bridal packages, group bookings, and customized beauty services.'
    },
    {
      q: 'What Products do you use for nail services?',
      a: 'At LOCA, we use only premium-quality professional nail products to ensure long-lasting results, superior nail health, and a luxury salon experience. Our services feature globally loved brands and high-performance nail systems including OPI, Bluesky, Silicon Nail Tips, premium Gel X systems, chrome powders, cat eye gels, builder gels, and our exclusive in-house professional nail brand — OOH! Nails. We also prioritize nail safety, hygiene, and product quality by offering carefully selected TPO-Free and HEMA-Free gel systems designed to provide a safer, gentler, and healthier nail experience for sensitive nails and long-term nail care. Strict hygiene protocols, sanitized tools, disposable essentials, and clean workstation practices are followed to ensure every client enjoys a safe, comfortable, and premium salon experience.'
    }
  ];

  return (
    <div className="page-container">
      {/* Hero */}
      <section
        className="relative h-64 sm:h-80 flex items-center justify-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1746723378067-83a345ff3160?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODR8MHwxfHNlYXJjaHwzfHxiZWF1dHklMjBzYWxvbiUyMGludGVyaW9yfGVufDB8fHx8MTc2OTU0MzkxMHww&ixlib=rb-4.1.0&q=85')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4" style={{ fontFamily: 'TrajanPro, serif' }}>Contact Us</h1>
          <p className="text-sm sm:text-base md:text-lg" style={{ fontFamily: 'Montserrat, sans-serif' }}>We're here to answer your questions</p>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-container bg-white">
        <h2 className="text-3xl font-bold mb-8 text-stone-800 text-center" style={{ fontFamily: 'TrajanPro, serif' }}>Frequently Asked Questions</h2>
        <div className="max-w-4xl mx-auto space-y-6">
          {faqs.map((faq, index) => (
            <Card key={index} className="border-0 shadow-sm rounded-2xl">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold mb-3 text-stone-800 flex items-start" style={{ fontFamily: 'TrajanPro, serif' }}>
                  <HelpCircle className="w-5 h-5 mr-2 flex-shrink-0 mt-1 text-stone-600" />
                  {faq.q}
                </h3>
                <p className="text-stone-600 leading-relaxed pl-7" style={{ fontFamily: 'Montserrat, sans-serif' }}>{faq.a}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Location */}
      <section className="section-container bg-stone-50">
        <h2 className="text-3xl font-bold mb-8 text-stone-800 text-center" style={{ fontFamily: 'TrajanPro, serif' }}>Visit Us</h2>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 px-4 sm:px-6">
          {/* Kalyani Nagar */}
          <Card className="border-0 shadow-sm rounded-2xl">
            <CardContent className="p-6 sm:p-8">
              <div className="flex items-start space-x-3 mb-6">
                <MapPin className="w-6 h-6 text-stone-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-stone-800 mb-2" style={{ fontFamily: 'TrajanPro, serif' }}>Loca Nails — Kalyani Nagar</p>
                  <p className="text-sm sm:text-base text-stone-600 leading-relaxed" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    First Floor, Kemps Appartment, 13, Road No. E, opp. Jogger's Park, Kalyani Nagar, Pune, Maharashtra 411006
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-stone-600 flex-shrink-0" />
                <a href="tel:+919145316111" className="text-base sm:text-lg font-medium text-stone-800 hover:text-stone-600" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  9145316111
                </a>
              </div>
            </CardContent>
          </Card>

          {/* Magarpatta */}
          <Card className="border-0 shadow-sm rounded-2xl">
            <CardContent className="p-6 sm:p-8">
              <div className="flex items-start space-x-3 mb-6">
                <MapPin className="w-6 h-6 text-stone-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-stone-800 mb-2" style={{ fontFamily: 'TrajanPro, serif' }}>Loca Nails — Magarpatta</p>
                  <p className="text-sm sm:text-base text-stone-600 leading-relaxed" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    Magarpatta City, Hadapsar, Pune, Maharashtra
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-stone-600 flex-shrink-0" />
                <a href="tel:+917030334411" className="text-base sm:text-lg font-medium text-stone-800 hover:text-stone-600" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  7030334411
                </a>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Map */}
        <div className="max-w-5xl mx-auto mt-6 px-4 sm:px-6">
          <div className="h-64 sm:h-80 bg-stone-200 rounded-2xl overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.0234!2d73.9063!3d18.5472!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDMyJzUwLjAiTiA3M8KwNTQnMjIuNyJF!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="Salon Location"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
