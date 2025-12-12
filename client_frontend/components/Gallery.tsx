"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Gallery() {
  const images = [
    "/images/gallery-1.jpg",
    "/images/gallery-2.jpg",
    "/images/gallery-3.jpg",
    "/images/gallery-4.jpg",
    "/images/gallery-5.jpg",
    "/images/gallery-6.jpg",
  ];

  return (
    <section id="gallery" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-5xl font-extrabold mb-4 text-[#79480b]">
            Photo <span>Gallery</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Explore our beautiful spaces, cozy rooms, and relaxing ambience.
          </p>
        </div>

        {/* Slider */}
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 2500 }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1400: { slidesPerView: 4 },
          }}
          className="pb-12"
        >
          {images.map((src, index) => (
            <SwiperSlide key={index}>
              <div className="overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all">
                <Image
                  src={src}
                  alt={`Gallery Image ${index + 1}`}
                  width={500}
                  height={400}
                  className="w-full h-72 object-cover rounded-3xl hover:scale-110 transition-all duration-500"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* View More Button */}
        <div className="text-center mt-10">
          <a
            href="/gallery"
            className="inline-block px-8 py-3 bg-[#756F75] text-white rounded-full font-semibold text-lg hover:opacity-90 hover:scale-[1.03] transition-all shadow-md"
          >
            View More Photos
          </a>
        </div>
      </div>
    </section>
  );
}
