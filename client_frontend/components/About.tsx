"use client";
import Image from "next/image";
import { CheckCircle } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 bg-[#e5e4e5]">
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* IMAGE WRAPPER */}
        <div className="relative group">
          {/* Background Glow */}
          <div className="absolute -top-10 -left-10 w-60 h-60 bg-[#756F75]/30 blur-3xl rounded-full" />
          <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-[#756F75]/20 blur-3xl rounded-full" />

          {/* Decorative Frame */}
          <div className="absolute inset-0 border-4 border-[#756F75]/30 rounded-3xl translate-x-4 translate-y-4 group-hover:translate-x-6 group-hover:translate-y-6 transition-all duration-500"></div>

          {/* MAIN IMAGE */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="/images/banner.jpg"
              alt="About Sundowner Motel"
              width={650}
              height={450}
              className="object-cover w-full h-[420px] rounded-3xl"
              onError={(e: any) => (e.currentTarget.src = "/images/fallback.jpg")}
              unoptimized
            />
          </div>
        </div>

        {/* CONTENT */}
        <div>
          <h2 className="text-4xl font-extrabold mb-6 leading-tight">
            <span className="text-[#79480b]">
            SUNDOWNER MOTEL</span> 
          </h2>

          <p className="text-gray-700 text-lg leading-relaxed mb-6">
           Sundowner motel is conveniently located to downtown Dillon, within walking distance to restaurants and local establishments.
          </p>

          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            We have 32 rooms. Each room has cable TV, internet, microwave and Fridge. We offer rooms with 1 king bed, 1 queen bed, 2 queen beds and 1 room with 3 queen beds and a wet bar. We are a locally owned family run motel in Dillon which is in SW Montana in Beaverhead County. Our town is known for its amazing hunting, fishing and recreational activities. We have Bannack State Park, the Big Hole Battlefield and Crystal Park which brings a lot of tourists to our town. We have one of the nicest 9 hole public golf courses in the state of Montana. In the winter, there is a very nice and affordable ski hill called Maverick Mountain.
          </p>

        

          {/* CTA */}
          <button className="mt-10 bg-[#756F75] text-white px-10 py-4 rounded-full font-semibold text-lg hover:opacity-90 hover:shadow-xl transition-all cursor-pointer">
            Read More
          </button>
        </div>
      </div>
    </section>
  );
}
