import Image from 'next/image';
import Link from 'next/link';
import { PhoneCall, MapPin, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative bg-pearl-50 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3">
        <div className="w-[800px] h-[800px] rounded-full bg-pearl-100/50 blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative pt-16 pb-24 lg:pt-24 lg:pb-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pearl-100 text-pearl-800 text-sm font-semibold mb-6">
              <span className="flex text-amber-500">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
              </span>
              <span>4.9/5 Rating in Tirupati</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-pearl-900 tracking-tight mb-6 leading-[1.1]">
              Modern Dentistry for a <span className="text-pearl-600">Brighter Smile</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-lg leading-relaxed">
              Experience painless, high-quality dental care with advanced technology. Your comfort and smile are our top priorities.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="tel:+919876543210" 
                className="inline-flex justify-center items-center gap-2 bg-pearl-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-pearl-800 transition-all shadow-lg hover:shadow-xl text-lg"
              >
                <PhoneCall className="w-5 h-5" />
                Call Now
              </Link>
              
              <Link 
                href="#location" 
                className="inline-flex justify-center items-center gap-2 bg-white text-pearl-900 border-2 border-pearl-100 px-8 py-4 rounded-full font-semibold hover:border-pearl-600 hover:text-pearl-600 transition-all text-lg shadow-sm"
              >
                <MapPin className="w-5 h-5" />
                Get Directions
              </Link>
            </div>
            
            {/* Quick stats / Features below CTA */}
            <div className="mt-10 grid grid-cols-2 gap-4 pt-8 border-t border-gray-200/60">
              <div className="flex flex-col">
                <span className="text-3xl font-extrabold text-pearl-900">50+</span>
                <span className="text-sm font-medium text-gray-500">5-Star Reviews</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-extrabold text-pearl-900">3+</span>
                <span className="text-sm font-medium text-gray-500">Years Experience</span>
              </div>
            </div>
          </div>
          
          {/* Image Content */}
          <div className="relative lg:h-[600px] h-[400px] rounded-3xl overflow-hidden shadow-2xl bg-pearl-100 border border-pearl-200">
            <Image 
              src="/images/interior-1.png" 
              alt="The Pearl Dentistry Clinic Interior" 
              fill 
              className="object-cover"
              priority
            />
          </div>
          
        </div>
      </div>
    </section>
  );
}
