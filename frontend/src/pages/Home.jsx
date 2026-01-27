import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Users, Award, Heart } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

const Home = () => {
  const features = [
    {
      icon: <Star className="w-10 h-10 text-amber-700" />,
      title: 'Premium Services',
      description: 'Experience luxury beauty treatments with our expert stylists',
    },
    {
      icon: <Users className="w-10 h-10 text-amber-800" />,
      title: 'Expert Team',
      description: 'Our certified professionals bring years of experience',
    },
    {
      icon: <Award className="w-10 h-10 text-amber-700" />,
      title: 'Award Winning',
      description: 'Recognized for excellence in beauty and customer service',
    },
    {
      icon: <Heart className="w-10 h-10 text-amber-800" />,
      title: 'Customer Love',
      description: 'Join thousands of satisfied customers who trust us',
    },
  ];

  const services = [
    {
      image: 'https://images.unsplash.com/photo-1696835196034-cf22e2b72736?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTN8MHwxfHNlYXJjaHwxfHxoYWlyJTIwc3R5bGluZyUyMHNhbG9ufGVufDB8fHx8MTc2OTU0NDAwNXww&ixlib=rb-4.1.0&q=85',
      title: 'Hair Styling',
      description: 'Transform your look with our expert hair services',
    },
    {
      image: 'https://images.unsplash.com/photo-1659036354224-48dd0a9a6b86?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTN8MHwxfHNlYXJjaHwyfHxoYWlyJTIwc3R5bGluZyUyMHNhbG9ufGVufDB8fHx8MTc2OTU0NDAwNXww&ixlib=rb-4.1.0&q=85',
      title: 'Nail Care',
      description: 'Pamper yourself with our luxury manicure & pedicure',
    },
    {
      image: 'https://images.unsplash.com/photo-1762745103094-6760fab8eb50?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTN8MHwxfHNlYXJjaHwzfHxoYWlyJTIwc3R5bGluZyUyMHNhbG9ufGVufDB8fHx8MTc2OTU0NDAwNXww&ixlib=rb-4.1.0&q=85',
      title: 'Makeup',
      description: 'Professional makeup for every occasion',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section
        className="hero-section"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1626383137804-ff908d2753a2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODR8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBzYWxvbiUyMGludGVyaW9yfGVufDB8fHx8MTc2OTU0MzkxMHww&ixlib=rb-4.1.0&q=85')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1 className="hero-title">WELCOME TO LOCA BEAUTY SPOT</h1>
          <p className="hero-subtitle">
            Where Beauty Meets Excellence — Your Journey to Stunning Begins Here
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button
              size="lg"
              className="bg-amber-800 hover:bg-amber-900 text-white text-base px-10 py-7 rounded-none font-light tracking-widest uppercase transition-all duration-300 hover:shadow-2xl"
            >
              Book Appointment
            </Button>
            <Link to="/services">
              <Button size="lg" variant="outline" className="text-base px-10 py-7 rounded-none bg-transparent border-2 border-white text-white hover:bg-white hover:text-amber-900 font-light tracking-widest uppercase transition-all duration-300">
                Explore Services <ArrowRight className="ml-3 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-container bg-gradient-to-b from-white to-amber-50/30">
        <h2 className="section-title">WHY CHOOSE US</h2>
        <p className="section-subtitle">
          Experience the difference with our premium beauty services
        </p>
        <div className="grid-2">
          {features.map((feature, index) => (
            <Card key={index} className="card-hover border-0 shadow-xl bg-white rounded-2xl overflow-hidden">
              <CardContent className="p-10 text-center">
                <div className="flex justify-center mb-6 bg-amber-50 w-20 h-20 rounded-full items-center mx-auto">{feature.icon}</div>
                <h3 className="text-2xl font-light mb-4 text-amber-900 tracking-wide">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed font-light">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Services Preview */}
      <section className="section-container bg-white">
        <h2 className="section-title">OUR POPULAR SERVICES</h2>
        <p className="section-subtitle">
          Discover our range of premium beauty treatments
        </p>
        <div className="grid-3">
          {services.map((service, index) => (
            <Card key={index} className="card-hover overflow-hidden border-0 shadow-xl rounded-2xl group">
              <div className="h-80 overflow-hidden relative">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              <CardContent className="p-8 bg-gradient-to-b from-white to-amber-50/20">
                <h3 className="text-2xl font-light mb-3 text-amber-900 tracking-wide">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed font-light">{service.description}</p>
                <Link to="/services">
                  <Button variant="outline" className="w-full border-amber-800 text-amber-800 hover:bg-amber-800 hover:text-white rounded-none font-light tracking-wider uppercase transition-all duration-300">
                    Learn More <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-amber-800 to-amber-900 text-white py-24">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-5xl font-light mb-8 tracking-wide">READY TO TRANSFORM YOUR LOOK?</h2>
          <p className="text-xl mb-12 opacity-95 font-light tracking-wide leading-relaxed">
            Book your appointment today and experience the Loca Beauty Spot difference
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-white text-amber-900 hover:bg-amber-50 text-base px-12 py-7 rounded-none font-light tracking-widest uppercase transition-all duration-300 hover:shadow-2xl">
              Contact Us Now <ArrowRight className="ml-3 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
