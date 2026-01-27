import React from 'react';
import { Scissors, Sparkles, Palette, Waves, Star, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';

const Services = () => {
  const services = [
    {
      icon: <Scissors className="w-12 h-12 text-amber-700" />,
      title: 'Hair Styling & Cuts',
      description: 'Expert haircuts, styling, and treatments for all hair types',
      price: 'From $45',
      popular: true,
      features: ['Haircut & Style', 'Hair Coloring', 'Highlights & Lowlights', 'Hair Treatments', 'Blowout Service'],
      image: 'https://images.unsplash.com/photo-1696835196034-cf22e2b72736?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTN8MHwxfHNlYXJjaHwxfHxoYWlyJTIwc3R5bGluZyUyMHNhbG9ufGVufDB8fHx8MTc2OTU0NDAwNXww&ixlib=rb-4.1.0&q=85',
    },
    {
      icon: <Sparkles className="w-12 h-12 text-amber-800" />,
      title: 'Nail Care',
      description: 'Luxurious manicures and pedicures with premium products',
      price: 'From $35',
      popular: true,
      features: ['Classic Manicure', 'Spa Pedicure', 'Gel Polish', 'Nail Art', 'Acrylic Nails'],
      image: 'https://images.unsplash.com/photo-1659036354224-48dd0a9a6b86?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTN8MHwxfHNlYXJjaHwyfHxoYWlyJTIwc3R5bGluZyUyMHNhbG9ufGVufDB8fHx8MTc2OTU0NDAwNXww&ixlib=rb-4.1.0&q=85',
    },
    {
      icon: <Palette className="w-12 h-12 text-amber-700" />,
      title: 'Makeup Services',
      description: 'Professional makeup for any occasion or event',
      price: 'From $65',
      popular: false,
      features: ['Bridal Makeup', 'Party Makeup', 'Natural Look', 'Full Glam', 'Makeup Lessons'],
      image: 'https://images.unsplash.com/photo-1762745103094-6760fab8eb50?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTN8MHwxfHNlYXJjaHwzfHxoYWlyJTIwc3R5bGluZyUyMHNhbG9ufGVufDB8fHx8MTc2OTU0NDAwNXww&ixlib=rb-4.1.0&q=85',
    },
    {
      icon: <Waves className="w-12 h-12 text-amber-800" />,
      title: 'Spa Treatments',
      description: 'Rejuvenating spa services for ultimate relaxation',
      price: 'From $85',
      popular: false,
      features: ['Facial Treatments', 'Body Massage', 'Waxing Services', 'Skin Care', 'Aromatherapy'],
      image: 'https://images.pexels.com/photos/853427/pexels-photo-853427.jpeg',
    },
    {
      icon: <Star className="w-12 h-12 text-amber-700" />,
      title: 'Bridal Packages',
      description: 'Complete bridal beauty packages for your special day',
      price: 'From $299',
      popular: true,
      features: ['Bridal Makeup', 'Hair Styling', 'Nail Care', 'Skin Prep', 'Trial Session'],
      image: 'https://images.pexels.com/photos/7755512/pexels-photo-7755512.jpeg',
    },
    {
      icon: <Sparkles className="w-12 h-12 text-amber-800" />,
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
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Discover our comprehensive range of beauty services designed to make you look and feel amazing
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="card-hover overflow-hidden border-0 shadow-xl relative">
              {service.popular && (
                <Badge className="absolute top-4 right-4 z-10 bg-gradient-to-r from-amber-700 to-amber-600">
                  Popular
                </Badge>
              )}
              <div className="h-56 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
              <CardContent className="p-6">
                <div className="mb-4">{service.icon}</div>
                <h3 className="text-2xl font-light tracking-wide mb-2">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <div className="mb-6">
                  <p className="text-2xl font-light tracking-wide text-amber-700">{service.price}</p>
                </div>
                <div className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>
                <Button className="w-full bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-800 hover:to-amber-700">
                  Book Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-6">Not Sure Which Service to Choose?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Our beauty consultants are here to help you find the perfect service for your needs
          </p>
          <Button size="lg" className="bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-800 hover:to-amber-700 text-lg px-8">
            Schedule a Consultation
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Services;
