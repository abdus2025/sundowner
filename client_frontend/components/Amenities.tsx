"use client";

import { Tv, Wifi, Refrigerator } from "lucide-react";

export default function Amenities() {
  const amenities = [
    {
      id: 1,
      icon: <Tv size={60} strokeWidth={1.5} />,
      title: "Cable TV",
      description:
        "Enhance your viewing experience with our premium cable TV amenities. Enjoy a wide selection of channels and programming options to cater to all your entertainment needs.",
    },
    {
      id: 2,
      icon: <Wifi size={60} strokeWidth={1.5} />,
      title: "Internet",
      description:
        "Elevate your online experience with our range of internet amenities. From high-speed connectivity to reliable Wi-Fi coverage, we offer digital services to meet your needs.",
    },
    {
      id: 3,
      icon: <Refrigerator size={60} strokeWidth={1.5} />,
      title: "Microwave & Fridge",
      description:
        "Our top-of-the-line appliances offer convenience and efficiency, making meal preparation easy. Our refrigerator amenities are designed to exceed your expectations.",
    },
  ];

  return (
    <section className="relative py-20">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1950&q=80')",
        }}
      ></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        {/* Title */}
        <div className="text-center mb-14 text-white">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">
            Satisfaction Guaranteed
          </h2>
          <p className="text-lg max-w-3xl mx-auto leading-relaxed">
            Whether this is your first visit or you have been a guest many times,
            we want your experience to be excellent. Our staff is always available
            to help with any questions or concerns you may have.
          </p>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Box */}
          <div className="bg-black/80 text-white p-10 rounded-lg flex flex-col justify-between">
            <div>
              <p className="mb-6">
                Enjoy a complimentary continental breakfast of Bagels and English
                Muffins with toppings as well as Coffee, Orange Juice, and hot
                water for Hot Chocolate and Cider.
              </p>
              <p>
                We offer a variety of amenities to make your stay with us as
                comfortable as possible. Cable is available in every room. We also
                provide complimentary internet access.
              </p>
            </div>
            <button className="mt-10 bg-[#a68557] text-white px-8 py-3 rounded-sm border-b-[3px] border-white hover:opacity-90 transition">
              Book Now
            </button>
          </div>

          {/* Amenity Cards */}
          {amenities.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-gray-300 p-10 text-center rounded-sm shadow-sm hover:shadow-lg transition"
            >
              <div className="flex justify-center mb-6 text-black">{item.icon}</div>
              <h3 className="text-2xl font-serif mb-4 text-[#756F75]">{item.title}</h3>
              <p className="text-[16px] text-gray-700 leading-relaxed mb-6">
                {item.description}
              </p>
              <a
                href="#"
                className="text-black underline text-[16px] hover:text-[#756F75] transition"
              >
                Book Now +
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
