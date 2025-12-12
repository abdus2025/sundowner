"use client";

import React from "react";
import Image from "next/image";
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Phone,
  Mail,
  MapPin,
  ArrowUp,
} from "lucide-react";

const Footer: React.FC = () => {
  const quickLinks = [
    "Home",
    "About Us",
    "Rooms",
    "Attractions",
    "Gallery",
    "Blogs",
    "Faqs",
    "Contact",
  ];

  const amenities = [
    "Free High-Speed WiFi",
    "Valet Parking",
    "24/7 Room Service",
    "Beach Access",
    "Fitness Center",
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-[#756f75] text-[#F2EAD2] pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Logo & About */}
          <div>
            <div className="mb-6">
              <Image
                src="/images/logo.png"
                alt="Sundowner Logo"
                width={150}
                height={100}
                className="object-contain rounded-xl" 
                unoptimized
              />
            </div>

            <p className="text-[#e9e9e9] mb-6 leading-relaxed">
              Welcome to Sundowner Motel—your cozy stay in Dillon, Montana.
              Clean rooms, friendly service, and warm Montana hospitality.
            </p>

            <div className="flex space-x-4 mt-4">
              {[Facebook, Instagram].map((Icon, i) => (
                <a
                  href="#"
                  key={i}
                  className="p-2 rounded-md bg-[#6a646a] hover:bg-[#E0C27A] hover:text-[#4C5B6A] transition-colors"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-[#F2EAD2]">
              Quick Links
            </h4>
            <div className="grid grid-cols-2 gap-3">
              {quickLinks.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-[#e9e9e9] hover:text-[#E0C27A] transition-colors text-sm"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Amenities */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-[#F2EAD2]">Amenities</h4>
            <div className="space-y-3">
              {amenities.map((text, i) => (
                <div key={i} className="flex items-center space-x-3">
                  <span className="text-[#E0C27A]">•</span>
                  <span className="text-[#e9e9e9] text-sm">{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-[#F2EAD2]">
              Contact Info
            </h4>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="text-[#E0C27A] mt-1" size={18} />
                <div>
                  <p className="font-medium text-[#F2EAD2]">Address</p>
                  <p className="text-[#e9e9e9] text-sm">
                    500 N Montana St, Dillon, MT 59725, USA
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="text-[#E0C27A]" size={18} />
                <div>
                  <p className="font-medium text-[#F2EAD2]">Phone</p>
                  <p className="text-[#e9e9e9] text-sm">(406)-683-2375</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="text-[#E0C27A]" size={18} />
                <div>
                  <p className="font-medium text-[#F2EAD2]">Email</p>
                  <p className="text-[#e9e9e9] text-sm">
                    sundownermoteldillon@gmail.com
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

{/* Bottom Bar */}
<div className="border-t border-[#9a959a] pt-6">
  <div className="flex flex-col md:flex-row justify-between items-center text-sm gap-4">
    {/* Left: Copyright */}
    <p className="text-[#e9e9e9]">
      © {new Date().getFullYear()} Sundowner Motel. All Rights Reserved.
    </p>

    {/* Right: Links + Logo + Go to Top */}
    <div className="flex flex-col md:flex-row items-center gap-4">
      <div className="flex flex-row items-center space-x-2 text-[#e9e9e9]">
        <span>Website Development</span>
        <span>|</span>
        <span>Hosting</span>
        <span>|</span>
        <span>SEO</span>
        <span>|</span>
        <span>Digital Marketing</span>
      </div>

      <div>
        <a href="https://wxperts.co" target="_blank" rel="noopener noreferrer">
          <Image
            src="/images/wxperts_powerdby.jpg"
            alt="Powered by WXperts"
            className="h-9"
            width={90}
            height={90}
            unoptimized
          />
        </a>
      </div>

      <button
        onClick={scrollToTop}
        className="ml-2 p-2 rounded-md bg-[#6a646a] hover:bg-[#E0C27A] hover:text-[#4C5B6A] transition-colors"
        aria-label="Go to top"
        title="Back to top"
      >
        <ArrowUp size={20} />
      </button>
    </div>
  </div>
</div>


      </div>
    </footer>
  );
};

export default Footer;
