import About from "@/components/About";
import Amenities from "@/components/Amenities";
import AttractionsSlider from "@/components/Attractions";
import Gallery from "@/components/Gallery";
import HeroSlider from "@/components/HeroSlider";
import Rooms from "@/components/Rooms";
import Testimonials from "@/components/Testimonials";
import Image from "next/image";

export default function Home() {
  return (
    <div className="">
      <main className="">
      <HeroSlider />
      <About />
      <Amenities />
      <Rooms />
      <AttractionsSlider />
      <Gallery />
      <Testimonials />
      </main>
    </div>
  );
}
