"use client";
import React from 'react';
import { Sparkles, MessageCircle, Zap, Heart } from 'lucide-react';
import { whyChooseUs, images } from './utils/mock';

const iconMap: Record<string, React.ElementType> = {
  sparkles: Sparkles,
  messageCircle: MessageCircle,
  zap: Zap,
  heart: Heart
};

export const WhyChooseUs = () => {
  return (
    <section id="why-choose-us" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">
            Why Choose <span className="text-blue-600">The Pearl Dentistry</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience the difference with our patient-first approach and commitment to excellence
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Features */}
          <div className="space-y-6">
            {whyChooseUs.map((feature: any) => {
              const IconComponent = iconMap[feature.icon];
              return (
                <div 
                  key={feature.id}
                  className="flex items-start space-x-4 p-6 rounded-xl hover:bg-blue-50 transition-all duration-300 group"
                >
                  <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 transition-colors duration-300">
                    <IconComponent className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right - Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src={images.clinicInterior1} 
                alt="Modern Clinic Interior" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Floating Stats Card */}
            <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-xl shadow-xl border border-gray-100 hidden lg:block">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">4.9★</div>
                <div className="text-sm text-gray-600">Patient Satisfaction</div>
              </div>
            </div>

            {/* Accent Elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-blue-100 rounded-full opacity-50 blur-2xl"></div>
            <div className="absolute -bottom-6 right-12 w-24 h-24 bg-blue-200 rounded-full opacity-40 blur-xl"></div>
          </div>
        </div>

        {/* Bottom Statement */}
        <div className="mt-20 bg-gradient-to-r from-blue-50 to-gray-50 rounded-2xl p-8 sm:p-12 text-center">
          <blockquote className="text-2xl sm:text-3xl font-semibold text-gray-900 italic">
            "Your comfort and confidence are our top priorities"
          </blockquote>
          <p className="mt-4 text-lg text-gray-600">
            — The Pearl Dentistry Team
          </p>
        </div>
      </div>
    </section>
  );
};
