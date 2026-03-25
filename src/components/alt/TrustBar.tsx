"use client";
import React from 'react';
import { Star, Users, Award, Clock } from 'lucide-react';
import { clinicInfo } from './utils/mock';

export const TrustBar = () => {
  const trustMetrics = [
    {
      icon: Star,
      value: `${clinicInfo.rating}★`,
      label: '50+ 5-Star Reviews',
      color: 'text-yellow-500'
    },
    {
      icon: Award,
      value: `${clinicInfo.yearsInBusiness}+ Years`,
      label: 'Serving Tirupati',
      color: 'text-blue-600'
    },
    {
      icon: Users,
      value: '500+',
      label: 'Patients Treated',
      color: 'text-green-600'
    },
    {
      icon: Clock,
      value: 'Same Day',
      label: 'Appointments Available',
      color: 'text-purple-600'
    }
  ];

  return (
    <section className="py-12 bg-white border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {trustMetrics.map((metric, index) => (
            <div 
              key={index}
              className="flex flex-col items-center text-center space-y-3 p-4 rounded-xl hover:bg-gray-50 transition-colors duration-200"
            >
              <div className={`w-14 h-14 ${metric.color.replace('text-', 'bg-').replace('600', '100').replace('500', '100')} rounded-full flex items-center justify-center`}>
                <metric.icon className={`w-7 h-7 ${metric.color}`} />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-gray-900">{metric.value}</div>
                <div className="text-sm sm:text-base text-gray-600 mt-1">{metric.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
