"use client";
import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from 'lucide-react';

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';
import { clinicInfo, submitAppointment } from './utils/mock';

export const ContactLocation = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response: any = await submitAppointment(formData);
      if (response.success) {
        toast.success(response.message);
        setFormData({ name: '', phone: '', email: '', message: '' });
      }
    } catch (error) {
      toast.error('Something went wrong. Please call us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactMethods = [
    {
      icon: Phone,
      title: 'Phone',
      value: clinicInfo.phone,
      action: () => window.location.href = `tel:${clinicInfo.phone}`,
      actionLabel: 'Call Now',
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      value: 'Chat with us',
      action: () => window.open(`https://wa.me/${clinicInfo.whatsapp}`, '_blank'),
      actionLabel: 'Open Chat',
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Get Directions',
      action: () => window.open(clinicInfo.mapUrl, '_blank'),
      actionLabel: 'View Map',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      icon: Clock,
      title: 'Hours',
      value: clinicInfo.hours,
      action: null,
      actionLabel: null,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">
            Visit <span className="text-blue-600">Our Clinic</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're here to help. Reach out today for expert dental care in Tirupati.
          </p>
        </div>

        {/* Contact Methods Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactMethods.map((method, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300 border-gray-200">
              <CardContent className="p-6 text-center space-y-4">
                <div className={`w-14 h-14 ${method.bgColor} rounded-full flex items-center justify-center mx-auto`}>
                  <method.icon className={`w-7 h-7 ${method.color}`} />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 mb-1">{method.title}</div>
                  <div className="text-sm text-gray-600">{method.value}</div>
                </div>
                {method.action && (
                  <Button 
                    onClick={method.action}
                    variant="outline"
                    size="sm"
                    className="w-full border-gray-300 hover:bg-gray-50"
                  >
                    {method.actionLabel}
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Appointment Form */}
          <Card className="shadow-xl border-gray-200">
            <CardHeader className="bg-blue-50 border-b border-blue-100">
              <CardTitle className="text-2xl font-bold text-gray-900">
                Book an Appointment
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    className="w-full"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email (Optional)
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    Message / Concern
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your dental concern..."
                    rows={4}
                    className="w-full resize-none"
                  />
                </div>

                <Button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  {isSubmitting ? (
                    'Submitting...'
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Submit Request
                    </>
                  )}
                </Button>

                <p className="text-sm text-gray-500 text-center">
                  We'll contact you within 24 hours to confirm your appointment
                </p>
              </form>
            </CardContent>
          </Card>

          {/* Map and Address */}
          <div className="space-y-6">
            {/* Map */}
            <Card className="shadow-xl border-gray-200 overflow-hidden">
              <div className="h-80">
                <iframe
                  src={clinicInfo.embedMapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true as any}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="The Pearl Dentistry Location"
                ></iframe>
              </div>
            </Card>

            {/* Address Details */}
            <Card className="shadow-xl border-gray-200">
              <CardContent className="p-8 space-y-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-gray-900 mb-2">Our Address</div>
                    <p className="text-gray-600 leading-relaxed">
                      {clinicInfo.address}
                    </p>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <div className="flex items-center space-x-4">
                    <InstagramIcon className="w-6 h-6 text-pink-600" />
                    <div>
                      <div className="font-semibold text-gray-900 mb-1">Follow Us</div>
                      <button 
                        onClick={() => window.open(clinicInfo.instagram, '_blank')}
                        className="text-blue-600 hover:text-blue-700 font-medium underline underline-offset-2"
                      >
                        @thepearldentistry
                      </button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
