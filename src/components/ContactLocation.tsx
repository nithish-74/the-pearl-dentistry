import Image from 'next/image';
import { MapPin, Phone, Clock } from 'lucide-react';

export default function ContactLocation() {
  return (
    <section id="contact" className="py-24 bg-pearl-50 border-t border-pearl-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-pearl-900 mb-4">Visit Our Clinic</h2>
          <p className="text-lg text-gray-600">We are conveniently located in the heart of Tirupati. Book your appointment today.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 bg-white rounded-3xl shadow-xl overflow-hidden flex">
          
          {/* Contact Details */}
          <div className="p-8 lg:p-12 lg:pr-8">
            <h3 className="text-2xl font-bold text-pearl-900 mb-8">Get In Touch</h3>
            
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-pearl-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-pearl-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Phone & WhatsApp</h4>
                  <p className="text-gray-600 mb-2">+91 98765 43210</p>
                  <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="text-pearl-600 font-medium hover:text-pearl-800 transition-colors inline-flex items-center gap-1 text-sm bg-pearl-50 px-3 py-1 rounded-full">
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-pearl-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-pearl-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Location</h4>
                  <p className="text-gray-600 leading-relaxed">123 Pearl Street, Near Main Circle,<br/>Tirupati, Andhra Pradesh 517501</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-pearl-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-pearl-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Operating Hours</h4>
                  <p className="text-gray-600">Monday - Saturday: 9:00 AM - 8:00 PM</p>
                  <p className="text-gray-500 text-sm mt-1">Sunday: By Appointment Only</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Clinic Exterior */}
          <div className="bg-pearl-100 min-h-[400px] lg:min-h-full relative overflow-hidden">
             <Image 
               src="/images/exterior.png" 
               alt="The Pearl Dentistry Clinic Exterior" 
               fill 
               className="object-cover"
             />
          </div>
          
        </div>
      </div>
    </section>
  );
}
