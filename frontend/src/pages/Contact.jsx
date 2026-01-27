import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, MessageSquare } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { useToast } from '../hooks/use-toast';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: 'Message Sent!',
      description: 'Thank you for contacting us. We will get back to you soon.',
    });
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
  };

  const contactInfo = [
    {
      icon: <Phone className="w-8 h-8 text-stone-600" />,
      title: 'Phone',
      details: ['+1 (555) 123-4567', '+1 (555) 987-6543'],
      action: 'Call us anytime',
    },
    {
      icon: <Mail className="w-8 h-8 text-stone-600" />,
      title: 'Email',
      details: ['info@locabeautyspot.com', 'support@locabeautyspot.com'],
      action: 'Email us your queries',
    },
    {
      icon: <MapPin className="w-8 h-8 text-stone-600" />,
      title: 'Location',
      details: ['123 Beauty Street', 'Los Angeles, CA 90001'],
      action: 'Visit our salon',
    },
    {
      icon: <Clock className="w-8 h-8 text-stone-600" />,
      title: 'Working Hours',
      details: ['Mon - Fri: 9:00 AM - 8:00 PM', 'Sat - Sun: 10:00 AM - 6:00 PM'],
      action: 'Open 7 days a week',
    },
  ];

  return (
    <div className=\"page-container\">
      {/* Hero Section */}
      <section
        className=\"relative h-96 flex items-center justify-center\"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1746723378067-83a345ff3160?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODR8MHwxfHNlYXJjaHwzfHxiZWF1dHklMjBzYWxvbiUyMGludGVyaW9yfGVufDB8fHx8MTc2OTU0MzkxMHww&ixlib=rb-4.1.0&q=85')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className=\"absolute inset-0 bg-black/40\" />
        <div className=\"relative z-10 text-center text-white px-4\">
          <MessageSquare className=\"w-16 h-16 mx-auto mb-4\" />
          <h1 className=\"text-5xl md:text-6xl font-normal mb-4\" style={{ fontFamily: 'Playfair Display, serif' }}>Contact Us</h1>
          <p className=\"text-lg max-w-2xl mx-auto\" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Get in touch with us for appointments, inquiries, or just to say hello
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className=\"section-container bg-white\">
        <div className=\"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6\">
          {contactInfo.map((info, index) => (
            <Card key={index} className=\"card-hover border-0 shadow-sm rounded-3xl bg-stone-50\">
              <CardContent className=\"p-8 text-center\">
                <div className=\"flex justify-center mb-4 bg-stone-100 w-20 h-20 rounded-full items-center mx-auto\">{info.icon}</div>
                <h3 className=\"text-lg font-normal mb-3 text-stone-800\" style={{ fontFamily: 'Playfair Display, serif' }}>{info.title}</h3>
                {info.details.map((detail, idx) => (
                  <p key={idx} className=\"text-stone-600 text-sm mb-1\" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {detail}
                  </p>
                ))}
                <p className=\"text-stone-500 text-sm mt-3 font-medium\" style={{ fontFamily: 'Montserrat, sans-serif' }}>{info.action}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Contact Form & Map Section */}
      <section className=\"section-container bg-stone-50\">
        <div className=\"grid lg:grid-cols-2 gap-12\">
          {/* Contact Form */}
          <div>
            <h2 className=\"text-3xl font-normal mb-4 text-stone-800\" style={{ fontFamily: 'Playfair Display, serif' }}>Send Us a Message</h2>
            <p className=\"text-stone-600 mb-8\" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Fill out the form below and our team will get back to you within 24 hours
            </p>
            <Card className=\"border-0 shadow-sm rounded-3xl bg-white\">
              <CardContent className=\"p-8\">
                <form onSubmit={handleSubmit} className=\"space-y-6\">
                  <div className=\"space-y-2\">
                    <Label htmlFor=\"name\" style={{ fontFamily: 'Montserrat, sans-serif' }}>Full Name *</Label>
                    <Input
                      id=\"name\"
                      placeholder=\"John Doe\"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className=\"rounded-full\"
                      style={{ fontFamily: 'Montserrat, sans-serif' }}
                    />
                  </div>
                  <div className=\"space-y-2\">
                    <Label htmlFor=\"email\" style={{ fontFamily: 'Montserrat, sans-serif' }}>Email Address *</Label>
                    <Input
                      id=\"email\"
                      type=\"email\"
                      placeholder=\"john@example.com\"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className=\"rounded-full\"
                      style={{ fontFamily: 'Montserrat, sans-serif' }}
                    />
                  </div>
                  <div className=\"space-y-2\">
                    <Label htmlFor=\"phone\" style={{ fontFamily: 'Montserrat, sans-serif' }}>Phone Number</Label>
                    <Input
                      id=\"phone\"
                      type=\"tel\"
                      placeholder=\"(555) 123-4567\"
                      value={formData.phone}
                      onChange={handleChange}
                      className=\"rounded-full\"
                      style={{ fontFamily: 'Montserrat, sans-serif' }}
                    />
                  </div>
                  <div className=\"space-y-2\">
                    <Label htmlFor=\"subject\" style={{ fontFamily: 'Montserrat, sans-serif' }}>Subject *</Label>
                    <Input
                      id=\"subject\"
                      placeholder=\"What is this regarding?\"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className=\"rounded-full\"
                      style={{ fontFamily: 'Montserrat, sans-serif' }}
                    />
                  </div>
                  <div className=\"space-y-2\">
                    <Label htmlFor=\"message\" style={{ fontFamily: 'Montserrat, sans-serif' }}>Message *</Label>
                    <Textarea
                      id=\"message\"
                      placeholder=\"Tell us more about your inquiry...\"
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className=\"rounded-3xl\"
                      style={{ fontFamily: 'Montserrat, sans-serif' }}
                    />
                  </div>
                  <Button
                    type=\"submit\"
                    size=\"lg\"
                    className=\"w-full bg-stone-700 hover:bg-stone-800 text-white rounded-full py-6 font-normal\"
                    style={{ fontFamily: 'Montserrat, sans-serif' }}
                  >
                    <Send className=\"w-5 h-5 mr-2\" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Map & Additional Info */}
          <div>
            <h2 className=\"text-3xl font-normal mb-4 text-stone-800\" style={{ fontFamily: 'Playfair Display, serif' }}>Visit Our Salon</h2>
            <p className=\"text-stone-600 mb-8\" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Experience luxury and professionalism at our beautiful salon location
            </p>
            
            {/* Map Placeholder */}
            <Card className=\"border-0 shadow-sm rounded-3xl mb-8 overflow-hidden\">
              <CardContent className=\"p-0\">
                <div className=\"h-80 bg-stone-200\">
                  <iframe
                    src=\"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.4889879297547!2d-118.24267842346582!3d34.05223597315448!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c75ddc27da13%3A0xe22fdf6f254608f4!2sLos%20Angeles%2C%20CA%2C%20USA!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s\"
                    width=\"100%\"
                    height=\"100%\"
                    style={{ border: 0 }}
                    allowFullScreen=\"\"
                    loading=\"lazy\"
                    referrerPolicy=\"no-referrer-when-downgrade\"
                    title=\"Salon Location\"
                  ></iframe>
                </div>
              </CardContent>
            </Card>

            {/* Quick Contact Card */}
            <Card className=\"border-0 shadow-sm rounded-3xl bg-white\">
              <CardContent className=\"p-8\">
                <h3 className=\"text-2xl font-normal mb-4 text-stone-800\" style={{ fontFamily: 'Playfair Display, serif' }}>Need Immediate Assistance?</h3>
                <p className=\"text-stone-600 mb-6\" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  For urgent inquiries or same-day appointments, please call us directly
                </p>
                <div className=\"space-y-4\">
                  <a
                    href=\"tel:+15551234567\"
                    className=\"flex items-center space-x-3 p-4 bg-stone-50 rounded-2xl hover:bg-stone-100 transition-colors\"
                  >
                    <Phone className=\"w-6 h-6 text-stone-600\" />
                    <div>
                      <div className=\"font-medium text-stone-800\" style={{ fontFamily: 'Montserrat, sans-serif' }}>Call Now</div>
                      <div className=\"text-sm text-stone-600\" style={{ fontFamily: 'Montserrat, sans-serif' }}>+1 (555) 123-4567</div>
                    </div>
                  </a>
                  <a
                    href=\"mailto:info@locabeautyspot.com\"
                    className=\"flex items-center space-x-3 p-4 bg-stone-50 rounded-2xl hover:bg-stone-100 transition-colors\"
                  >
                    <Mail className=\"w-6 h-6 text-stone-600\" />
                    <div>
                      <div className=\"font-medium text-stone-800\" style={{ fontFamily: 'Montserrat, sans-serif' }}>Email Us</div>
                      <div className=\"text-sm text-stone-600\" style={{ fontFamily: 'Montserrat, sans-serif' }}>info@locabeautyspot.com</div>
                    </div>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
