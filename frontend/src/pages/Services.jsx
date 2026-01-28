import React from 'react';
import { CheckCircle } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';

const Services = () => {
  const services = [
    {
      icon: '💇',
      title: 'Hair Styling & Cuts',
      description: 'Expert haircuts, styling, and treatments for all hair types',
      price: 'From $45',
      popular: true,
      features: ['Haircut & Style', 'Hair Coloring', 'Highlights & Lowlights', 'Hair Treatments', 'Blowout Service'],
      image: 'https://images.unsplash.com/photo-1696835196034-cf22e2b72736?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTN8MHwxfHNlYXJjaHwxfHxoYWlyJTIwc3R5bGluZyUyMHNhbG9ufGVufDB8fHx8MTc2OTU0NDAwNXww&ixlib=rb-4.1.0&q=85',
    },
    {
      icon: '💅',
      title: 'Nail Care',
      description: 'Luxurious manicures and pedicures with premium products',
      price: 'From $35',
      popular: true,
      features: ['Classic Manicure', 'Spa Pedicure', 'Gel Polish', 'Nail Art', 'Acrylic Nails'],
      image: 'https://images.unsplash.com/photo-1659036354224-48dd0a9a6b86?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTN8MHwxfHNlYXJjaHwyfHxoYWlyJTIwc3R5bGluZyUyMHNhbG9ufGVufDB8fHx8MTc2OTU0NDAwNXww&ixlib=rb-4.1.0&q=85',
    },
    {
      icon: '💄',
      title: 'Makeup Services',
      description: 'Professional makeup for any occasion or event',
      price: 'From $65',
      popular: false,
      features: ['Bridal Makeup', 'Party Makeup', 'Natural Look', 'Full Glam', 'Makeup Lessons'],
      image: 'https://images.unsplash.com/photo-1762745103094-6760fab8eb50?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTN8MHwxfHNlYXJjaHwzfHxoYWlyJTIwc3R5bGluZyUyMHNhbG9ufGVufDB8fHx8MTc2OTU0NDAwNXww&ixlib=rb-4.1.0&q=85',
    },
    {
      icon: '🧖',
      title: 'Spa Treatments',
      description: 'Rejuvenating spa services for ultimate relaxation',
      price: 'From $85',
      popular: false,
      features: ['Facial Treatments', 'Body Massage', 'Waxing Services', 'Skin Care', 'Aromatherapy'],
      image: 'https://images.pexels.com/photos/853427/pexels-photo-853427.jpeg',
    },
    {
      icon: '👰',
      title: 'Bridal Packages',
      description: 'Complete bridal beauty packages for your special day',
      price: 'From $299',
      popular: true,
      features: ['Bridal Makeup', 'Hair Styling', 'Nail Care', 'Skin Prep', 'Trial Session'],
      image: 'https://images.pexels.com/photos/7755512/pexels-photo-7755512.jpeg',
    },
    {
      icon: '✨',
      title: 'Special Packages',
      description: 'Customized beauty packages tailored to your needs',
      price: 'From $150',
      popular: false,
      features: ['Full Day Package', 'Mother-Daughter', 'Birthday Special', 'Group Bookings', 'Custom Packages'],
      image: 'https://images.unsplash.com/photo-1626383137804-ff908d2753a2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODR8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBzYWxvbiUyMGludGVyaW9yfGVufDB8fHx8MTc2OTU0MzkxMHww&ixlib=rb-4.1.0&q=85',
    },
  ];

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section
        className="relative h-96 flex items-center justify-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1637777277435-3c44f82fd0c9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODR8MHwxfHNlYXJjaHwyfHxiZWF1dHklMjBzYWxvbiUyMGludGVyaW9yfGVufDB8fHx8MTc2OTU0MzkxMHww&ixlib=rb-4.1.0&q=85')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-normal mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>Our Services</h1>
          <p className="text-lg max-w-2xl mx-auto font-normal" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Discover our comprehensive range of beauty services designed to make you look and feel amazing
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-container bg-white">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {services.map((service, index) => (
            <div key={index} className="group">
              {/* Arch/Window Frame Container */}
              <div className="relative mb-6 overflow-hidden" style={{
                borderRadius: '200px 200px 20px 20px',
                aspectRatio: '3/4',
              }}>
                {service.popular && (
                  <Badge className="absolute top-4 left-4 z-10 bg-stone-700 text-white rounded-full px-4 py-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    Popular
                  </Badge>
                )}
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-5 py-2.5 rounded-full shadow-sm">
                  <p className="text-sm font-medium text-stone-800" style={{ fontFamily: 'Montserrat, sans-serif' }}>{service.price}</p>
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-normal mb-3 text-stone-700" style={{ fontFamily: 'Cormorant Garamond, serif' }}>{service.title}</h3>
                <p className="text-stone-600 mb-6 text-sm" style={{ fontFamily: 'Montserrat, sans-serif' }}>{service.description}</p>
                <div className="space-y-2 mb-8 text-left max-w-xs mx-auto">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start space-x-2">
                      <CheckCircle className="w-4 h-4 text-stone-600 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-stone-600" style={{ fontFamily: 'Montserrat, sans-serif' }}>{feature}</span>
                    </div>
                  ))}
                </div>
                <Button className="bg-stone-700 hover:bg-stone-800 text-white rounded-full px-8 font-normal" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Book Now
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-stone-50 py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-normal mb-6 text-stone-800" style={{ fontFamily: 'Cormorant Garamond, serif' }}>Not Sure Which Service to Choose?</h2>
          <p className="text-lg text-stone-600 mb-8" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Our beauty consultants are here to help you find the perfect service for your needs
          </p>
          <Button size="lg" className="bg-stone-700 hover:bg-stone-800 text-white text-base px-12 py-7 rounded-full font-normal" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Schedule a Consultation
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Services;
