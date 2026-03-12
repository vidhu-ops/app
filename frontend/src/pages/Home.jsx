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
      icon: <Star className="w-10 h-10 text-stone-200" />,
      title: 'Premium Services',
      description: 'Experience luxury treatments with our experts',
    },
    {
      icon: <Users className="w-10 h-10 text-stone-200" />,
      title: 'Expert Team',
      description: 'Our certified professionals bring years of experience and get certified with us',
    },
    {
      icon: <Award className="w-10 h-10 text-stone-200" />,
      title: 'Award Winning',
      description: 'Recognized for excellence in beauty and customer service',
    },
    {
      icon: <Heart className="w-10 h-10 text-stone-200" />,
      title: 'Customer Love',
      description: 'Join thousands of satisfied customers who trust us',
    },
    {
      icon: <Quote className="w-10 h-10 text-stone-200" />,
      title: 'Extensive Options',
      description: 'We have various nail, lashed and hair related and buisness opportunities',
    },
    {
      icon: <Star className="w-10 h-10 text-stone-200" />,
      title: 'Timely Discounts and Loyalty',
      description: 'We do fun discounts for students and loyalties too',
    },
  ];

  const services = [
    {
      image: 'https://images.unsplash.com/photo-1696835196034-cf22e2b72736?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTN8MHwxfHNlYXJjaHwxfHxoYWlyJTIwc3R5bGluZyUyMHNhbG9ufGVufDB8fHx8MTc2OTU0NDAwNXww&ixlib=rb-4.1.0&q=85',
      title: 'Nails',
      description: 'Superior Nail Artistry: To The Finesse Line',
      price: 'From Rs.650',
    },
    {
      image: 'https://images.unsplash.com/photo-1659036354224-48dd0a9a6b86?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTN8MHwxfHNlYXJjaHwyfHxoYWlyJTIwc3R5bGluZyUyMHNhbG9ufGVufDB8fHx8MTc2OTU0NDAwNXww&ixlib=rb-4.1.0&q=85',
      title: 'Lashes',
      description: 'Long-Lasting Lashes: Just A Blink Away',
      price: 'From Rs.450',
    },
    {
      image: 'https://images.unsplash.com/photo-1762745103094-6760fab8eb50?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTN8MHwxfHNlYXJjaHwzfHxoYWlyJTIwc3R5bGluZyUyMHNhbG9ufGVufDB8fHx8MTc2OTU0NDAwNXww&ixlib=rb-4.1.0&q=85',
      title: 'Hair',
      description: 'Love Is In The… Hair',
      price: 'From Rs.850',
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
    { step: '01', title: 'Book Online/Call', description: 'Choose your service and preferred time slot' },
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

  const galleryMedia = [
    { type: 'video', src: 'https://customer-assets.emergentagent.com/job_beauty-spot-copy/artifacts/1jyse00n_IMG_5609.MOV' },
    { type: 'video', src: 'https://customer-assets.emergentagent.com/job_beauty-spot-copy/artifacts/3qvo7h4o_IMG_5612.MOV' },
    { type: 'video', src: 'https://customer-assets.emergentagent.com/job_beauty-spot-copy/artifacts/u45jdtkq_IMG_5613.MOV' },
    { type: 'video', src: 'https://customer-assets.emergentagent.com/job_beauty-spot-copy/artifacts/axt0j79c_IMG_5614.MOV' },
    { type: 'image', src: 'https://customer-assets.emergentagent.com/job_beauty-spot-copy/artifacts/iv4khz8t_IMG_5616.HEIC' },
    { type: 'image', src: 'https://images.unsplash.com/photo-1696835196034-cf22e2b72736?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85' },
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
            Are You Ready to be a<br />LOCA GIRL?
          </h1>
          <p className="text-lg md:text-xl mb-12 font-normal opacity-95" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Say Hello to the best nail salon experience in Pune
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            
            
            <a
  href="tel:+919876543210"
  className="size-lg border border-stone-300 align-center items-center text-base text-stone-700 text-center bg-white hover:bg-stone-100 hover:text-stone-800 rounded-full transition-all duration-300 px-8 py-4"
>
  Call Now
</a>


            
              <Button 
                size="lg" 
                variant="outline" 
                className="text-base px-12 py-7 rounded-full bg-transparent border-2 border-white text-white hover:bg-white/10 font-normal transition-all duration-300"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                View Services
              </Button>
            
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="section-container bg-transparent mb-50 mx-50">
        <div className="max-w-3xl mx-auto mb-10 text-center">
          <p className="text-sm text-stone-500 mb-4 tracking-widest uppercase" style={{ fontFamily: 'Montserrat, sans-serif' }}>Welcome to</p>
          <h2 className="text-4xl md:text-5xl font-normal mb-6 text-stone-800" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            Loca Nails
          </h2>
          <p className="text-base text-stone-800 leading-relaxed" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Every Lady Deserves Luxury & Leisure
Rediscover your most fabulous self at LOCA, Punes beloved nail sanctuary. We believe every woman deserves access to luxury beauty services without breaking the bank. Relax in our calming brown and white interiors while our expert beauticians and stylists pamper you with the finest nail, hair, and beauty treatments in Pune.


          </p>
          <p className="text-sm text-stone-600 leaading-relaxed mb-10" style={{ fontFamily: 'Monstserrat. sans-serif '}}>
From trendy nail art and gel manicures to professional hair color and styling, enjoy an elevated beauty experience at comfortable and budget friendly price points. Our salons in Kalyani Nagar and Aundh are designed to be Instagram-worthy; so be ready to snap!

          </p>
          <p className="text-sm text-stone-600 leaading-tight" style={{ fontFamily: 'Monstserrat. sans-serif '}}>
-------------------------------------------------------
          </p>
        </div>
        </section>
        <section className="section-container bg-white mb-20">
        <h2 className="text-4xl md:text-6xl font-normal mb-6 text-yellow-900 text-center font-bold" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            Services
          </h2>
        <p className="section-subtitle">
          Carefully curated treatments designed to bring out your best
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-12">
          {services.map((service, index) => (
            <div key={index} className="group">
              {/* Arch/Window Frame Container */}
              <div className="relative mb-10 overflow-hidden" style={{
                borderRadius: '200px 200px 200px 200px',
                aspectRatio: '1',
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
                <h3 className="text-2xl font-normal mb-3 text-brown-300" style={{ fontFamily: 'Cormorant Garamond, serif' }}>{service.title}</h3>
                <p className="text-stone-600 mb-6 leading-relaxed font-normal text-sm" style={{ fontFamily: 'Montserrat, sans-serif' }}>{service.description}</p>
                <Link to="/services">
                  <Button variant="outline" className="border-stone-300 text-stone-700 hover:bg-stone-100 hover:text-stone-800 rounded-full font-normal transition-all duration-300 px-8 mb-20" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    Book This Service
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>



      <section className="section-full mb-20 mt-20" style={{ background: 'linear-gradient(175deg, #584938 20%, #725b4a 50%)' }}>
        <h2 className="text-5xl font-normal mb-3 text-center text-transparent mb-10 mx-10 gap-5" style={{ fontFamily: 'Cormorant Garamond, serif' }}>What Our Clients Say</h2>
        <p className="text-3xl font-normal mb-3 text-center text-white">
          Hear from those who trust us.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 mb-5 mx-5">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-0 shadow-sm rounded-3xl bg-stone-50 mb-6">
              <CardContent className="p-10">
                <Quote className="w-10 h-10 text-yellow-800 mb-6" />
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

      

      <section className="py-20" style={{ background: 'transparent' }}>
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="section-title text-white">Our Work</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-12">
            {galleryImages.map((image, index) => (
              <div 
                key={index} 
                className="overflow-hidden group cursor-pointer"
                style={{
                  borderRadius: '200px 200px 200px 200px',
                  aspectRatio: '1',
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




        <section className="section full bg-transparent justify-center items-center mb-10 mx-10 mt-10">
          <div className="max-w-15xl mx-auto text-center">
          <p className="section-title justify-center items-center text-center">Why Choose Us?</p>
          <p className="text-sm text-center text-black mx-20 mb-10">
          Experience the difference with our premium services
        </p>
        <p className="text-sm text-black font-normal mb-10 mx-10" style={{ fontFamily: 'Montserrat, sans-serif' }}>
In order to provide our customers with the highest level of service and to prevent mishaps like allergic reactions or skin/hair damage, we strictly stick to using high-quality materials only. We take pride in offering secure, hygienic, and completely customized services and treatments. Your comfort is a reflection of our culture, and we strive to create unforgettable experiences that leave you feeling well taken care of. 
</p>
          </div>
        
        
      </section>

      

      {/* Features Section */}
      <section className="section-full h-150 max-w-10xl mb-20 mt-10" style={{ background: 'linear-gradient(175deg, #50402e 10%, #573c28 100%)' }}>
        
        <section className="section-full h-30 max-w-10xl bg-transparent"><p className="text-sm text-center text-transparent mx-20 mb-10">
          Experience the difference with our premium services
        </p>
        
        </section>
        <div className="grid grid-cols-2 grid-rows-4 gap-10 mb-10 mt-10 mx-40">
          
          {features.map((feature, index) => (
            <Card key={index} className="card-hover border-0 shadow-sm bg-transparent rounded-3xl items-center mb-20 mt-10">
              <CardContent className="p-1 mx-5 text-center gap-5">
                <div className="flex justify-center mb-6 w-20 h-20 rounded-full items-center mx-auto" style={{ background: 'linear-gradient(135deg, #774b2b 0%, #d4a373 100%)' }}>{feature.icon}</div>
                <h3 className="text-xl font-normal mb-3" style={{ fontFamily: 'Cormorant Garamond, serif', color: '#ffffff' }}>{feature.title}</h3>
                <p className="text-white leading-relaxed font-normal text-sm" style={{ fontFamily: 'Montserrat, sans-serif' }}>{feature.description}</p>
                
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Services Preview with Window/Arch Frames */}
     
 <section className="section-container bg-transparent mb-50 mx-50">
        <div className="max-w-3xl mx-auto mb-10 text-center">
          <p className="text-sm text-stone-500 mb-4 tracking-widest uppercase" style={{ fontFamily: 'Montserrat, sans-serif' }}>BECOME A</p>
          <h2 className="text-4xl md:text-5xl font-normal mb-6 text-stone-800" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            NAIL TECHNICIAN
          </h2>
          <p className="text-base text-stone-800 leading-relaxed mb-5" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Are you ready to take your passion for nails to the next level? At LOCA, we offer a range of courses that can help you become a pro nail technician. Whether you're a complete beginner or have some experience under your belt, our courses are designed to help you learn the skills and techniques you need to succeed in the industry.


          </p>
          <p className="text-sm text-stone-600 leaading-relaxed mb-10" style={{ fontFamily: 'Monstserrat. sans-serif '}}>
Our beginner level courses are perfect for those who are just starting out, while our professional courses are designed for those who are looking to take their skills to the next level. With courses ranging from 15 days to 45 days, we have something to suit every schedule and level of experience.
So why not invest in yourself and your future? Join us at LOCA and take the first step towards your dream career as a pro nail technician. 
We'll provide you with all the tools and support you need to succeed, from expert instructors right to opening your own nail salon and marketing it. 
It's time to unleash your creativity and take the beauty world by storm! Get in touch to know more.

          </p>
          
          <Link to="/contact">
            <Button 
              size="lg" 
              className="bg-white text-stone-800 hover:bg-stone-100 text-base px-12 py-7 rounded-full font-normal transition-all duration-300"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Contact Us 
            </Button>
          </Link>
        </div>
        </section>
      {/* Process Section */}
      <section className="section-container mx-20 mb-10 gap-10" style={{ background: 'linear-gradient(135deg, #47331d 0%, #695444 100%)' }}>
        <h2 className="text-4xl md:text-5xl font-normal mb-6 text-center text-white" style={{ fontFamily: 'Cormorant Garamond, serif, bold' }}>
            Your Journey With Us
          </h2>
        <p className="text-sm text-center text-white opacity-90">
          A seamless experience from booking to transformation
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 mt-20">
          {process.map((item, index) => (
            <div key={index} className="text-center">
              <div className="bg-white rounded-full w-10 h-10 flex items-center justify-center mx-auto mb-6 shadow-sm">
                <span className="text-2xl font-normal" style={{ fontFamily: 'Cormorant Garamond, serif', color: '#8b6f47' }}>{item.step}</span>
              </div>
              <h3 className="text-lg font-normal mb-3 text-white" style={{ fontFamily: 'Cormorant Garamond, serif' }}>{item.title}</h3>
              <p className="text-sm text-white opacity-90 mx-5 mb-20" style={{ fontFamily: 'Montserrat, sans-serif' }}>{item.description}</p>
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
                <Quote className="w-10 h-10 text-yellow-800 mb-6" />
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

      {/* Gallery Section - Our Work */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #a8956e 0%, #b8a07a 100%)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="section-title text-white">Our Work</h2>
          <p className="section-subtitle text-white opacity-90">
            A glimpse into the artistry and transformations we create
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-12">
            {galleryMedia.map((media, index) => (
              <div 
                key={index} 
                className="overflow-hidden group cursor-pointer relative"
                style={{
                  borderRadius: '50%',
                  aspectRatio: '1/1',
                  width: '100%',
                  maxWidth: '350px',
                  margin: '0 auto',
                }}
              >
                {media.type === 'video' ? (
                  <video
                    src={media.src}
                    className="w-full h-full transition-transform duration-500 group-hover:scale-110"
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                  />
                ) : (
                  <img
                    src={media.src}
                    alt={`Gallery ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                  />
                )}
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
