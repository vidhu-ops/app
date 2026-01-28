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
    {
      icon: <Target className="w-10 h-10 text-stone-600" />,
      title: 'Innovation',
      description: 'Using the latest techniques and premium products',
    },
  ];

  const stats = [
    { number: '10+', label: 'Years Experience' },
    { number: '50K+', label: 'Happy Clients' },
    { number: '25+', label: 'Expert Stylists' },
    { number: '100+', label: 'Services Offered' },
  ];

  const teamMembers = [
    {
      image: 'https://images.unsplash.com/photo-1696835196034-cf22e2b72736?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85',
      name: 'Professional Stylist',
      role: 'Senior Hair Specialist',
      description: '10+ years of experience in hair styling and color'
    },
    {
      image: 'https://images.unsplash.com/photo-1659036354224-48dd0a9a6b86?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85',
      name: 'Professional Stylist',
      role: 'Nail Care Expert',
      description: 'Certified nail technician with creative expertise'
    },
    {
      image: 'https://images.unsplash.com/photo-1762745103094-6760fab8eb50?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85',
      name: 'Professional Stylist',
      role: 'Makeup Artist',
      description: 'Award-winning makeup artist for all occasions'
    }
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
        <div className="relative z-10 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-normal mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>About Us</h1>
          <p className="text-lg" style={{ fontFamily: 'Montserrat, sans-serif' }}>Discover Our Story and Values</p>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-container bg-white">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm text-stone-500 mb-4 tracking-widest uppercase text-center" style={{ fontFamily: 'Montserrat, sans-serif' }}>Our Journey</p>
          <h2 className="text-4xl md:text-5xl font-normal mb-8 text-stone-800 text-center" style={{ fontFamily: 'Cormorant Garamond, serif' }}>Our Story</h2>
          <div className="space-y-6 text-base text-stone-600 leading-relaxed" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            <p>
              Founded in 2014, Loca Beauty Spot began with a simple vision: to create a beauty sanctuary where every client feels valued, pampered, and absolutely stunning. What started as a small salon has grown into a beloved beauty destination, serving thousands of satisfied clients across multiple locations.
            </p>
            <p>
              Our journey has been driven by passion, dedication, and an unwavering commitment to excellence. We believe that beauty is not just about appearance—it's about confidence, self-expression, and feeling your absolute best. That's why we've assembled a team of highly skilled professionals who are not just experts in their craft, but artists who genuinely care about bringing out your natural beauty.
            </p>
            <p>
              At Loca Beauty Spot, we combine traditional beauty wisdom with cutting-edge techniques and premium products. Every service, from a simple haircut to a complete makeover, is delivered with attention to detail, personalized care, and a commitment to exceeding your expectations.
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
                <div className="text-5xl font-normal" style={{ fontFamily: 'Cormorant Garamond, serif' }}>{stat.number}</div>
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
        <div className="grid-2">
          {values.map((value, index) => (
            <Card key={index} className="card-hover border-0 shadow-sm bg-white rounded-3xl">
              <CardContent className="p-10 text-center">
                <div className="flex justify-center mb-6 bg-stone-100 w-20 h-20 rounded-full items-center mx-auto">{value.icon}</div>
                <h3 className="text-xl font-normal mb-3 text-stone-700" style={{ fontFamily: 'Cormorant Garamond, serif' }}>{value.title}</h3>
                <p className="text-stone-600 text-sm" style={{ fontFamily: 'Montserrat, sans-serif' }}>{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-container bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-normal mb-8 text-stone-800 text-center" style={{ fontFamily: 'Cormorant Garamond, serif' }}>Our Mission</h2>
          <Card className="border-0 shadow-sm rounded-3xl bg-stone-50">
            <CardContent className="p-12">
              <div className="space-y-6">
                <p className="text-lg text-stone-700 leading-relaxed" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  To empower individuals through exceptional beauty services, creating transformative experiences that boost confidence, celebrate uniqueness, and inspire self-love. We are committed to:
                </p>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-stone-600 flex-shrink-0 mt-1" />
                    <p className="text-stone-700" style={{ fontFamily: 'Montserrat, sans-serif' }}>Providing world-class beauty services with uncompromising quality</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-stone-600 flex-shrink-0 mt-1" />
                    <p className="text-stone-700" style={{ fontFamily: 'Montserrat, sans-serif' }}>Creating a welcoming, inclusive environment for everyone</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-stone-600 flex-shrink-0 mt-1" />
                    <p className="text-stone-700" style={{ fontFamily: 'Montserrat, sans-serif' }}>Continuously innovating and staying ahead of beauty trends</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-stone-600 flex-shrink-0 mt-1" />
                    <p className="text-stone-700" style={{ fontFamily: 'Montserrat, sans-serif' }}>Building lasting relationships based on trust and exceptional service</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Team Preview */}
      <section className="section-container bg-stone-50">
        <h2 className="section-title">Meet Our Team</h2>
        <p className="section-subtitle">
          Talented professionals passionate about your beauty
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {teamMembers.map((member, index) => (
            <div key={index} className="group">
              <div className="relative mb-6 overflow-hidden" style={{
                borderRadius: '200px 200px 20px 20px',
                aspectRatio: '3/4',
              }}>
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="text-center">
                <h3 className="text-xl font-normal mb-1 text-stone-800" style={{ fontFamily: 'Cormorant Garamond, serif' }}>{member.name}</h3>
                <p className="text-stone-600 text-sm mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>{member.role}</p>
                <p className="text-stone-500 text-sm" style={{ fontFamily: 'Montserrat, sans-serif' }}>{member.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
