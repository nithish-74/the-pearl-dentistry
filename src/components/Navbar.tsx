import Link from 'next/link';
import Image from 'next/image';
import { Menu } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-white sticky top-0 z-50 shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center cursor-pointer">
            <Image 
              src="/images/logo.jpg" 
              alt="The Pearl Dentistry Logo" 
              width={180} 
              height={60} 
              className="object-contain h-14 w-auto drop-shadow-sm"
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="#services" className="text-gray-600 hover:text-pearl-600 font-medium transition-colors">Services</Link>
            <Link href="#why-us" className="text-gray-600 hover:text-pearl-600 font-medium transition-colors">Why Us</Link>
            <Link href="#testimonials" className="text-gray-600 hover:text-pearl-600 font-medium transition-colors">Patient Stories</Link>
            <Link 
              href="#contact" 
              className="bg-pearl-600 text-white px-6 py-2.5 rounded-full font-medium hover:bg-pearl-800 transition-all shadow-md hover:shadow-lg flex items-center gap-2"
            >
              Book Appointment
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button className="text-gray-600 hover:text-pearl-900 focus:outline-none p-2">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
