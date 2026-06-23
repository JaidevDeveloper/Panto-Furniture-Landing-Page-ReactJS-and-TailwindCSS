import { ArrowRight } from 'lucide-react';
import experienceSectionImage from '../assets/images/experience-section-image.png'

export default function ExperienceSection() {
  return (
    <section className="py-20 px-6 md:px-16 bg-whit">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 items-center">
        {/* Left — Room Image */}
        <div className="relative md:w-1/2 w-full">
            <div className="absolute h-[95%] w-[70%] top-[-5%] left-[-8%] bg-[#f5f5f5] rounded-3xl shadow-xl" style={{zIndex:'-1'}}></div>
            <div className="absolute h-[70%] w-[90%] top-[-12%] right-[-5%] bg-[#f5f5f5] rounded-3xl shadow-xl" style={{zIndex:'-1'}}></div>
          <div className="rounded-3xl overflow-hidden w-full h-80 sm:h-96 bg-[#f5f5f5] shadow-xl">
            <img
              src={experienceSectionImage}
              alt="Elegant living room interior"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right — Text Content */}
        <div className="md:w-1/2 w-full ps-0 md:ps-6 lg:ps-14">
          <p className="text-orange text-sm font-semibold uppercase tracking-widest mb-3">
            Experiences
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-navy leading-snug mb-5">
            We Provide You The<br />Best Experience
          </h2>
          <p className="text-gray-500 text-sm md:text-md leading-relaxed mb-6 max-w-md">
            You don't have to worry about the result because all of these interiors are made by
            people who are professionals in their fields with an elegant and luxurious style and
            with premium quality materials.
          </p>
          <button className="flex items-center gap-1 text-sm text-orange font-semibold cursor-pointer hover:gap-2 transition-all">
            More Info <ArrowRight size={14} className='mt-1' />
          </button>
        </div>
      </div>
    </section>
  );
}
