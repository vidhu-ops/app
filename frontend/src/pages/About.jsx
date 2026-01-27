import React from 'react';
import { Users, Target, Award, Heart, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';

const About = () => {
  const values = [
    {
      icon: <Heart className="w-10 h-10 text-amber-700" />,
      title: 'Customer First',
      description: 'Your satisfaction and beauty goals are our top priority',
    },
    {
      icon: <Award className="w-10 h-10 text-amber-800" />,
      title: 'Excellence',
      description: 'We strive for perfection in every service we provide',
    },
    {
      icon: <Users className="w-10 h-10 text-amber-700" />,
      title: 'Expert Team',
      description: 'Highly trained professionals dedicated to your beauty',
    },
    {
      icon: <Target className="w-10 h-10 text-amber-800" />,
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
        <div className="relative z-10 text-center text-white">
          <h1 className="text-5xl font-bold mb-4">About Us</h1>
          <p className="text-xl">Discover Our Story and Values</p>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-container">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title">Our Story</h2>
          <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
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
      <section className="bg-gradient-to-r from-amber-700 to-amber-600 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {stats.map((stat, index) => (
              <div key={index} className="space-y-2">
                <div className="text-5xl font-bold">{stat.number}</div>
                <div className="text-lg opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-container bg-gray-50">
        <h2 className="section-title">Our Values</h2>
        <p className="section-subtitle">
          The principles that guide everything we do
        </p>
        <div className="grid-2">
          {values.map((value, index) => (
            <Card key={index} className="card-hover border-0 shadow-xl">
              <CardContent className="p-8">
                <div className="mb-4">{value.icon}</div>
                <h3 className="text-2xl font-light tracking-wide mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-container">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title">Our Mission</h2>
          <Card className="border-0 shadow-xl">
            <CardContent className="p-12">
              <div className="space-y-6">
                <p className="text-xl text-gray-700 leading-relaxed">
                  To empower individuals through exceptional beauty services, creating transformative experiences that boost confidence, celebrate uniqueness, and inspire self-love. We are committed to:
                </p>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-amber-700 flex-shrink-0 mt-1" />
                    <p className="text-gray-700">Providing world-class beauty services with uncompromising quality</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-amber-700 flex-shrink-0 mt-1" />
                    <p className="text-gray-700">Creating a welcoming, inclusive environment for everyone</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-amber-700 flex-shrink-0 mt-1" />
                    <p className="text-gray-700">Continuously innovating and staying ahead of beauty trends</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-amber-700 flex-shrink-0 mt-1" />
                    <p className="text-gray-700">Building lasting relationships based on trust and exceptional service</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Team Preview */}
      <section className="section-container bg-gray-50">
        <h2 className="section-title">Meet Our Team</h2>
        <p className="section-subtitle">
          Talented professionals passionate about your beauty
        </p>
        <div className="grid-3">
          {[1, 2, 3].map((item) => (
            <Card key={item} className="card-hover overflow-hidden border-0 shadow-xl">
              <div className="h-80 overflow-hidden">
                <img
                  src={`https://images.unsplash.com/photo-1746723378067-83a345ff3160?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODR8MHwxfHNlYXJjaHwzfHxiZWF1dHklMjBzYWxvbiUyMGludGVyaW9yfGVufDB8fHx8MTc2OTU0MzkxMHww&ixlib=rb-4.1.0&q=85`}
                  alt="Team member"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
              <CardContent className="p-6 text-center">
                <h3 className="text-xl font-light tracking-wide mb-1">Professional Stylist</h3>
                <p className="text-gray-600 text-sm mb-2">Senior Hair Specialist</p>
                <p className="text-gray-500 text-sm">10+ years of experience in hair styling and color</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
