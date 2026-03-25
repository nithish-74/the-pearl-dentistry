"use client";
import React from 'react';
import { Activity, Scissors, Shield, Clipboard } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/card';
import { services, images } from './utils/mock';

const iconMap: Record<string, React.ElementType> = {
  activity: Activity,
  scissors: Scissors,
  shield: Shield,
  clipboard: Clipboard
};

export const Services = () => {
  return (
    <section id="services" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">
            Our <span className="text-blue-600">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive dental care tailored to your needs, delivered with precision and compassion
          </p>
        </div>

        {/* Services Grid */}
        <div className="space-y-12">
          {services.map((category) => (
            <div key={category.id}>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="w-2 h-8 bg-blue-600 rounded-full mr-4"></span>
                {category.category}
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                {category.items.map((service, index) => {
                  const IconComponent = iconMap[service.icon];
                  return (
                    <Card 
                      key={index}
                      className="group hover:shadow-xl transition-all duration-300 border-gray-200 hover:border-blue-300 bg-white"
                    >
                      <CardHeader>
                        <div className="flex items-start space-x-4">
                          <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 transition-colors duration-300">
                            <IconComponent className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors duration-300" />
                          </div>
                          <div className="flex-1">
                            <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                              {service.name}
                            </CardTitle>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-base text-gray-600 leading-relaxed">
                          {service.description}
                        </CardDescription>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Service Images */}
        <div className="grid md:grid-cols-2 gap-6 mt-16">
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <img 
              src={images.dentalTools} 
              alt="Modern Dental Equipment" 
              className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <img 
              src={images.dentalChair} 
              alt="Dental Treatment Room" 
              className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center bg-blue-50 rounded-2xl p-8 sm:p-12">
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            Need a Consultation?
          </h3>
          <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
            We're here to help you achieve your best smile. Book an appointment or visit us for expert dental care.
          </p>
          <button 
            onClick={() => {
              const contactSection = document.getElementById('contact');
              contactSection?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
          >
            Book Appointment
          </button>
        </div>
      </div>
    </section>
  );
};
