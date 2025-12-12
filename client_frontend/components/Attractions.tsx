"use client";
import React, { useState, useEffect } from 'react';
import { MapPin, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

export default function AttractionsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const attractions = [
    {
      id: 1,
      title: "Beaverhead River",
      subtitle: "Amazing Fly Fishing",
      image: "https://images.unsplash.com/photo-1515444744559-7be63e1600de?w=1200&h=800&fit=crop&q=80",
      description: "Experience world-class fly fishing in the pristine waters of Beaverhead River"
    },
    {
      id: 2,
      title: "Big Hole River",
      subtitle: "Amazing Fly Fishing",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&h=800&fit=crop&q=80",
      description: "Discover exceptional fly fishing opportunities in the scenic Big Hole River"
    },
    {
      id: 3,
      title: "Bannack State Park",
      subtitle: "Historic Ghost Town",
      image: "https://images.unsplash.com/photo-1464207687429-7505649dae38?w=1200&h=800&fit=crop&q=80",
      description: "Step back in time and explore Montana's best-preserved ghost town"
    },
    {
      id: 4,
      title: "Crystal Park",
      subtitle: "Dig for Crystals",
      image: "https://images.unsplash.com/photo-1518709594023-6eab9bab7b23?w=1200&h=800&fit=crop&q=80",
      description: "Hunt for beautiful quartz crystals in this unique geological area"
    },
    {
      id: 5,
      title: "Beaverhead Golf Course",
      subtitle: "9 Hole Public Course",
      image: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=1200&h=800&fit=crop&q=80",
      description: "Enjoy a relaxing round of golf with stunning mountain views"
    },
    {
      id: 6,
      title: "Maverick Mountain Ski Hill",
      subtitle: "Winter Adventure",
      image: "https://images.unsplash.com/photo-1605540436563-5bca919ae766?w=1200&h=800&fit=crop&q=80",
      description: "Hit the slopes at this family-friendly ski resort with powder snow"
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % attractions.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, attractions.length]);

  const nextSlide = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % attractions.length);
  };

  const prevSlide = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + attractions.length) % attractions.length);
  };

  const goToSlide = (index: number) => {
    setIsAutoPlaying(false);
    setCurrentIndex(index);
  };

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl md:text-6xl font-extrabold mb-4 text-[#79480b]">
             <span className="text-[#79480b] bg-clip-text bg-gradient-to-r from-[#756F75] to-[#9d8b9d]">Attractions</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover the best activities and destinations in our beautiful area
          </p>
        </div>

        {/* Slider Container */}
        <div className="relative max-w-7xl mx-auto">
          {/* Main Slider */}
          <div className="relative overflow-hidden rounded-3xl shadow-2xl bg-gradient-to-br from-gray-50 to-gray-100">
            <div 
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {attractions.map((attraction) => (
                <div key={attraction.id} className="min-w-full">
                  <div className="relative h-[600px] md:h-[500px]">
                    {/* Background Image */}
                    <div className="absolute inset-0">
                      <img
                        src={attraction.image}
                        alt={attraction.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
                    </div>

                    {/* Content Overlay */}
                    <div className="relative h-full flex items-end">
                      <div className="w-full p-8 md:p-12 text-white">
                        <div className="max-w-4xl mx-auto">
                          {/* Title */}
                          <h3 className="text-4xl md:text-5xl font-bold mb-2">
                            {attraction.title}
                          </h3>
                          
                          {/* Subtitle */}
                          <p className="text-xl md:text-2xl text-gray-200 mb-4 font-medium">
                            {attraction.subtitle}
                          </p>

                          {/* Description */}
                          <p className="text-lg text-gray-300 mb-6 max-w-2xl">
                            {attraction.description}
                          </p>

                          {/* Learn More Button */}
                          <button className="bg-[#756F75] hover:bg-[#5f585f] cursor-pointer text-white px-8 py-3 rounded-xl font-semibold text-lg flex items-center gap-2 hover:scale-105 hover:shadow-xl transition-all duration-300 group">
                            Learn More
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                          </button>
                        </div>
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
            aria-label="Previous attraction"
          >
            <ChevronLeft size={24} className="text-[#756F75]" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-4 rounded-full shadow-lg hover:bg-white hover:scale-110 transition-all duration-300 z-20"
            aria-label="Next attraction"
          >
            <ChevronRight size={24} className="text-[#756F75]" />
          </button>

          {/* Dots Navigation */}
          <div className="flex justify-center gap-3 mt-8">
            {attractions.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === currentIndex 
                    ? 'bg-[#756F75] w-12 h-3' 
                    : 'bg-gray-300 w-3 h-3 hover:bg-gray-400'
                }`}
                aria-label={`Go to attraction ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Thumbnail Preview */}
        <div className="mt-12 max-w-5xl mx-auto">
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {attractions.map((attraction, index) => (
              <button
                key={attraction.id}
                onClick={() => goToSlide(index)}
                className={`relative aspect-square rounded-xl overflow-hidden transition-all duration-300 ${
                  index === currentIndex 
                    ? 'ring-4 ring-[#756F75] scale-105 shadow-xl' 
                    : 'opacity-60 hover:opacity-100 hover:scale-105'
                }`}
              >
                <img
                  src={attraction.image}
                  alt={attraction.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20 hover:bg-black/0 transition-colors" />
              </button>
            ))}
          </div>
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