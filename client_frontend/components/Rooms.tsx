"use client";
import React, { useState, useEffect } from 'react';
import Image from "next/image";
import { Bed, Bath, Users, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

export default function RoomsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const rooms = [
    {
      id: 1,
      title: "1 King Bed",
      image: "/images/room-1.jpg",
      guests: "2 Guests",
      beds: "1 King Bed",
      bath: "Private Bathroom",
    },
    {
      id: 2,
      title: "1 Queen Bed",
      image: "/images/room-2.jpg",
      guests: "4 Guests",
      beds: "1 Queen Bed",
      bath: "Private Bathroom",
    },
    {
      id: 3,
      title: "2 Queen Beds",
      image: "/images/room-3.jpg",
      guests: "2 Queen Beds",
      beds: "1 King • 1 Sofa Bed",
      bath: "Luxury Bathroom",
    },
    {
      id: 4,
      title: "1 Room with 3 Queen Beds & a wet bar",
      image: "/images/room-4.jpg",
      guests: "1 Room with 3 Queen Beds & a wet bar",
      beds: "1 King • 1 Sofa Bed",
      bath: "Luxury Bathroom",
    },
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % rooms.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, rooms.length]);

  const nextSlide = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % rooms.length);
  };

  const prevSlide = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + rooms.length) % rooms.length);
  };

  const goToSlide = (index: number) => {
    setIsAutoPlaying(false);
    setCurrentIndex(index);
  };

  return (
    <section id="rooms" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl md:text-6xl font-extrabold mb-4 text-[#79480b]">
            Discover Our Rooms<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#756F75] to-[#9d8b9d]"></span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Experience luxury and comfort in our carefully designed accommodations
          </p>
        </div>

        {/* Slider Container */}
        <div className="relative max-w-6xl mx-auto">
          {/* Main Slider */}
          <div className="relative overflow-hidden rounded-3xl shadow-2xl">
            <div 
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {rooms.map((room) => (
                <div key={room.id} className="min-w-full">
                  <div className="grid md:grid-cols-2 bg-white">
                    {/* Image Side */}
                    <div className="relative h-96 md:h-auto overflow-hidden group">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <Image
                        src={room.image}
                        alt={room.title}
                        width={800}
                        height={600}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>

                    {/* Content Side */}
                    <div className="p-8 md:p-12 flex flex-col justify-center">
                      <div className="space-y-6">
                        <div>
                          <span className="text-[#756F75] font-semibold text-sm uppercase tracking-wider">Room {room.id}</span>
                          <h3 className="text-4xl font-bold mt-2 text-gray-800">{room.title}</h3>
                        </div>

                        {/* Room Details */}
                        <div className="space-y-4">
                          <div className="flex items-center gap-3 group/item">
                            <div className="bg-[#756F75]/10 p-3 rounded-xl group-hover/item:bg-[#756F75]/20 transition-colors">
                              <Users size={24} className="text-[#756F75]" />
                            </div>
                            <span className="text-gray-700 text-lg font-medium">{room.guests}</span>
                          </div>
                          
                          <div className="flex items-center gap-3 group/item">
                            <div className="bg-[#756F75]/10 p-3 rounded-xl group-hover/item:bg-[#756F75]/20 transition-colors">
                              <Bed size={24} className="text-[#756F75]" />
                            </div>
                            <span className="text-gray-700 text-lg font-medium">{room.beds}</span>
                          </div>
                          
                          <div className="flex items-center gap-3 group/item">
                            <div className="bg-[#756F75]/10 p-3 rounded-xl group-hover/item:bg-[#756F75]/20 transition-colors">
                              <Bath size={24} className="text-[#756F75]" />
                            </div>
                            <span className="text-gray-700 text-lg font-medium">{room.bath}</span>
                          </div>
                        </div>

                        {/* Button */}
                        <button className="mt-6 w-full bg-[#756F75] text-white py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-[#5f585f] hover:shadow-xl hover:scale-105 transition-all duration-300 font-semibold text-lg group">
                          View Details 
                          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-4 rounded-full shadow-lg hover:bg-white hover:scale-110 transition-all duration-300 z-20"
            aria-label="Previous slide"
          >
            <ChevronLeft size={24} className="text-[#756F75]" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-4 rounded-full shadow-lg hover:bg-white hover:scale-110 transition-all duration-300 z-20"
            aria-label="Next slide"
          >
            <ChevronRight size={24} className="text-[#756F75]" />
          </button>

          {/* Dots Navigation */}
          <div className="flex justify-center gap-3 mt-8">
            {rooms.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === currentIndex 
                    ? 'bg-[#756F75] w-12 h-3' 
                    : 'bg-gray-300 w-3 h-3 hover:bg-gray-400'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* View All Rooms Button */}
        <div className="mt-16 text-center">
          <a
            href="/rooms"
            className="inline-block px-10 py-4 bg-[#756F75] text-white rounded-xl font-semibold text-lg hover:bg-[#5f585f] hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            View All Rooms
          </a>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
      `}</style>
    </section>
  );
}