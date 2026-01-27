import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Users, Award, Heart } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

const Home = () => {
  const features = [
    {
      icon: <Star className="w-12 h-12 text-amber-700" />,
      title: 'Premium Services',
      description: 'Experience luxury beauty treatments with our expert stylists',
    },
    {
      icon: <Users className="w-12 h-12 text-amber-800" />,
      title: 'Expert Team',
      description: 'Our certified professionals bring years of experience',
    },
    {
      icon: <Award className="w-12 h-12 text-amber-700" />,
      title: 'Award Winning',
      description: 'Recognized for excellence in beauty and customer service',
    },
    {
      icon: <Heart className="w-12 h-12 text-amber-800" />,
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
          <h1 className="hero-title">Welcome to Loca Beauty Spot</h1>
          <p className="hero-subtitle">
            Where Beauty Meets Excellence - Your Journey to Stunning Begins Here
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-800 hover:to-amber-700 text-white text-lg px-8"
            >
              Book Appointment
            </Button>
            <Link to="/services">
              <Button size="lg" variant="outline" className="text-lg px-8 bg-white/20 backdrop-blur-sm border-white text-white hover:bg-white/30">
                Explore Services <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-container bg-gray-50">
        <h2 className="section-title">Why Choose Us</h2>
        <p className="section-subtitle">
          Experience the difference with our premium beauty services
        </p>
        <div className="grid-2">
          {features.map((feature, index) => (
            <Card key={index} className="card-hover border-0 shadow-lg">
              <CardContent className="p-8 text-center">
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Services Preview */}
      <section className="section-container">
        <h2 className="section-title">Our Popular Services</h2>
        <p className="section-subtitle">
          Discover our range of premium beauty treatments
        </p>
        <div className="grid-3">
          {services.map((service, index) => (
            <Card key={index} className="card-hover overflow-hidden border-0 shadow-lg">
              <div className="h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <Link to="/services">
                  <Button variant="outline" className="w-full">
                    Learn More <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-amber-700 to-amber-600 text-white py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Look?</h2>
          <p className="text-xl mb-8 opacity-90">
            Book your appointment today and experience the Loca Beauty Spot difference
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-white text-amber-700 hover:bg-gray-100 text-lg px-8">
              Contact Us Now <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
