import Image from 'next/image';

export default function DoctorProfile() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          <div className="order-2 lg:order-1 relative rounded-3xl overflow-hidden shadow-xl aspect-[4/5] lg:aspect-auto lg:h-[600px] bg-white border border-pearl-100">
             <Image 
               src="/images/dr-vinitha.jpg" 
               alt="Dr. Vinitha Pillai" 
               fill 
               className="object-contain"
             />
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-3xl md:text-4xl font-bold text-pearl-900 mb-2">Meet Your Dentist</h2>
            <h3 className="text-2xl text-pearl-600 font-medium mb-6">Dr. Vinita</h3>
            
            <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
              <p>
                With over a decade of clinical experience, Dr. Vinita is dedicated to providing painless, comprehensive dental care to patients of all ages.
              </p>
              <p>
                She believes that informed patients make the best decisions regarding their oral health, which is why she takes the time to thoroughly explain every procedure.
              </p>
              <p>
                Her expertise spans across general dentistry, endodontics, and modern cosmetic procedures, ensuring you receive the highest standard of care right here in Tirupati.
              </p>
            </div>
            
            <div className="mt-8">
              <span className="inline-block bg-pearl-50 text-pearl-800 px-4 py-2 rounded-full font-semibold border border-pearl-100">
                BDS, MDS Certified
              </span>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
