import { Search } from 'lucide-react';
import herosection from "../assets/images/hero-section.png"

export default function HeroSection() {
  return (
    <section className="min-h-screen bg-navy overflow-hidden flex flex-col justify-center bg-no-repeat bg-center bg-cover" 
    style={{ backgroundImage: `url(${herosection})`}}>
      {/* Hero content */}
      <div className="flex flex-col items-center gap-6 text-center pb-16 pt-4">
        <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-3xl">
          Make Your Interior More<br />
          Minimalistic & Modern
        </h1>
        <p className="text-gray-300 text-sm md:text-lg max-w-md leading-relaxed">
          Turn your room with panto into a lot more minimalist and modern with ease and speed
        </p>

        {/* Search Bar */}
        <div className="flex items-center max-w-md bg-[#ffffff26] backdrop-blur border-gray-200 border-2 rounded-full ps-4 px-2 py-1.5 gap-3 shadow-xl transition-all">
          <input
            type="text"
            placeholder="Search Furniture"
            className="w-[240px] sm:w-[350px] lg:w-[440px] outline-none font-semibold text-md text-navy bg-transparent"
          />
          <button className="w-10 h-10 bg-navy rounded-full cursor-pointer flex items-center justify-center shrink-0 text-white hover:text-orange transition-all">
            <Search size={20} className="text-inherit" />
          </button>
        </div>
      </div>
    </section>
  );
}
