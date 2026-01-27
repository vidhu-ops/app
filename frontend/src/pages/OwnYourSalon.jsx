import React from 'react';
import { Store, TrendingUp, Users, Award, CheckCircle, DollarSign, Briefcase, Target } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';

const OwnYourSalon = () => {
  const benefits = [
    {
      icon: <Store className="w-12 h-12 text-amber-700" />,
      title: 'Established Brand',
      description: 'Join a recognized and trusted beauty salon brand with proven success',
    },
    {
      icon: <TrendingUp className="w-12 h-12 text-amber-800" />,
      title: 'Business Growth',
      description: 'Access to proven business models and strategies for rapid growth',
    },
    {
      icon: <Users className="w-12 h-12 text-amber-700" />,
      title: 'Training & Support',
      description: 'Comprehensive training programs and ongoing operational support',
    },
    {
      icon: <Award className="w-12 h-12 text-amber-800" />,
      title: 'Quality Standards',
      description: 'Maintain excellence with our proven quality control systems',
    },
  ];

  const packages = [
    {
      name: 'Starter Package',
      price: '$75,000',
      features: [
        'Complete salon setup guidance',
        '2-week intensive training',
        'Basic equipment package',
        'Marketing materials',
        '6 months support',
        'Brand licensing',
      ],
    },
    {
      name: 'Professional Package',
      price: '$150,000',
      popular: true,
      features: [
        'Premium salon setup',
        '4-week comprehensive training',
        'Advanced equipment package',
        'Complete marketing campaign',
        '12 months premium support',
        'Exclusive territory rights',
        'Staff training program',
        'Digital presence setup',
      ],
    },
    {
      name: 'Elite Package',
      price: '$250,000',
      features: [
        'Luxury salon complete setup',
        '8-week executive training',
        'Premium equipment & furniture',
        'Full-scale marketing strategy',
        '24 months VIP support',
        'Multi-location rights',
        'Complete staff recruitment',
        'Technology integration',
        'Ongoing business consulting',
      ],
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Submit Application',
      description: 'Fill out our franchise application form with your details and business goals',
    },
    {
      number: '02',
      title: 'Initial Consultation',
      description: 'Meet with our team to discuss your vision and explore opportunities',
    },
    {
      number: '03',
      title: 'Business Planning',
      description: 'Work with our experts to develop your customized business plan',
    },
    {
      number: '04',
      title: 'Training & Setup',
      description: 'Complete comprehensive training and set up your salon with our guidance',
    },
    {
      number: '05',
      title: 'Grand Opening',
      description: 'Launch your salon with our full marketing and operational support',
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
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center text-white px-4">
          <Store className="w-16 h-16 mx-auto mb-4" />
          <h1 className="text-5xl font-bold mb-4">Own Your Salon</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Turn your passion for beauty into a thriving business with Loca Beauty Spot
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-container">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="section-title">Your Dream Salon Awaits</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Are you passionate about beauty and ready to be your own boss? Loca Beauty Spot offers you the opportunity to own and operate your own premium beauty salon with the backing of an established, trusted brand. We provide everything you need to succeed—from comprehensive training to ongoing support, proven business systems to marketing expertise.
          </p>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-container bg-gray-50">
        <h2 className="section-title">Why Partner With Us</h2>
        <p className="section-subtitle">
          Join a winning team and build your beauty empire
        </p>
        <div className="grid-2">
          {benefits.map((benefit, index) => (
            <Card key={index} className="card-hover border-0 shadow-xl">
              <CardContent className="p-8">
                <div className="mb-4">{benefit.icon}</div>
                <h3 className="text-2xl font-light tracking-wide mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Packages Section */}
      <section className="section-container">
        <h2 className="section-title">Investment Packages</h2>
        <p className="section-subtitle">
          Choose the package that fits your business goals
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {packages.map((pkg, index) => (
            <Card
              key={index}
              className={`card-hover border-0 shadow-xl ${
                pkg.popular ? 'ring-2 ring-amber-700 relative' : ''
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-700 to-amber-600 text-white px-6 py-2 rounded-full text-sm font-bold">
                  Most Popular
                </div>
              )}
              <CardContent className="p-8">
                <h3 className="text-2xl font-light tracking-wide mb-2">{pkg.name}</h3>
                <div className="text-4xl font-bold text-amber-700 mb-6">{pkg.price}</div>
                <div className="space-y-3 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start space-x-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                <Button
                  className={`w-full ${
                    pkg.popular
                      ? 'bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-800 hover:to-amber-700'
                      : 'bg-gray-900 hover:bg-gray-800'
                  }`}
                >
                  Get Started
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="section-container bg-gray-50">
        <h2 className="section-title">How It Works</h2>
        <p className="section-subtitle">
          Your journey from application to grand opening
        </p>
        <div className="max-w-4xl mx-auto mt-12 space-y-8">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-6 group">
              <div className="flex-shrink-0">
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-amber-700 to-amber-600 text-white flex items-center justify-center text-2xl font-light tracking-wide group-hover:scale-110 transition-transform">
                  {step.number}
                </div>
              </div>
              <div className="flex-1 pt-2">
                <h3 className="text-2xl font-light tracking-wide mb-2">{step.title}</h3>
                <p className="text-gray-600 text-lg">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-r from-amber-700 to-amber-600 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <DollarSign className="w-12 h-12 mx-auto mb-2" />
              <div className="text-4xl font-bold mb-1">$250K+</div>
              <div className="text-sm opacity-90">Average Annual Revenue</div>
            </div>
            <div>
              <Store className="w-12 h-12 mx-auto mb-2" />
              <div className="text-4xl font-bold mb-1">50+</div>
              <div className="text-sm opacity-90">Successful Locations</div>
            </div>
            <div>
              <Users className="w-12 h-12 mx-auto mb-2" />
              <div className="text-4xl font-bold mb-1">95%</div>
              <div className="text-sm opacity-90">Owner Satisfaction</div>
            </div>
            <div>
              <Target className="w-12 h-12 mx-auto mb-2" />
              <div className="text-4xl font-bold mb-1">18 Months</div>
              <div className="text-sm opacity-90">Average Break-Even</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-container">
        <Card className="border-0 shadow-2xl bg-gradient-to-br from-gray-50 to-white">
          <CardContent className="p-12 text-center">
            <Briefcase className="w-16 h-16 mx-auto mb-6 text-amber-700" />
            <h2 className="text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Take the first step towards owning your own beauty salon. Our team is ready to guide you through the process.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/franchise">
                <Button size="lg" className="bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-800 hover:to-amber-700 text-lg px-8">
                  View Franchise Details
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  Contact Us Today
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default OwnYourSalon;
