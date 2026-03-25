"use client";
import React from 'react';
import { Phone, MapPin, Star } from 'lucide-react';
import { Button } from './ui/button';
import { clinicInfo, images } from './utils/mock';

export const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 bg-gradient-to-br from-blue-50 via-white to-gray-50">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgb(59 130 246) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Trust Badge */}
            <div className="inline-flex items-center space-x-2 bg-white px-4 py-2.5 rounded-full shadow-sm border border-blue-100">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-sm font-semibold text-gray-800">
                {clinicInfo.rating} from {clinicInfo.reviewCount}+ reviews
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Smile Confidently with{' '}
                <span className="text-blue-600">Expert Dental Care</span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
                High-quality, patient-centric dental treatments in the heart of Tirupati. 
                Experience precision care with clear communication and fewer sittings.
              </p>
            </div>

            {/* Location Badge */}
            <div className="flex items-start space-x-3 text-gray-700">
              <MapPin className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
              <span className="text-base">Tirupati, Andhra Pradesh • {clinicInfo.yearsInBusiness}+ years of trusted service</span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                onClick={() => window.location.href = `tel:${clinicInfo.phone}`}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now: {clinicInfo.phone}
              </Button>
              <Button 
                onClick={() => window.open(clinicInfo.mapUrl, '_blank')}
                variant="outline"
                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-6 rounded-xl text-lg font-semibold transition-all duration-200"
              >
                <MapPin className="w-5 h-5 mr-2" />
                Get Directions
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-gray-200">
              <div className="text-center sm:text-left">
                <div className="text-3xl font-bold text-blue-600">{clinicInfo.reviewCount}+</div>
                <div className="text-sm text-gray-600 mt-1">Happy Patients</div>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-3xl font-bold text-blue-600">{clinicInfo.yearsInBusiness}+</div>
                <div className="text-sm text-gray-600 mt-1">Years Experience</div>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-3xl font-bold text-blue-600">{clinicInfo.rating}</div>
                <div className="text-sm text-gray-600 mt-1">Star Rating</div>
              </div>
            </div>
          </div>

          {/* Right Image Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {/* Main Image */}
              <div className="col-span-2 rounded-2xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-300">
                <img 
                  src={images.clinicInterior2} 
                  alt="Modern Dental Clinic Interior" 
                  className="w-full h-80 object-cover"
                />
              </div>
              {/* Secondary Images */}
              <div className="rounded-xl overflow-hidden shadow-lg transform hover:scale-[1.02] transition-transform duration-300">
                <img 
                  src={images.clinicInterior1} 
                  alt="Clinic Reception" 
                  className="w-full h-48 object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden shadow-lg transform hover:scale-[1.02] transition-transform duration-300">
                <img 
                  src={images.heroClinic} 
                  alt="Dental Equipment" 
                  className="w-full h-48 object-cover"
                />
              </div>
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100 hidden lg:block">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Phone className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-600">Quick Appointments</div>
                  <div className="font-semibold text-gray-900">Available Today</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
