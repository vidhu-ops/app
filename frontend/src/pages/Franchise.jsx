import React from 'react';
import { Building2, TrendingUp, MapPin, Users, Award, CheckCircle, FileText, Phone, MessageCircle, Sparkles, Store, Palette } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Link } from 'react-router-dom';

const Franchise = () => {
  const whyChoose = [
    {
      icon: <Award className="w-10 h-10 text-amber-700" />,
      title: 'Established Brand Recognition',
      description: 'Benefit from a trusted and growing brand with a proven reputation for premium nail services.',
    },
    {
      icon: <Building2 className="w-10 h-10 text-amber-700" />,
      title: 'Proven Business Model',
      description: 'Operate using tested systems, SOPs, and processes designed for consistent profitability and service quality.',
    },
    {
      icon: <Users className="w-10 h-10 text-amber-700" />,
      title: 'Comprehensive Training & Support',
      description: 'Receive initial and ongoing training for salon operations, client service, technical skills, and business management.',
    },
    {
      icon: <Sparkles className="w-10 h-10 text-amber-700" />,
      title: 'Premium Service Portfolio',
      description: 'Offer high-demand services including nail extensions, luxury manicures, pedicures, nail art, chrome, cat eye, and bridal nails.',
    },
    {
      icon: <TrendingUp className="w-10 h-10 text-amber-700" />,
      title: 'Strong Social Media Presence',
      description: 'Leverage professionally curated marketing strategies and content that help attract and retain clients.',
    },
    {
      icon: <FileText className="w-10 h-10 text-amber-700" />,
      title: 'Operational SOPs & Quality Standards',
      description: 'Access detailed procedures that ensure a consistent luxury client experience across all locations.',
    },
  ];

  const financialRequirements = [
    'Franchise Fee: Starting at ₹4.5 Lakhs',
    'Salon Setup & Interiors: Based on location and salon size',
    'Equipment & Furniture Investment',
    'Initial Product & Retail Inventory',
    'Staff Recruitment & Training Costs',
    'Working Capital (recommended for the first 3–6 months)',
    'Local Marketing & Launch Budget',
  ];

  const included = [
    'Rights to operate under the Loca Nails brand',
    'Comprehensive Franchise Operations Manual',
    'Salon Setup & Layout Guidance',
    'Brand Standards & Interior Design Guidelines',
    'Initial Technical Training for Nail Artists',
    'Salon Operations & Management Training',
    'Recruitment & Team Building Support',
    'Launch Assistance & Opening Strategy',
    'Marketing & Social Media Guidelines',
    'Access to Approved Vendors & Product Recommendations',
    'Service SOPs for Nail Extensions, Nail Art, Manicures & Pedicures',
    'Hygiene & Sterilization Protocols',
    'Client Consultation & Retention Systems',
    'Ongoing Business Support & Performance Reviews',
    'Access to New Service Updates & Brand Developments',
  ];

  const whyPartner = [
    'Established premium nail salon brand',
    'Proven operating systems',
    'Strong focus on hygiene and quality',
    'High repeat customer business model',
    'Growing demand for luxury nail services',
    'Dedicated franchise support from launch to growth',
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
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4" style={{ fontFamily: 'TrajanPro, serif' }}>Franchise</h1>
          <p className="text-sm sm:text-base md:text-xl max-w-2xl mx-auto" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Build Your Own Luxury Nail Salon Franchise with LOCA
          </p>
        </div>
      </section>

      {/* Team Image */}
      <section className="py-10 sm:py-12 bg-white">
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
      <section className="section-container bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 sm:mb-8 text-stone-800 text-center" style={{ fontFamily: 'TrajanPro, serif' }}>
            Build Your Own Luxury Nail Salon Franchise with LOCA
          </h2>
          <div className="space-y-5 text-sm sm:text-base text-stone-700 leading-relaxed" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            <p>
              Founded in 2018 by Meetu Dubey, LOCA is a premium nail salon brand built on creativity, luxury experiences, and women-led entrepreneurship. Backed by Meetu's 15+ years of experience with iconic brands like Femina Miss India, Filmfare Awards, and The Times Group, LOCA has evolved into one of Pune's most loved nail and beauty destinations, known for trend-forward nail artistry, elevated customer experiences, and strong operational systems.
            </p>
            <p>
              Meaning "fun and crazy" in Spanish, LOCA represents the bold, confident, and expressive spirit of the modern woman. Every LOCA studio is thoughtfully designed to offer chic, luxurious, and Instagram-worthy beauty experiences where creativity meets comfort and self-expression.
            </p>
            <p>
              After successfully refining our salon operations, backend systems, training modules, and customer experience over the first 2 years of operations, LOCA proudly launched its first franchise at Magarpatta — creating a scalable and growth-focused franchise model designed for excellent ROI and long-term success.
            </p>
            <p>
              Today, LOCA offers franchise opportunities across India with flexible business formats ranging from compact 2-table nail studios and boutique nail bars to full-scale luxury nail salons and beauty destinations.
            </p>
            <p className="font-medium text-stone-800">Our complete turnkey franchise solutions include:</p>
            <ul className="list-disc pl-6 space-y-2 text-stone-700">
              <li>Salon setup consultation &amp; interior guidance</li>
              <li>Access to LOCA's exclusive nail product line</li>
              <li>Nail technicians, staff hiring &amp; professional training</li>
              <li>Business owner &amp; managerial training</li>
              <li>SOPs, backend operations &amp; inventory systems</li>
              <li>Branding, marketing &amp; retail support</li>
              <li>Ongoing franchise mentorship &amp; operational guidance</li>
            </ul>
            <p>
              Over the years, LOCA has successfully consulted and guided 20+ entrepreneurs in building their own nail salon brands and beauty businesses.
            </p>
            <p>
              What makes LOCA unique is our seamless integration of products, training, manpower, operations, branding, and business support — all under one ecosystem designed to help entrepreneurs build profitable, future-ready nail businesses with confidence.
            </p>
            <p className="text-base sm:text-lg font-medium text-stone-800 text-center pt-4">
              Join the LOCA family and create a premium nail salon brand powered by luxury, creativity, innovation, and expert support.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Section - Squares */}
      <section className="section-container bg-stone-50">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 sm:mb-8 text-stone-800 text-center" style={{ fontFamily: 'TrajanPro, serif' }}>
          Why Choose a Loca Nails Franchise?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-8 sm:mt-12 max-w-6xl mx-auto px-4 sm:px-6">
          {whyChoose.map((item, index) => (
            <Card key={index} className="border-0 shadow-md bg-white rounded-2xl hover:shadow-xl transition-shadow">
              <CardContent className="p-6 sm:p-8">
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-lg sm:text-xl font-bold mb-3 text-stone-800" style={{ fontFamily: 'TrajanPro, serif' }}>{item.title}</h3>
                <p className="text-sm text-stone-600 leading-relaxed" style={{ fontFamily: 'Montserrat, sans-serif' }}>{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Investment Details */}
      <section className="section-container bg-white">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-stone-800 text-center" style={{ fontFamily: 'TrajanPro, serif' }}>
          Investment Details
        </h2>
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-10">
            <p className="text-xl sm:text-2xl md:text-3xl font-bold text-amber-700 mb-2" style={{ fontFamily: 'TrajanPro, serif' }}>
              Franchise Fee: Starting from ₹4.5 Lakhs
            </p>
            <p className="text-sm sm:text-base text-stone-600 max-w-2xl mx-auto" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              The franchise fee provides access to the Loca Nails brand, business systems, training, and operational support required to launch and run a successful salon.
            </p>
          </div>

          <Card className="border-0 shadow-xl">
            <CardContent className="p-6 sm:p-8">
              <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 flex items-center text-stone-800" style={{ fontFamily: 'TrajanPro, serif' }}>
                    <Store className="w-6 h-6 sm:w-8 sm:h-8 text-amber-700 mr-2" />
                    Financial Requirements
                  </h3>
                  <div className="space-y-3 sm:space-y-4">
                    {financialRequirements.map((req, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm sm:text-base text-stone-700" style={{ fontFamily: 'Montserrat, sans-serif' }}>{req}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-stone-500 italic mt-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    Total investment may vary depending on city, salon size, and market conditions.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 flex items-center text-stone-800" style={{ fontFamily: 'TrajanPro, serif' }}>
                    <FileText className="w-6 h-6 sm:w-8 sm:h-8 text-amber-700 mr-2" />
                    What's Included
                  </h3>
                  <div className="space-y-3 sm:space-y-4 max-h-96 overflow-y-auto pr-2">
                    {included.map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm sm:text-base text-stone-700" style={{ fontFamily: 'Montserrat, sans-serif' }}>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Why Partner Section */}
      <section className="section-container bg-stone-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 sm:mb-8 text-stone-800 text-center" style={{ fontFamily: 'TrajanPro, serif' }}>
            Why Partner with Loca Nails?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {whyPartner.map((item, index) => (
              <div key={index} className="flex items-start gap-3 p-4 sm:p-5 bg-white rounded-2xl shadow-sm">
                <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-sm sm:text-base text-stone-700 font-medium" style={{ fontFamily: 'Montserrat, sans-serif' }}>{item}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-base sm:text-lg text-stone-800 font-medium mt-8 sm:mt-10" style={{ fontFamily: 'TrajanPro, serif' }}>
            Join Loca Nails and bring a premium, trend-driven nail experience to your city while building a scalable beauty business. 💅✨
          </p>
          <p className="text-xs sm:text-sm text-stone-500 italic text-center mt-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Investment figures are indicative and may vary based on location, salon size, and final franchise package selected.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-container bg-white">
        <div className="max-w-3xl mx-auto text-center px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 sm:mb-8 text-stone-800" style={{ fontFamily: 'TrajanPro, serif' }}>
            Get in Touch
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a
              href="tel:+919145316111"
              className="inline-flex items-center justify-center gap-2 bg-stone-800 text-white hover:bg-stone-700 text-sm sm:text-base px-6 sm:px-8 py-3 sm:py-4 rounded-full font-medium transition-all"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              <Phone className="w-4 h-4 sm:w-5 sm:h-5" /> Call — 9145316111
            </a>
            <a
              href="https://wa.me/919823622551"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-green-600 text-white hover:bg-green-700 text-sm sm:text-base px-6 sm:px-8 py-3 sm:py-4 rounded-full font-medium transition-all"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" /> WhatsApp — 9823622551
            </a>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="section-container bg-stone-50">
        <h2 className="text-3xl sm:text-4xl font-bold mb-3 sm:mb-4 text-stone-800 text-center" style={{ fontFamily: 'TrajanPro, serif' }}>
          Request Franchise Information
        </h2>
        <p className="text-center text-sm sm:text-base text-stone-600 mb-8 sm:mb-12 px-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Fill out the form below and our franchise team will contact you
        </p>
        <Card className="max-w-3xl mx-auto border-0 shadow-xl mx-4 sm:mx-auto">
          <CardContent className="p-6 sm:p-8">
            <form className="space-y-5 sm:space-y-6">
              <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input id="firstName" placeholder="Meetu" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input id="lastName" placeholder="Dubey" required />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input id="email" type="email" placeholder="you@example.com" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input id="phone" type="tel" placeholder="+91 91453 16111" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Preferred Location</Label>
                <Input id="location" placeholder="City, State" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="capital">Available Capital (₹)</Label>
                <Input id="capital" placeholder="₹4,50,000+" />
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
    </div>
  );
};

export default Franchise;
