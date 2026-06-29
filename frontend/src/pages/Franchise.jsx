import React from 'react';
import { Building2, TrendingUp, MapPin, Users, DollarSign, CheckCircle, FileText, Phone } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Link } from 'react-router-dom';

const Franchise = () => {
  const advantages = [
    {
      icon: <Building2 className="w-10 h-10 text-amber-700" />,
      title: 'Proven Business Model',
      description: 'Tested and refined operations with a track record of success',
    },
    {
      icon: <TrendingUp className="w-10 h-10 text-amber-800" />,
      title: 'Strong ROI',
      description: 'Average 35% profit margins with 18-month break-even period',
    },
    {
      icon: <MapPin className="w-10 h-10 text-amber-700" />,
      title: 'Territory Protection',
      description: 'Exclusive geographic rights to minimize competition',
    },
    {
      icon: <Users className="w-10 h-10 text-amber-800" />,
      title: 'Marketing Support',
      description: 'National and local marketing campaigns to drive customers',
    },
  ];

  const requirements = [
    'Minimum liquid capital of $100,000',
    'Net worth of at least $300,000',
    'Passion for beauty and customer service',
    'Business management experience (preferred)',
    'Commitment to brand standards',
    'Available for 2-8 week training program',
  ];

  const included = [
    'Complete business setup assistance',
    'Site selection and lease negotiation',
    'Salon design and layout planning',
    'Equipment and product sourcing',
    'Comprehensive training program',
    'Marketing and branding materials',
    'Ongoing operational support',
    'Technology and booking systems',
    'Quality control standards',
    'Staff recruitment guidance',
  ];

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section
        className="relative h-72 sm:h-96 flex items-center justify-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1626383137804-ff908d2753a2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODR8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBzYWxvbiUyMGludGVyaW9yfGVufDB8fHx8MTc2OTU0MzkxMHww&ixlib=rb-4.1.0&q=85')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center text-white px-4">
          <Building2 className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4" />
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4" style={{ fontFamily: 'TrajanPro, serif' }}>Franchise Opportunities</h1>
          <p className="text-sm sm:text-base md:text-xl max-w-2xl mx-auto" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Join the fastest-growing beauty salon franchise and build a profitable business
          </p>
        </div>
      </section>

      {/* Team Image */}
      <section className="py-12 bg-white">
        <div className="text-center px-4">
          <div className="inline-block">
            <div className="w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 mx-auto rounded-full overflow-hidden shadow-lg">
              <img 
                src="https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/nn9rfyk0_IMG-20260629-WA0044.jpg" 
                alt="LOCA Franchise Team" 
                className="w-full h-full object-cover"
                style={{ aspectRatio: '1/1', objectPosition: '50% 25%' }}
              />
            </div>
            <p className="mt-4 text-stone-700 text-sm sm:text-base font-medium" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              The LOCA Team
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="section-container">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title">Franchise Overview</h2>
          <div className="space-y-6 text-lg text-gray-700 leading-relaxed text-center">
            <p>
Are you a hard worker, bubbling with enthusiasm, dreaming of becoming a business owner in this stylish, fashion-forward world? Join the LOCA fam and become a leader in all things beauty, love, and luxury! 

LOCA has evolved into a respected salon brand with all the systems and tools in place to help you succeed in creating the next hot LOCA salon. By offering impeccable services, our salons have built a reputation for excellent customer service and impressive value for money - and we have all the tools you need to run a thriving LOCA salon yourself. 

LOCA franchises come with a complete setup and supply of in-house products by LOCA Professional  — all superior quality gel polishes and tools that help curb operational costs, as well as saves time and effort of sourcing the right, top grade brands. 

            </p>
            <p>
So if youre passionate about our brand and would like to talk more about franchise opportunities with us, send us an email with a little information about yourself and your ideas to hello@loca.com
            </p>
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="section-container bg-gray-50">
        <h2 className="section-title">Franchise Advantages</h2>
        <p className="section-subtitle">
          Why Loca Beauty Spot is the right franchise choice
        </p>
        <div className="grid-2">
          {advantages.map((advantage, index) => (
            <Card key={index} className="card-hover border-0 shadow-xl">
              <CardContent className="p-8">
                <div className="mb-4">{advantage.icon}</div>
                <h3 className="text-2xl font-light tracking-wide mb-3">{advantage.title}</h3>
                <p className="text-gray-600">{advantage.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Investment Details */}
      <section className="section-container">
        <h2 className="section-title">Investment Details</h2>
        <div className="max-w-5xl mx-auto">
          <Card className="border-0 shadow-xl">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-light tracking-wide mb-6 flex items-center">
                    <DollarSign className="w-8 h-8 text-amber-700 mr-2" />
                    Financial Requirements
                  </h3>
                  <div className="space-y-4">
                    {requirements.map((req, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                        <span className="text-gray-700">{req}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-light tracking-wide mb-6 flex items-center">
                    <FileText className="w-8 h-8 text-amber-800 mr-2" />
                    What's Included
                  </h3>
                  <div className="space-y-4">
                    {included.slice(0, 6).map((item, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                        <span className="text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Cost Breakdown */}
      <section className="section-container bg-gray-50">
        <h2 className="section-title">Investment Breakdown</h2>
        <div className="max-w-4xl mx-auto">
          <Card className="border-0 shadow-xl">
            <CardContent className="p-4 sm:p-8">
              <div className="space-y-3 sm:space-y-4">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-3 sm:py-4 border-b gap-1">
                  <span className="font-light tracking-wide text-sm sm:text-lg">Initial Franchise Fee</span>
                  <span className="text-base sm:text-xl font-light tracking-wide text-amber-700">$45,000</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-3 sm:py-4 border-b gap-1">
                  <span className="font-light tracking-wide text-sm sm:text-lg">Equipment & Furniture</span>
                  <span className="text-base sm:text-xl font-light tracking-wide text-amber-700">$80,000 - $120,000</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-3 sm:py-4 border-b gap-1">
                  <span className="font-light tracking-wide text-sm sm:text-lg">Leasehold Improvements</span>
                  <span className="text-base sm:text-xl font-light tracking-wide text-amber-700">$60,000 - $90,000</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-3 sm:py-4 border-b gap-1">
                  <span className="font-light tracking-wide text-sm sm:text-lg">Initial Inventory</span>
                  <span className="text-base sm:text-xl font-light tracking-wide text-amber-700">$20,000 - $30,000</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-3 sm:py-4 border-b gap-1">
                  <span className="font-light tracking-wide text-sm sm:text-lg">Working Capital</span>
                  <span className="text-base sm:text-xl font-light tracking-wide text-amber-700">$25,000 - $40,000</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-4 sm:py-6 bg-gradient-to-r from-amber-50 to-amber-50 -mx-4 sm:-mx-8 px-4 sm:px-8 mt-4 gap-2">
                  <span className="font-bold text-base sm:text-xl">Total Investment Range</span>
                  <span className="text-lg sm:text-2xl font-light tracking-wide bg-gradient-to-r from-amber-700 to-amber-600 bg-clip-text text-transparent">
                    $230,000 - $325,000
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Application Form */}
      <section className="section-container">
        <h2 className="section-title">Request Franchise Information</h2>
        <p className="section-subtitle">
          Fill out the form below and our franchise team will contact you
        </p>
        <Card className="max-w-3xl mx-auto border-0 shadow-xl">
          <CardContent className="p-8">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input id="firstName" placeholder="John" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input id="lastName" placeholder="Doe" required />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input id="email" type="email" placeholder="john@example.com" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input id="phone" type="tel" placeholder="(555) 123-4567" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Preferred Location</Label>
                <Input id="location" placeholder="City, State" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="capital">Available Capital</Label>
                <Input id="capital" placeholder="$100,000" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="experience">Business Experience</Label>
                <Textarea id="experience" placeholder="Tell us about your business background..." rows={4} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Additional Information</Label>
                <Textarea id="message" placeholder="Any questions or comments..." rows={4} />
              </div>
              <Button
                type="submit"
                size="lg"
                className="w-full bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-800 hover:to-amber-700"
              >
                Submit Application
              </Button>
            </form>
          </CardContent>
        </Card>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-amber-700 to-amber-600 py-12 sm:py-20">
        <div className="max-w-4xl mx-auto text-center px-4 text-white">
          <Phone className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 sm:mb-4">Have Questions?</h2>
          <p className="text-base sm:text-xl mb-6 sm:mb-8 opacity-90">
            Our franchise development team is ready to answer all your questions
          </p>
          <div className="space-y-3">
            <p className="text-lg sm:text-2xl font-light tracking-wide">Call us: +1 (555) 123-4567</p>
            <p className="text-base sm:text-xl break-words">Email: franchise@locabeautyspot.com</p>
          </div>
          <div className="mt-6 sm:mt-8">
            <Link to="/contact">
              <Button size="lg" className="bg-white text-amber-700 hover:bg-gray-100">
                Contact Our Team
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Franchise;
