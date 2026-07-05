import React from 'react';
import { Users, Target, Award, Heart, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';

const About = () => {
  const values = [
    {
      icon: <Heart className="w-10 h-10 text-stone-600" />,
      title: 'Customer First',
      description: 'Your satisfaction and beauty goals are our top priority',
    },
    {
      icon: <Award className="w-10 h-10 text-stone-600" />,
      title: 'Excellence',
      description: 'We strive for perfection in every service we provide',
    },
    {
      icon: <Users className="w-10 h-10 text-stone-600" />,
      title: 'Expert Team',
      description: 'Highly trained professionals dedicated to your beauty',
    },
  ];

  const stats = [
    { number: '8+', label: 'Years in Business' },
    { number: '10K+', label: 'Happy Clients' },
    { number: '15+', label: 'Expert Nail Techs' },
    { number: '100+', label: 'Nail Art Styles' },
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
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-3 sm:mb-4" style={{ fontFamily: 'TrajanPro, serif' }}>About Us</h1>
          <p className="text-sm sm:text-base md:text-lg" style={{ fontFamily: 'Montserrat, sans-serif' }}>Discover Our Story and Values</p>
        </div>
      </section>

      {/* Nail Art Gallery Cover */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8 text-stone-800 text-center" style={{ fontFamily: 'TrajanPro, serif' }}>
            Our Nail Art Gallery
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3">
            {[
              'https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/4yfe3dfr_WhatsApp%20Image%202026-06-25%20at%204.38.46%20PM%20%281%29.jpeg',
              'https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/fkkvfq0y_WhatsApp%20Image%202026-06-25%20at%204.38.46%20PM%20%282%29.jpeg',
              'https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/2hlc747q_WhatsApp%20Image%202026-06-25%20at%204.38.46%20PM%20%283%29.jpeg',
              'https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/saelvyps_WhatsApp%20Image%202026-06-25%20at%204.38.46%20PM%20%284%29.jpeg',
              'https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/9sihrzqi_WhatsApp%20Image%202026-06-25%20at%204.38.46%20PM%20%285%29.jpeg',
              'https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/c17n88kn_WhatsApp%20Image%202026-06-25%20at%204.41.08%20PM.jpeg',
            ].map((src, index) => (
              <div key={index} className="aspect-square overflow-hidden rounded-2xl group">
                <img
                  src={src}
                  alt={`Nail Art ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-container bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-8">
            <div className="inline-block mb-6">
              <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 mx-auto rounded-full overflow-hidden shadow-lg">
                <img 
                  src="https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/rysl8os1_IMG-20260629-WA0040.jpg" 
                  alt="Founder - Meetu Dubey" 
                  className="w-full h-full object-cover"
                  style={{ aspectRatio: '1/1', objectPosition: '50% 20%' }}
                />
              </div>
              <p className="mt-4 text-stone-700 text-sm sm:text-base font-medium" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Meetu Dubey — Founder
              </p>
            </div>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 text-stone-800 text-center" style={{ fontFamily: 'TrajanPro, serif' }}>
            Pune's Most Creative & Premium Nail Salon — Loca Nails
          </h2>
          <div className="space-y-6 text-base text-stone-700 leading-relaxed" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            <p>
              At Loca Nails, we welcome everyone — whether you are a student getting your first ever manicure, a girl treating herself on her birthday, a bestie duo coming in for a fun nail day, a working woman seeking a quick refresh, or a bride-to-be preparing for her big day. Loca Nails is your space, your sanctuary, your happy place. With our signature branches in Kalyani Nagar and Magarpatta, Pune, we have built a community of nail lovers who keep coming back for our creativity, warmth and unmatched quality.
            </p>
            <p>
              Our services are as diverse as our clients. Choose from nail extensions, refills, shellac, gel overlays, gel-x, toe gel extensions, toe gel polish, stick-on nails and an extensive range of the most trending nail art in Pune — including French nails, ombre nails, chrome nails, cat eye nails, brush art, 3D nail art, blooming gel, floral nail art, marble nail art, soap nails, donut glaze nails, glass nails, jelly nails, minimal nail art, polka dot nails, anime art, foil art, glitter art, rhinestone art, Swarovski nail art, metallic nail art, pearl nail art, fruit nail art, nail art stickers and breathtaking bridal inbuilt nail art with glitter — because every occasion deserves nails that stand out.
            </p>
            <p>
              From classic manicure and pedicure to indulgent Bombini pedicure, Ice Cream pedicure and rejuvenating detan treatments for hands and legs — we ensure every visit is a full pampering ritual, not just a nail appointment.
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

      {/* Stats Section */}
      <section className="bg-stone-800 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {stats.map((stat, index) => (
              <div key={index} className="space-y-2">
                <div className="text-5xl font-bold" style={{ fontFamily: 'TrajanPro, serif' }}>{stat.number}</div>
                <div className="text-base opacity-90" style={{ fontFamily: 'Montserrat, sans-serif' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-container bg-stone-50">
        <h2 className="section-title">Our Values</h2>
        <p className="section-subtitle">
          The principles that guide everything we do
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {values.map((value, index) => (
            <Card key={index} className="card-hover border-0 shadow-sm bg-white rounded-3xl">
              <CardContent className="p-10 text-center">
                <div className="flex justify-center mb-6 bg-stone-100 w-20 h-20 rounded-full items-center mx-auto">{value.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-stone-700" style={{ fontFamily: 'TrajanPro, serif' }}>{value.title}</h3>
                <p className="text-stone-600 text-sm" style={{ fontFamily: 'Montserrat, sans-serif' }}>{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
