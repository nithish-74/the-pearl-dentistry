import { Shield, Sparkles, Activity, PlusCircle, CheckCircle2 } from 'lucide-react';

const generalServices = [
  { name: 'Routine Checkups', description: 'Comprehensive exams and professional cleanings.' },
  { name: 'Fillings & Restorations', description: 'Tooth-colored fillings to restore your smile.' },
  { name: 'Root Canal Therapy', description: 'Painless treatment to save infected teeth.' },
];

const specializedServices = [
  { name: 'Dental Implants', description: 'Permanent solutions for missing teeth.' },
  { name: 'Cosmetic Dentistry', description: 'Veneers, teeth whitening, and smile design.' },
  { name: 'Orthodontics', description: 'Clear aligners and traditional braces for a perfect bite.' },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-pearl-900 mb-4">Comprehensive Dental Care</h2>
          <p className="text-lg text-gray-600 bg-white">We offer a wide range of services to meet the dental needs of your entire family under one roof.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {/* General Dentistry */}
          <div className="bg-pearl-50 rounded-3xl p-8 lg:p-10 border border-pearl-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-pearl-600">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-pearl-900">General Dentistry</h3>
            </div>
            <div className="space-y-6">
              {generalServices.map((service, idx) => (
                <div key={idx} className="flex gap-4 bg-white p-5 rounded-2xl shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)]">
                  <PlusCircle className="w-6 h-6 text-pearl-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-lg text-gray-900 mb-1">{service.name}</h4>
                    <p className="text-gray-600">{service.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Specialized Treatments */}
          <div className="bg-pearl-900 rounded-3xl p-8 lg:p-10 text-white shadow-xl hover:-translate-y-1 transition-transform duration-300">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-pearl-800 rounded-xl flex items-center justify-center text-pearl-100 shadow-inner">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-white">Specialized Treatments</h3>
            </div>
            <div className="space-y-6">
              {specializedServices.map((service, idx) => (
                <div key={idx} className="flex gap-4 bg-pearl-800/50 p-5 rounded-2xl border border-pearl-700/50 hover:bg-pearl-800 transition-colors">
                  <Activity className="w-6 h-6 text-pearl-100 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-lg text-white mb-1">{service.name}</h4>
                    <p className="text-pearl-100/80">{service.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
