import React from 'react';
import { Phone, Mail, MapPin, Clock, Twitter, Facebook, Instagram } from 'lucide-react';

const Topbar: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-amber-100 via-amber-50 to-gray-800 text-gray-800 py-3 relative overflow-hidden">
      <div className="absolute right-0 top-0 w-96 h-full bg-gray-900 transform skew-x-[-20deg] translate-x-32"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex justify-between items-center text-sm">
          <div className="flex gap-6">
            <a href="tel:+14066832375" className="flex items-center gap-2 hover:text-amber-700 transition">
              <Phone size={16} />
              <span>(406)-683-2375</span>
            </a>
          
            <div className="flex items-center gap-2">
              <MapPin size={16} />
              <span> 500 N Montana St Dillon, MT 59725, USA</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
          
            <div className="flex gap-2">
             
              <a href="#" className="w-8 h-8 bg-gray-800 text-white flex items-center justify-center hover:bg-amber-600 transition">
                <Facebook size={14} />
              </a>
             
              <a href="#" className="w-8 h-8 bg-gray-800 text-white flex items-center justify-center hover:bg-amber-600 transition">
                <Instagram size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Topbar;