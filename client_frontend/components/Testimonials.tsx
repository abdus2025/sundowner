"use client";

import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

export default function TestimonialSlider() {
  const testimonials = [
    {
      name: "Emily Carter",
      message:
        "A wonderful stay! The rooms were spotless and the staff made us feel right at home. Highly recommended for anyone visiting Dillon.",
      rating: 5,
    },
    {
      name: "Michael Thompson",
      message:
        "Amazing hospitality and very comfortable rooms. The location is perfect and the service exceeded our expectations.",
      rating: 5,
    },
    {
      name: "Sarah Johnson",
      message:
        "The atmosphere was calm, warm, and welcoming. One of the best motel experiences I’ve had.",
      rating: 4,
    },
    {
      name: "Daniel White",
      message:
        "Affordable, clean, and cozy! The perfect stop during my travels. I will definitely return.",
      rating: 5,
    },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const next = () =>
    setCurrent((prev) => (prev + 1) % testimonials.length);

  const prev = () =>
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section
      className="py-24 bg-cover bg-center bg-fixed relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div>

      <div className="relative container mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-5xl font-extrabold mb-4 text-white drop-shadow-lg">
            Our Happy Clients
          </h2>
          <p className="text-gray-200 text-lg max-w-2xl mx-auto">
            Real experiences from guests who enjoyed their stay.
          </p>
        </div>

        {/* Slider */}
        <div className="relative max-w-3xl mx-auto">

          {/* Slide */}
          <div className="bg-white/90 p-10 rounded-3xl shadow-2xl border border-gray-200 min-h-[260px] transition-all backdrop-blur-md">
            {/* Rating */}
            <div className="flex gap-1 mb-4 text-[#756F75]">
              {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                <Star key={i} size={22} fill="#756F75" stroke="#756F75" />
              ))}
            </div>

            {/* Message */}
            <p className="text-gray-700 text-lg leading-relaxed italic mb-6">
              “{testimonials[current].message}”
            </p>

            {/* Name */}
            <h4 className="text-xl font-bold text-[#756F75]">
              {testimonials[current].name}
            </h4>
          </div>

          {/* Prev Button */}
          <button
            onClick={prev}
            className="absolute -left-6 top-1/2 -translate-y-1/2 bg-[#756F75] text-white p-3 rounded-full shadow-md hover:scale-110 transition"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Next Button */}
          <button
            onClick={next}
            className="absolute -right-6 top-1/2 -translate-y-1/2 bg-[#756F75] text-white p-3 rounded-full shadow-md hover:scale-110 transition"
          >
            <ChevronRight size={24} />
          </button>

          {/* Dots */}
          <div className="flex justify-center mt-6 space-x-2">
            {testimonials.map((_, i) => (
              <div
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-3 w-3 rounded-full cursor-pointer transition-all ${
                  i === current
                    ? "bg-[#756F75] w-6"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
