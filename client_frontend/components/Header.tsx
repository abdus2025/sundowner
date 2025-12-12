// components/Header.tsx
"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Menu,
  X,
  Home,
  Bed,
  MapPin,
  Utensils,
  Gift,
  MessageCircle,
  Mail,
  HelpCircle,
  Youtube,
  Info,
  Images,
  FileText,
} from "lucide-react";

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

const navItems = [
  { label: "Home", href: "#" },
  { label: "About Us", href: "#about" },
  { label: "Rooms", href: "#rooms" },
  { label: "Attractions", href: "#attractions" },
  { label: "Gallery", href: "#gallery" },
  { label: "Blogs", href: "#blogs" },
  { label: "YouTube", href: "#youtube" },
  { label: "FAQs", href: "#faqs" },
  { label: "Contact Us", href: "#contact" },
];


  return (
    <header className="sticky top-0 z-50 bg-[#756f75]/95 backdrop-blur-md shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <Image
              src="/images/logo.png"
              alt="Sundowner Logo"
              width={150}
              height={100}
              className="object-contain rounded-xl" // rounded corners
              unoptimized
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center space-x-2 text-[#E0C27A] hover:text-[#F2EAD2] transition-colors font-medium md:text-lg"
              >
                
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <button className="cursor-pointer bg-[#E0C27A] text-[#4C5B6A] px-6 py-3 rounded-full font-semibold hover:brightness-110 hover:scale-105 transition-all duration-300 shadow-md">
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-[#E0C27A]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden pb-4 border-t border-[#E0C27A]/30">
            <div className="flex flex-col space-y-4 mt-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center space-x-3 text-[#E0C27A] hover:text-[#F2EAD2] transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  
                  <span className="font-medium">{item.label}</span>
                </a>
              ))}

              <div className="pt-4 border-t border-[#E0C27A]/30">
                <button className="w-full bg-[#E0C27A] text-[#4C5B6A] px-6 py-3 rounded-full font-semibold shadow-md hover:brightness-110 transition-all">
                  Book Now
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
