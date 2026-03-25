import { MapPin, Phone, Clock } from 'lucide-react';

export default function TopBar() {
  return (
    <div className="bg-pearl-900 text-white/90 py-2 px-4 sm:px-6 lg:px-8 text-xs sm:text-sm hidden md:block">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-pearl-500" />
            <span>123 Pearl Street, Tirupati, Andhra Pradesh</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-pearl-500" />
            <span>Mon - Sat: 9:00 AM - 8:00 PM</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 font-medium bg-pearl-800/50 px-3 py-1 rounded-full">
            <Phone className="w-4 h-4 text-pearl-500" />
            <span>+91 98765 43210</span>
          </div>
        </div>
      </div>
    </div>
  );
}
