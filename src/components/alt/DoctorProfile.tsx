"use client";
import React from 'react';
import { Award } from 'lucide-react';
import { doctorInfo } from './utils/mock';

export const DoctorProfile = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">
            Meet Our <span className="text-blue-600">Expert</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Led by an experienced professional dedicated to your oral health
          </p>
        </div>

        {/* Doctor Profile Card */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-blue-50 to-gray-50 rounded-3xl overflow-hidden shadow-xl">
            <div className="grid md:grid-cols-2 gap-0">
              {/* Image Section */}
              <div className="relative h-96 md:h-auto">
                <img 
                  src={doctorInfo.image} 
                  alt={doctorInfo.name}
                  className="w-full h-full object-cover"
                />
                {/* Accent Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent"></div>
              </div>

              {/* Content Section */}
              <div className="p-8 sm:p-12 flex flex-col justify-center space-y-6">
                {/* Qualification Badge */}
                <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm w-fit">
                  <Award className="w-5 h-5 text-blue-600" />
                  <span className="text-sm font-semibold text-gray-700">{doctorInfo.qualification}</span>
                </div>

                {/* Name & Title */}
                <div>
                  <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
                    {doctorInfo.name}
                  </h3>
                  <p className="text-xl text-blue-600 font-semibold">
                    {doctorInfo.title}
                  </p>
                </div>

                {/* Description */}
                <p className="text-lg text-gray-700 leading-relaxed">
                  {doctorInfo.specialization}
                </p>

                {/* Key Points */}
                <div className="space-y-3 pt-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-700">Known for clear explanations before every treatment</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-700">Specializes in minimizing treatment duration without compromising quality</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-700">Committed to patient comfort and anxiety-free dental experiences</p>
                  </div>
                </div>

                {/* CTA */}
                <div className="pt-4">
                  <button 
                    onClick={() => {
                      const contactSection = document.getElementById('contact');
                      contactSection?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
                  >
                    Book Consultation
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Statement */}
        <div className="mt-16 text-center max-w-3xl mx-auto">
          <p className="text-lg text-gray-600 leading-relaxed">
            Dr. Vinitha's approach combines technical excellence with genuine care, 
            ensuring every patient feels heard, understood, and confident in their treatment plan.
          </p>
        </div>
      </div>
    </section>
  );
};
