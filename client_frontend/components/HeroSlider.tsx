"use client"
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';

const HeroSlider: React.FC = () => {
  const slides = [
    {
      id: 1,
      background: "/images/banner.jpg",
      title: "Heritage Unveiled, Luxury Reimagined",
      description: "We are a locally owned family run motel in Dillon which is in SW Montana in Beaverhead County."
    },
    {
      id: 2,
      background: "/images/3.jpg",
      title: "Heritage Unveiled, Luxury Reimagined",
      description: "We are a locally owned family run motel in Dillon which is in SW Montana in Beaverhead County."
    },
    {
      id: 3,
      background: "/images/banner-2.jpg",
      title: "Heritage Unveiled, Luxury Reimagined",
      description: "We are a locally owned family run motel in Dillon which is in SW Montana in Beaverhead County."
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  return (
    <div className="relative h-[700px] overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
          }`}
        >
          {/* Background Image with warm overlay */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.background})` }}
          >
            <div className="absolute inset-0 bg-black/60" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>

          {/* Content */}
          <div className="relative h-full flex items-center">
            <div className="container mx-auto px-4">
              <div className="max-w-2xl">
                
                {/* Title */}
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#F2EAD2] mb-4 leading-tight drop-shadow-lg">
                  {slide.title}
                </h1>

                {/* Description */}
                <p className="text-lg text-[#e7e3d5] mb-8 max-w-xl leading-relaxed drop-shadow-md">
                  {slide.description}
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-wrap gap-4">
                  
                  {/* Gold Button */}
                  <button className="cursor-pointer bg-[#E0C27A] text-[#4C5B6A] px-8 py-4 rounded-full font-bold text-lg hover:brightness-110 hover:scale-105 transition-all duration-300 flex items-center gap-2 shadow-xl">
                    <Check size={20} />
                    Book Now
                  </button>

                  {/* Glass Button */}
                  <button className="bg-white/20 backdrop-blur-md text-[#F2EAD2] px-8 py-4 rounded-full font-bold text-lg hover:bg-white/30 hover:text-white transition-all cursor-pointer flex items-center gap-2 border border-white/30 shadow-lg">
                    Explore Rooms
                  </button>

                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows (warm gold highlight on hover) */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/15 backdrop-blur-md text-white p-3 rounded-full hover:bg-[#E0C27A] hover:text-[#4C5B6A] transition-all hover:scale-110 shadow-md"
      >
        <ChevronLeft size={28} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/15 backdrop-blur-md text-white p-3 rounded-full hover:bg-[#E0C27A] hover:text-[#4C5B6A] transition-all hover:scale-110 shadow-md"
      >
        <ChevronRight size={28} />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 ${
              index === currentSlide
                ? 'w-10 bg-[#E0C27A]'
                : 'w-3 bg-white/50 hover:bg-white'
            } h-1 rounded-full`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
