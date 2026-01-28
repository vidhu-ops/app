import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Users, Award, Heart, Check, Quote, Calendar, Scissors } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

const Home = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    {
      icon: <Quote className="w-10 h-10 text-stone-600" />,
      title: 'Extensive Options',
      description: 'We have various nail related and buisness opportunities',
    },
    {
      icon: <Star className="w-10 h-10 text-stone-600" />,
      title: 'Timely Discounts and Loyalty',
      description: 'We do fun discounts for students and loyalties too',
    },
  ];

  const services = [
    {
      image: 'https://images.unsplash.com/photo-1696835196034-cf22e2b72736?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTN8MHwxfHNlYXJjaHwxfHxoYWlyJTIwc3R5bGluZyUyMHNhbG9ufGVufDB8fHx8MTc2OTU0NDAwNXww&ixlib=rb-4.1.0&q=85',
      title: 'Hair Styling',
      description: 'Expert cuts, coloring, and styling for all hair types',
      price: 'From $65',
    },
    {
      image: 'https://images.unsplash.com/photo-1659036354224-48dd0a9a6b86?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTN8MHwxfHNlYXJjaHwyfHxoYWlyJTIwc3R5bGluZyUyMHNhbG9ufGVufDB8fHx8MTc2OTU0NDAwNXww&ixlib=rb-4.1.0&q=85',
      title: 'Nail Care',
      description: 'Luxury manicures and pedicures with premium products',
      price: 'From $45',
    },
    {
      image: 'https://images.unsplash.com/photo-1762745103094-6760fab8eb50?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTN8MHwxfHNlYXJjaHwzfHxoYWlyJTIwc3R5bGluZyUyMHNhbG9ufGVufDB8fHx8MTc2OTU0NDAwNXww&ixlib=rb-4.1.0&q=85',
      title: 'Makeup',
      description: 'Professional makeup for every special occasion',
      price: 'From $85',
    },
  ];

  const testimonials = [
    {
      text: "Absolutely love this place! The stylists are incredibly talented and the atmosphere is so relaxing. I always leave feeling beautiful and confident.",
      author: "Sarah Johnson",
      role: "Regular Client"
    },
    {
      text: "Best salon experience I've ever had. The attention to detail and personalized service is unmatched. Highly recommend!",
      author: "Emily Chen",
      role: "Bridal Client"
    },
    {
      text: "The team here is amazing! They really listen to what you want and deliver beyond expectations. My go-to salon for years now.",
      author: "Jessica Martinez",
      role: "VIP Member"
    }
  ];

  const process = [
    { step: '01', title: 'Book Online', description: 'Choose your service and preferred time slot' },
    { step: '02', title: 'Consultation', description: 'Discuss your vision with our expert stylist' },
    { step: '03', title: 'Treatment', description: 'Relax while we work our magic' },
    { step: '04', title: 'Final Touch', description: 'Perfect styling and finishing touches' },
  ];

  const galleryImages = [
    'https://images.unsplash.com/photo-1696835196034-cf22e2b72736?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85',
    'https://images.unsplash.com/photo-1659036354224-48dd0a9a6b86?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85',
    'https://images.unsplash.com/photo-1762745103094-6760fab8eb50?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85',
    'https://images.unsplash.com/photo-1626383137804-ff908d2753a2?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85',
    'https://images.unsplash.com/photo-1637777277435-3c44f82fd0c9?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85',
    'https://images.unsplash.com/photo-1746723378067-83a345ff3160?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85',
  ];

  return (
    <div>
      {/* Hero Section with Parallax */}
      <section
        className="relative h-screen overflow-hidden flex items-center justify-center"
      >
        <div 
          className="absolute inset-0 w-full h-full"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1626383137804-ff908d2753a2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODR8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBzYWxvbiUyMGludGVyaW9yfGVufDB8fHx8MTc2OTU0MzkxMHww&ixlib=rb-4.1.0&q=85')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transform: `translateY(${scrollY * 0.5}px)`,
            willChange: 'transform',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
        <div className="relative z-10 text-center text-white max-w-4xl px-6">
          <h1 className="text-6xl md:text-7xl font-normal mb-6" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            Where Beauty<br />Meets Artistry
          </h1>
          <p className="text-lg md:text-xl mb-12 font-normal opacity-95" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Experience the art of transformation in our elegant sanctuary
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <Button
              size="lg"
              className="bg-white hover:bg-stone-100 text-stone-800 text-base px-12 py-7 rounded-full font-normal transition-all duration-300"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Book Appointment
            </Button>
            <Link to="/services">
              <Button 
                size="lg" 
                variant="outline" 
                className="text-base px-12 py-7 rounded-full bg-transparent border-2 border-white text-white hover:bg-white/10 font-normal transition-all duration-300"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                View Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="section-container bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm text-stone-500 mb-4 tracking-widest uppercase" style={{ fontFamily: 'Montserrat, sans-serif' }}>Welcome to</p>
          <h2 className="text-4xl md:text-5xl font-normal mb-6 text-stone-800" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            Loca Nails
          </h2>
          <p className="text-base text-stone-600 leading-relaxed" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            For over a decade, we've been the trusted destination for those seeking exceptional beauty services. Our passion lies in enhancing your natural beauty while providing a serene, luxurious experience that leaves you feeling refreshed and confident.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-container" style={{ background: 'linear-gradient(135deg, #f5ebe0 0%, #e3d5ca 100%)' }}>
        <h2 className="section-title">Why Choose Us</h2>
        <p className="section-subtitle">
          Experience the difference with our premium beauty services
        </p>
        <div className="grid-2">
          {features.map((feature, index) => (
            <Card key={index} className="card-hover border-0 shadow-sm bg-white rounded-3xl overflow-hidden items-center">
              <CardContent className="p-10 text-center">
                <div className="flex justify-center mb-6 w-20 h-20 rounded-full items-center mx-auto" style={{ background: 'linear-gradient(135deg, #c87941 0%, #d4a373 100%)' }}>{feature.icon}</div>
                <h3 className="text-xl font-normal mb-3" style={{ fontFamily: 'Cormorant Garamond, serif', color: '#8b6f47' }}>{feature.title}</h3>
                <p className="text-stone-600 leading-relaxed font-normal text-sm" style={{ fontFamily: 'Montserrat, sans-serif' }}>{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Services Preview with Window/Arch Frames */}
      <section className="section-container bg-white">
        <h2 className="section-title">Our Signature Services</h2>
        <p className="section-subtitle">
          Carefully curated treatments designed to bring out your best
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-12">
          {services.map((service, index) => (
            <div key={index} className="group">
              {/* Arch/Window Frame Container */}
              <div className="relative mb-8 overflow-hidden" style={{
                borderRadius: '200px 200px 20px 20px',
                aspectRatio: '3/4',
              }}>
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-sm px-6 py-3 rounded-full shadow-sm">
                  
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-normal mb-3 text-stone-700" style={{ fontFamily: 'Cormorant Garamond, serif' }}>{service.title}</h3>
                <p className="text-stone-600 mb-6 leading-relaxed font-normal text-sm" style={{ fontFamily: 'Montserrat, sans-serif' }}>{service.description}</p>
                <Link to="/services">
                  <Button variant="outline" className="border-stone-300 text-stone-700 hover:bg-stone-100 hover:text-stone-800 rounded-full font-normal transition-all duration-300 px-8" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="section-container" style={{ background: 'linear-gradient(135deg, #d4a574 0%, #c9956d 100%)' }}>
        <h2 className="section-title text-white">Your Journey With Us</h2>
        <p className="section-subtitle text-white opacity-90">
          A seamless experience from booking to transformation
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {process.map((item, index) => (
            <div key={index} className="text-center">
              <div className="bg-white rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 shadow-sm">
                <span className="text-2xl font-normal" style={{ fontFamily: 'Cormorant Garamond, serif', color: '#8b6f47' }}>{item.step}</span>
              </div>
              <h3 className="text-lg font-normal mb-3 text-white" style={{ fontFamily: 'Cormorant Garamond, serif' }}>{item.title}</h3>
              <p className="text-sm text-white opacity-90" style={{ fontFamily: 'Montserrat, sans-serif' }}>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-container bg-white">
        <h2 className="section-title">What Our Clients Say</h2>
        <p className="section-subtitle">
          Hear from those who trust us with their beauty journey
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-0 shadow-sm rounded-3xl bg-stone-50">
              <CardContent className="p-10">
                <Quote className="w-10 h-10 text-stone-300 mb-6" />
                <p className="text-stone-700 leading-relaxed mb-8 font-normal" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  "{testimonial.text}"
                </p>
                <div>
                  <p className="font-normal text-stone-800 mb-1" style={{ fontFamily: 'Cormorant Garamond, serif' }}>{testimonial.author}</p>
                  <p className="text-sm text-stone-500" style={{ fontFamily: 'Montserrat, sans-serif' }}>{testimonial.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Gallery Section with Window/Arch Frames */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #a8956e 0%, #b8a07a 100%)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="section-title text-white">Our Work</h2>
          <p className="section-subtitle text-white opacity-90">
            A glimpse into the artistry and transformations we create
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-12">
            {galleryImages.map((image, index) => (
              <div 
                key={index} 
                className="overflow-hidden group cursor-pointer"
                style={{
                  borderRadius: '150px 150px 20px 20px',
                  aspectRatio: '3/4',
                }}
              >
                <img
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-stone-800 text-white py-24">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl md:text-5xl font-normal mb-6" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            Ready to Experience the Difference?
          </h2>
          <p className="text-base mb-12 font-normal leading-relaxed opacity-90" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Book your appointment today and let us help you look and feel your absolute best
          </p>
          <Link to="/contact">
            <Button 
              size="lg" 
              className="bg-white text-stone-800 hover:bg-stone-100 text-base px-12 py-7 rounded-full font-normal transition-all duration-300"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Book Your Appointment <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
