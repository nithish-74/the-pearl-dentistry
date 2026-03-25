import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-pearl-900 text-pearl-100 py-12 border-t border-pearl-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8 pb-8 border-b border-pearl-800">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Image 
                src="/images/logo.jpg" 
                alt="The Pearl Dentistry Logo" 
                width={150} 
                height={50} 
                className="object-contain h-12 w-auto bg-white/90 p-2 rounded-lg"
              />
            </div>
            <p className="max-w-md text-pearl-100/80 leading-relaxed">
              Premium and painless dental care in Tirupati. Dedicated to keeping your smile bright and healthy with modern technology.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="#services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="#why-us" className="hover:text-white transition-colors">Why Us</Link></li>
              <li><Link href="#about" className="hover:text-white transition-colors">Meet The Doctor</Link></li>
              <li><Link href="#testimonials" className="hover:text-white transition-colors">Patient Stories</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="text-center text-sm text-pearl-100/60">
          <p>&copy; {new Date().getFullYear()} The Pearl Dentistry. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
