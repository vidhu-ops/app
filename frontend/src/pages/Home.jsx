import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Users, Award, Heart, Check, Quote, Calendar, Scissors, Phone } from 'lucide-react';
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
      description: 'Experience luxury treatments with our experts at affordable rates',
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
      description: 'We have various nail, academy & business related opportunities. If you\'re looking for an end-to-end solution to open your nail salon, please don\'t hesitate to reach out — we are happy to help.',
    },
    {
      icon: <Star className="w-10 h-10 text-stone-200" />,
      title: 'Loyalty',
      description: 'Become our LOCA GOLD member and enjoy fabulous offers and discounts all year long.',
    },
  ];

  const services = [
    {
      image: 'https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/ozfzpzzr_WhatsApp%20Image%202026-06-25%20at%204.24.52%20PM%20%281%29.jpeg',
      title: 'Nail Extensions',
      description: 'Prep → Extension Application → Shaping → Polish Finish',
      subdesc: 'Get long, flawless nails with custom extensions designed for durability and style.',
    },
    {
      image: 'https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/p45fctc0_WhatsApp%20Image%202026-06-25%20at%204.24.52%20PM%20%283%29.jpeg',
      title: 'Gel Overlays / Refills',
      description: 'Nail Prep → Gel Application → Refill & Reshape → Gloss Finish',
      subdesc: 'Strengthen natural nails and maintain a fresh, polished look with long-lasting gel care.',
    },
    {
      image: 'https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/1u77egcr_WhatsApp%20Image%202026-06-25%20at%204.24.52%20PM%20%282%29.jpeg',
      title: 'Shellac / Gel Polish',
      description: 'Cleanse → Gel Polish Application → UV Cure → Shine Finish',
      subdesc: 'Enjoy chip-resistant, glossy color that stays beautiful for weeks.',
    },
    {
      image: 'https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/f1xfsbw2_WhatsApp%20Image%202026-06-25%20at%204.24.52%20PM%20%285%29.jpeg',
      title: 'Bridal Nails & Art',
      description: 'Consultation → Nail Design → Art Detailing → Luxury Finish',
      subdesc: 'Elegant bridal nails and custom art tailored perfectly for your special day.',
    },
    {
      image: 'https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/wi84e012_WhatsApp%20Image%202026-06-25%20at%204.24.52%20PM%20%286%29.jpeg',
      title: 'Manicure & Pedicure',
      description: 'Soak → Cuticle Care → Exfoliation → Massage & Polish',
      subdesc: 'Relax and refresh with soft, clean, beautifully groomed hands and feet.',
    },
  ];

  const testimonials = [
    {
      text: "I've been visiting Loca Nails Kalyani Nagar for over 5 years now — 8+ years of consistent quality and creativity is why they are Pune's most trusted nail salon. Their nail art is incredible and always on trend!",
      author: "Priya Mehta",
      role: "Regular Client, Kalyani Nagar"
    },
    {
      text: "Loca Nails Magarpatta is my absolute favourite. Meetu and her team have built something truly special — you can feel the 8 years of expertise in every service. Immaculate hygiene, gorgeous nails, and a lovely atmosphere.",
      author: "Ananya Sharma",
      role: "Regular Client, Magarpatta"
    },
    {
      text: "The best nail salon in Pune, hands down. From Russian manicures to bridal nail art, Loca Nails delivers salon-perfect results every single time. Highly recommend to anyone in Kalyani Nagar or Magarpatta!",
      author: "Sneha Kulkarni",
      role: "Loyal Customer"
    }
  ];

  const process = [
    { step: '01', title: 'Book Online/Call', description: 'Choose your service and preferred time slot' },
    { step: '02', title: 'Consultation', description: 'Discuss your vision & design with our expert nail techs' },
    { step: '03', title: 'Treatment', description: 'Relax while we work our magic' },
    { step: '04', title: 'Final Touch', description: 'The perfect finishing touches with our Russian manicure technique' },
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
        className="relative h-screen min-h-[600px] overflow-hidden flex items-center justify-center"
      >
        <div 
          className="absolute inset-0 w-full h-full"
          style={{
            backgroundImage: `url('https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/i4kd7qfw_IMG-20260709-WA0010.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transform: `translateY(${scrollY * 0.5}px)`,
            willChange: 'transform',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        <div className="relative z-10 text-center text-white max-w-4xl px-4 sm:px-6 pt-24 sm:pt-28 pb-8">
          <p className="text-3xl sm:text-4xl mb-3 sm:mb-4" aria-hidden="true">🏆</p>
          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight" style={{ fontFamily: 'TrajanPro, serif' }}>
            Pune's Most Trusted Nail Salon
          </h1>
          <p className="text-sm sm:text-lg md:text-2xl mb-4 sm:mb-6 font-bold opacity-95" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            EXPERT NAIL ART, EXCEPTIONAL FINISHING. AFFORDABLE PRICING.
          </p>
          <p className="text-xs sm:text-sm md:text-base mb-6 sm:mb-10 font-normal opacity-90 px-1 sm:px-2 leading-relaxed max-h-64 sm:max-h-none overflow-y-auto sm:overflow-visible" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Established in 2018, Loca Nails holds the proud distinction of being Pune's MOST REPUTED AND TRUSTED NAIL SALON. With two thriving branches in Kalyani Nagar and Magarpatta, we have spent over 8 years setting the gold standard for nail artistry in the city. Loca Nails franchise opportunities are now open — bring Pune's most trusted nail brand to your city. At Loca Nails, we don't just do nails — we create art. Our skilled technicians stay ahead of every trend to bring you stunning nail art, flawless extensions, Russian Manicures and immaculate cuticle work — without breaking the bank.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 justify-center">
            <a
              href="tel:+919145316111"
              className="inline-flex items-center justify-center gap-2 border-2 border-white text-xs sm:text-sm md:text-base text-white bg-transparent hover:bg-white/10 rounded-full transition-all duration-300 px-5 py-2.5 sm:px-8 sm:py-4"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              <Phone className="w-3.5 h-3.5 sm:w-5 sm:h-5" /> KALYANI NAGAR 9145316111
            </a>
            
            <a
              href="tel:+917030334411"
              className="inline-flex items-center justify-center gap-2 border-2 border-white text-xs sm:text-sm md:text-base text-white bg-transparent hover:bg-white/10 rounded-full transition-all duration-300 px-5 py-2.5 sm:px-8 sm:py-4"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              <Phone className="w-3.5 h-3.5 sm:w-5 sm:h-5" /> MAGARPATTA 7030334411
            </a>
            
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="section-container bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 sm:mb-8 text-stone-800 text-center" style={{ fontFamily: 'TrajanPro, serif' }}>
            About Us
          </h2>
          <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-stone-700 text-center" style={{ fontFamily: 'TrajanPro, serif' }}>
            Pune's Most Creative & Premium Nail Salon — Loca Nails
          </h3>
          <div className="space-y-4 sm:space-y-6 text-sm sm:text-base text-stone-700 leading-relaxed" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            <p>
              At Loca Nails, we welcome everyone — whether you are a student getting your first ever manicure, a girl treating herself on her birthday, a bestie duo coming in for a fun nail day, a working woman seeking a quick refresh, or a bride-to-be preparing for her big day. Loca Nails is your space, your sanctuary, your happy place. With our signature branches in Kalyani Nagar and Magarpatta, Pune, we have built a community of nail lovers who keep coming back for our creativity, warmth and unmatched quality.
            </p>
            <p>
              Our services are as diverse as our clients. Choose from nail extensions, refills, shellac, gel overlays, gel-x, toe gel extensions, toe gel polish, stick-on nails and an extensive range of the most trending nail art in Pune — including French nails, ombre nails, chrome nails, cat eye nails, brush art, 3D nail art, blooming gel, floral nail art, marble nail art, soap nails, donut glaze nails, glass nails, jelly nails, minimal nail art, polka dot nails, anime art, foil art, glitter art, rhinestone art, Swarovski nail art, metallic nail art, pearl nail art, fruit nail art, nail art stickers and breathtaking bridal inbuilt nail art with glitter — because every occasion deserves nails that stand out.
            </p>
            <p>
              From classic manicure and pedicure to indulgent Bombini pedicure, Ice Cream pedicure and rejuvenating detan treatments for hands and legs — we ensure every visit is a full pampering ritual, not just a nail appointment at Kalyani nagar, pune.
            </p>
            <p>
              We also have something special for everyone — student discounts for those on a budget, bestie offers for when you bring your favourite person along, and birthday nail packages to make your special day even more memorable. Whether it is your very first time getting your nails done or your hundredth visit, we promise the same warmth, care and excellence every single time.
            </p>
            <p>
              Our commitment to top-notch hygiene and excellent service standards is non-negotiable. Every client receives a fully disposable and sanitised kit, ensuring a safe and premium experience from start to finish.
            </p>
            <p>
              And if nails are your passion and you want to turn it into a career — Loca Nails Academy at Kalyani Nagar is where your journey begins. We offer short nail courses, one-on-one personalised training and our flagship 3-month Beginner to Advanced Nail Tech Programme — designed to turn your passion into a profession. Learn from the best, in Pune's most creative nail studio.
            </p>
            <p className="text-lg font-medium text-stone-800">
              At Loca Nails, it is never just about nails. It is about how we make you feel — confident, beautiful and absolutely yourself.
            </p>
            <p className="text-lg font-medium text-stone-800">
              Come as you are. Leave feeling extraordinary.
            </p>
          </div>
        </div>
      </section>
        <section className="section-container bg-white mb-12 sm:mb-20">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-stone-800 text-center" style={{ fontFamily: 'TrajanPro, serif' }}>
            Our Top Services
          </h2>
        <p className="section-subtitle">
          Carefully curated treatments designed to bring out your best
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10 md:gap-12 mt-8 sm:mt-12 px-4 sm:px-0">
          {services.map((service, index) => (
            <div key={index} className="group">
              {/* Arch/Window Frame Container */}
              <div className="relative mb-6 sm:mb-10 overflow-hidden mx-auto max-w-xs sm:max-w-none" style={{
                borderRadius: '200px 200px 200px 200px',
                aspectRatio: '1',
              }}>
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="text-center">
                <h3 className="text-xl sm:text-2xl font-bold mb-3 text-stone-800" style={{ fontFamily: 'TrajanPro, serif' }}>{service.title}</h3>
                <p className="text-stone-600 mb-2 leading-relaxed font-medium text-xs" style={{ fontFamily: 'Montserrat, sans-serif' }}>{service.description}</p>
                <p className="text-stone-600 mb-4 sm:mb-6 leading-relaxed font-normal text-sm" style={{ fontFamily: 'Montserrat, sans-serif' }}>{service.subdesc}</p>
                <Link to="/services">
                  <Button variant="outline" className="border-stone-300 text-stone-700 hover:bg-stone-100 hover:text-stone-800 rounded-full font-normal transition-all duration-300 px-6 sm:px-8 mb-6 sm:mb-8" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    Book This Service
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-4 sm:mt-6">
          <Link to="/services">
            <Button
              size="lg"
              className="bg-stone-800 text-white hover:bg-stone-700 text-sm sm:text-base px-8 sm:px-12 py-5 sm:py-6 rounded-full font-medium transition-all duration-300"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              See Full List of Services <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
            </Button>
          </Link>
        </div>
      </section>



      <section className="section-full mb-12 sm:mb-20 mt-12 sm:mt-20 py-12 sm:py-16" style={{ background: 'linear-gradient(175deg, #584938 20%, #725b4a 50%)' }}>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal mb-3 text-center text-transparent mb-6 sm:mb-10 mx-4 sm:mx-10" style={{ fontFamily: 'Cormorant Garamond, serif' }}>What Our Clients Say</h2>
        <p className="text-xl sm:text-2xl md:text-3xl font-normal mb-3 text-center text-white px-4">
          Hear from those who trust us.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-8 sm:mt-12 mb-5 mx-4 sm:mx-5">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-0 shadow-sm rounded-3xl bg-stone-50 mb-6">
              <CardContent className="p-6 sm:p-10">
                <Quote className="w-8 h-8 sm:w-10 sm:h-10 text-yellow-800 mb-4 sm:mb-6" />
                <p className="text-sm sm:text-base text-stone-700 leading-relaxed mb-6 sm:mb-8 font-normal" style={{ fontFamily: 'Montserrat, sans-serif' }}>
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

      

      <section className="py-20" style={{ background: 'linear-gradient(135deg, #a8956e 0%, #b8a07a 100%)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="section-title text-white">Our Work</h2>
          <p className="section-subtitle text-white opacity-90">
            A glimpse into the artistry and transformations we create
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-4 sm:gap-8 mt-12 max-w-5xl mx-auto">
            {[
              'https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/4yfe3dfr_WhatsApp%20Image%202026-06-25%20at%204.38.46%20PM%20%281%29.jpeg',
              'https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/fkkvfq0y_WhatsApp%20Image%202026-06-25%20at%204.38.46%20PM%20%282%29.jpeg',
              'https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/2hlc747q_WhatsApp%20Image%202026-06-25%20at%204.38.46%20PM%20%283%29.jpeg',
              'https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/saelvyps_WhatsApp%20Image%202026-06-25%20at%204.38.46%20PM%20%284%29.jpeg',
              'https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/9sihrzqi_WhatsApp%20Image%202026-06-25%20at%204.38.46%20PM%20%285%29.jpeg',
              'https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/c17n88kn_WhatsApp%20Image%202026-06-25%20at%204.41.08%20PM.jpeg',
            ].map((image, index) => (
              <div 
                key={index} 
                className="overflow-hidden group cursor-pointer mx-auto"
                style={{
                  borderRadius: '50%',
                  width: '100%',
                  maxWidth: '200px',
                  aspectRatio: '1/1',
                }}
              >
                <img
                  src={image}
                  alt={`Nail Art Gallery ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  style={{ aspectRatio: '1/1' }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>




        <section className="section full bg-transparent justify-center items-center mb-10 mx-4 sm:mx-10 mt-10">
          <div className="max-w-15xl mx-auto text-center">
          <p className="section-title justify-center items-center text-center">Why Choose Us?</p>
          <p className="text-sm text-center text-black mx-4 sm:mx-10 md:mx-20 mb-6 sm:mb-10">
          Experience the difference with our premium services at affordable rates 💅
        </p>
        <p className="text-sm text-black font-normal mb-10 mx-4 sm:mx-10 leading-relaxed" style={{ fontFamily: 'Montserrat, sans-serif' }}>
In order to provide our customers with the highest level of service and to prevent mishaps like allergic reactions or nail damage, we strictly stick to using high-quality materials only. We take pride in offering secure, hygienic, and completely customized services and treatments. Your comfort is a reflection of our culture, and we strive to create unforgettable experiences that leave you feeling well taken care of.
</p>
          </div>
        
        
      </section>

      

      {/* Features Section */}
      <section className="section-full max-w-10xl mb-12 sm:mb-20 mt-10 py-12 sm:py-16" style={{ background: 'linear-gradient(175deg, #50402e 10%, #573c28 100%)' }}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-10 mt-6 sm:mt-10 mx-4 sm:mx-10 md:mx-20 lg:mx-40">
          
          {features.map((feature, index) => (
            <Card key={index} className="card-hover border-0 shadow-sm bg-transparent rounded-3xl items-center">
              <CardContent className="p-4 sm:p-6 mx-2 sm:mx-5 text-center gap-5">
                <div className="flex justify-center mb-4 sm:mb-6 w-16 h-16 sm:w-20 sm:h-20 rounded-full items-center mx-auto" style={{ background: 'linear-gradient(135deg, #774b2b 0%, #d4a373 100%)' }}>{feature.icon}</div>
                <h3 className="text-lg sm:text-xl font-normal mb-3" style={{ fontFamily: 'Cormorant Garamond, serif', color: '#ffffff' }}>{feature.title}</h3>
                <p className="text-white leading-relaxed font-normal text-sm" style={{ fontFamily: 'Montserrat, sans-serif' }}>{feature.description}</p>
                
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Services Preview with Window/Arch Frames */}
     
 <section className="section-container bg-transparent mb-12 sm:mb-20 mx-4 sm:mx-10 md:mx-20 lg:mx-50">
        <div className="max-w-4xl mx-auto mb-10 text-center">
          <p className="text-sm text-stone-500 mb-4 tracking-widest uppercase font-medium" style={{ fontFamily: 'Montserrat, sans-serif' }}>BECOME A</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-stone-800 leading-tight" style={{ fontFamily: 'TrajanPro, serif' }}>
            CERTIFIED NAIL TECHNICIAN
          </h2>
          <p className="text-sm sm:text-base text-stone-800 leading-relaxed mb-5" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Are you ready to take your passion for nails to the next level? At LOCA, we offer a range of courses that can help you become a pro nail technician. Whether you're a complete beginner or have some experience under your belt, our courses are designed to help you learn the skills and techniques you need to succeed in the industry.
          </p>
          <p className="text-sm text-stone-600 leading-relaxed mb-10" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Our beginner level courses are perfect for those who are just starting out, while our professional courses are designed for those who are looking to take their skills to the next level. With courses ranging from 15 days to 45 days, we have something to suit every schedule and level of experience.
            So why not invest in yourself and your future? Join us at LOCA and take the first step towards your dream career as a pro nail technician. We'll provide you with all the tools and support you need to succeed, from expert instructors right to opening your own nail salon and marketing it. It's time to unleash your creativity and take the beauty world by storm! Get in touch to know more.
          </p>
          
          <Link to="/products">
            <Button 
              size="lg" 
              className="bg-stone-800 text-white hover:bg-stone-700 text-sm sm:text-base px-8 sm:px-12 py-5 sm:py-7 rounded-full font-normal transition-all duration-300"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Learn More About Academy
            </Button>
          </Link>
        </div>
        </section>
      {/* Process Section - Journey With Us */}
      <section className="section-container mx-4 sm:mx-10 md:mx-20 mb-10 gap-10 rounded-3xl px-4 sm:px-6 py-12 sm:py-16" style={{ background: 'linear-gradient(135deg, #47331d 0%, #695444 100%)' }}>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-center text-white" style={{ fontFamily: 'TrajanPro, serif' }}>
            Your Journey With Us
          </h2>
        <p className="text-base sm:text-lg text-center text-white font-bold opacity-95" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          A seamless experience from booking to transformation
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mt-10 sm:mt-16">
          {process.map((item, index) => (
            <div key={index} className="text-center">
              <div className="bg-white rounded-full w-10 h-10 flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-sm">
                <span className="text-xl sm:text-2xl font-normal" style={{ fontFamily: 'TrajanPro, serif', color: '#8b6f47' }}>{item.step}</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold mb-2 sm:mb-3 text-white" style={{ fontFamily: 'TrajanPro, serif' }}>{item.title}</h3>
              <p className="text-xs sm:text-sm text-white opacity-90 mx-2 sm:mx-5 mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>{item.description}</p>
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-8 sm:mt-10">
          <a
            href="tel:+919145316111"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-stone-800 hover:bg-stone-100 text-sm sm:text-base px-6 sm:px-10 py-3 sm:py-4 rounded-full font-medium transition-all duration-300"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            <Phone className="w-4 h-4 sm:w-5 sm:h-5" /> Book Your Appointment — Call Now 9145316111
          </a>
        </div>
      </section>

      {/* Our Work Gallery Section */}
      <section className="py-16 sm:py-20" style={{ background: 'linear-gradient(135deg, #a8956e 0%, #b8a07a 100%)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white text-center" style={{ fontFamily: 'TrajanPro, serif' }}>
            Our Work
          </h2>
          <p className="text-center text-white opacity-90 mb-8 sm:mb-12 text-sm sm:text-base px-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            A glimpse into the artistry and transformations we create
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-8 mt-8 sm:mt-12 max-w-5xl mx-auto">
            {[
              { src: 'https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/4yfe3dfr_WhatsApp%20Image%202026-06-25%20at%204.38.46%20PM%20%281%29.jpeg', alt: 'Elegant pink ombre nails' },
              { src: 'https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/fkkvfq0y_WhatsApp%20Image%202026-06-25%20at%204.38.46%20PM%20%282%29.jpeg', alt: '3D floral nail art with gold accents' },
              { src: 'https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/2hlc747q_WhatsApp%20Image%202026-06-25%20at%204.38.46%20PM%20%283%29.jpeg', alt: 'Bridal nails with mehendi' },
              { src: 'https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/saelvyps_WhatsApp%20Image%202026-06-25%20at%204.38.46%20PM%20%284%29.jpeg', alt: 'Colorful rhinestone nail art' },
              { src: 'https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/9sihrzqi_WhatsApp%20Image%202026-06-25%20at%204.38.46%20PM%20%285%29.jpeg', alt: 'Leopard print with floral design' },
              { src: 'https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/c17n88kn_WhatsApp%20Image%202026-06-25%20at%204.41.08%20PM.jpeg', alt: 'Pink burgundy leopard print nails' },
            ].map((work, index) => (
              <div 
                key={index} 
                className="overflow-hidden group cursor-pointer relative"
                style={{
                  borderRadius: '50%',
                  aspectRatio: '1/1',
                  width: '100%',
                  maxWidth: '220px',
                  margin: '0 auto',
                }}
              >
                <img
                  src={work.src}
                  alt={work.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-stone-800 text-white py-16 sm:py-24">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6" style={{ fontFamily: 'TrajanPro, serif' }}>
            Ready to Experience the Difference?
          </h2>
          <p className="text-sm sm:text-base mb-8 sm:mb-12 font-normal leading-relaxed opacity-90" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Book your appointment today and let us help you look and feel your absolute best
          </p>
          <Link to="/contact">
            <Button 
              size="lg" 
              className="bg-white text-stone-800 hover:bg-stone-100 text-sm sm:text-base px-8 sm:px-12 py-5 sm:py-7 rounded-full font-normal transition-all duration-300"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Book Your Appointment <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
    );
};

export default Home;
