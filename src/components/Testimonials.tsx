import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Rahul V.',
    review: 'Best dental clinic in Tirupati! The staff is incredibly friendly and Dr. Vinita took the time to explain everything clearly. Highly recommended for painless treatments.',
    date: '2 months ago'
  },
  {
    name: 'Sneha P.',
    review: 'I had a root canal here and was very nervous, but the procedure was extremely smooth and comfortable. The clinic is spotless and uses modern equipment.',
    date: '3 weeks ago'
  },
  {
    name: 'Karthik Kumar',
    review: 'Got my teeth aligned with clear aligners. The progress is tracking perfectly and the team is always available for follow-ups. Very professional service.',
    date: '1 month ago'
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-pearl-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 filter" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Patients Say</h2>
          <p className="text-lg text-pearl-100/80">Don't just take our word for it. Read the real experiences of our satisfied patients.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
             <div key={idx} className="bg-pearl-800 p-8 rounded-3xl border border-pearl-700/50 shadow-xl flex flex-col h-full hover:bg-pearl-800/80 transition-colors">
              <div className="flex gap-1 mb-6 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-pearl-50 mb-6 italic leading-relaxed flex-grow">"{test.review}"</p>
              <div className="flex items-center justify-between mt-auto">
                <span className="font-semibold text-white">{test.name}</span>
                <span className="text-sm text-pearl-100/50">{test.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
