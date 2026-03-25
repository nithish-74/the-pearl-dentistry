import { ShieldCheck, Stethoscope, Smile, Clock } from 'lucide-react';

const reasons = [
  {
    icon: <ShieldCheck className="w-8 h-8 text-pearl-600" />,
    title: 'Modern Hygiene Standards',
    description: 'We adhere to the strictest sterilization protocols to ensure a safe, clean environment for every patient.'
  },
  {
    icon: <Stethoscope className="w-8 h-8 text-pearl-600" />,
    title: 'Clear Explanations',
    description: 'No confusing medical jargon. We ensure you fully understand your diagnosis and treatment options.'
  },
  {
    icon: <Smile className="w-8 h-8 text-pearl-600" />,
    title: 'Friendly Staff',
    description: 'Our compassionate team is dedicated to making you feel comfortable and stress-free during your visit.'
  },
  {
    icon: <Clock className="w-8 h-8 text-pearl-600" />,
    title: 'Efficient Procedures',
    description: 'We respect your time by minimizing wait times and utilizing advanced technology for faster treatments.'
  }
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-24 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-pearl-900 mb-4">Why Choose The Pearl Dentistry?</h2>
          <p className="text-lg text-gray-600">We combine exceptional clinical expertise with a warm, patient-first approach.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, idx) => (
            <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 border border-gray-100 text-center flex flex-col items-center">
              <div className="w-16 h-16 bg-pearl-50 rounded-2xl flex items-center justify-center mb-6">
                {reason.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{reason.title}</h3>
              <p className="text-gray-600 leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
