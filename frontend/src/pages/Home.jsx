import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Users, Award, Heart } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

const Home = () => {
  const features = [
    {
      icon: <Star className="w-10 h-10 text-stone-600" />,
      title: 'Premium Services',
      description: 'Experience luxury beauty treatments with our expert stylists',
    },
    {
      icon: <Users className="w-10 h-10 text-stone-600" />,
      title: 'Expert Team',
      description: 'Our certified professionals bring years of experience',
    },
    {
      icon: <Award className="w-10 h-10 text-stone-600" />,
      title: 'Award Winning',
      description: 'Recognized for excellence in beauty and customer service',
    },
    {
      icon: <Heart className="w-10 h-10 text-stone-600" />,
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
            Where Beauty Meets Excellence — Your Journey to Stunning Begins Here
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <Button
              size="lg"
              className="bg-stone-200 hover:bg-stone-300 text-stone-800 text-base px-10 py-7 rounded-full font-normal transition-all duration-300"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Book Appointment
            </Button>
            <Link to="/services">
              <Button 
                size="lg" 
                variant="outline" 
                className="text-base px-10 py-7 rounded-full bg-white/20 backdrop-blur-sm border-2 border-white text-white hover:bg-white hover:text-stone-800 font-normal transition-all duration-300"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                Explore Services <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-container bg-stone-50">
        <h2 className="section-title">Why Choose Us</h2>
        <p className="section-subtitle">
          Experience the difference with our premium beauty services
        </p>
        <div className="grid-2">
          {features.map((feature, index) => (
            <Card key={index} className="card-hover border-0 shadow-sm bg-white rounded-3xl overflow-hidden">
              <CardContent className="p-10 text-center">
                <div className="flex justify-center mb-6 bg-stone-100 w-20 h-20 rounded-full items-center mx-auto">{feature.icon}</div>
                <h3 className="text-xl font-normal mb-3 text-stone-700" style={{ fontFamily: 'Playfair Display, serif' }}>{feature.title}</h3>
                <p className="text-stone-600 leading-relaxed font-normal text-sm" style={{ fontFamily: 'Montserrat, sans-serif' }}>{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Services Preview */}
      <section className="section-container bg-white">
        <h2 className="section-title">Our Popular Services</h2>
        <p className="section-subtitle">
          Discover our range of premium beauty treatments
        </p>
        <div className="grid-3">
          {services.map((service, index) => (
            <Card key={index} className="card-hover overflow-hidden border-0 shadow-sm rounded-3xl group">
              <div className="h-80 overflow-hidden relative">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <CardContent className="p-8 bg-white">
                <h3 className="text-xl font-normal mb-3 text-stone-700" style={{ fontFamily: 'Playfair Display, serif' }}>{service.title}</h3>
                <p className="text-stone-600 mb-6 leading-relaxed font-normal text-sm" style={{ fontFamily: 'Montserrat, sans-serif' }}>{service.description}</p>
                <Link to="/services">
                  <Button variant="outline" className="w-full border-stone-300 text-stone-700 hover:bg-stone-100 hover:text-stone-800 rounded-full font-normal transition-all duration-300" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    Learn More <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-stone-200 text-stone-800 py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-normal mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>Ready to Transform Your Look?</h2>
          <p className="text-base mb-10 font-normal leading-relaxed" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Book your appointment today and experience the Loca Beauty Spot difference
          </p>
          <Link to="/contact">
            <Button 
              size="lg" 
              className="bg-stone-700 text-white hover:bg-stone-800 text-base px-12 py-7 rounded-full font-normal transition-all duration-300"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Contact Us Now <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
