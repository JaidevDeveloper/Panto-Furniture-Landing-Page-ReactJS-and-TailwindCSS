import { ArrowRight } from 'lucide-react';
import furniture_1 from '../assets/images/furniture-material-1.png';
import furniture_2 from '../assets/images/furniture-material-2.png';
import furniture_3 from '../assets/images/furniture-material-3.png';

export default function MaterialsSection() {
  return (
    <section className="py-20 px-6 md:px-16 bg-[#f5f5f5]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 items-center">
        {/* Left — Text Content */}
        <div className="md:w-1/2 w-full">
          <p className="text-orange text-sm font-semibold uppercase tracking-widest mb-3">
            Materials
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-navy leading-snug mb-5">
            Very Serious<br />Materials For Making<br />Furniture
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed mb-6 max-w-md">
            Because panto was very serious about designing furniture for our environment, using a
            very expensive and famous capital but at a relatively low price.
          </p>
          <button className="flex items-center gap-1 text-sm text-orange font-semibold cursor-pointer hover:gap-2 transition-all">
            More Info <ArrowRight size={14} className='mt-1' />
          </button>
        </div>

        {/* Right — Image Grid */}
        <div className="md:w-1/2 w-full">
          <div className="grid grid-cols-3 gap-5 h-full">
            {/* Tall left column */}
            <div className="flex flex-col mb-5 gap-5">
              <div className="flex-1 rounded-2xl overflow-hidden bg-[#c0c0b8] shadow-lg">
                <img src={furniture_2} alt="Furniture material 1" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 rounded-2xl overflow-hidden bg-[#b0c0b8] shadow-lg">
                <img src={furniture_3} alt="Furniture material 2" className="w-full h-full object-cover" />
              </div>
            </div>
            {/* Single tall right */}
            <div className="rounded-2xl overflow-hidden mt-5 w-10/5 bg-[#c8a878] shadow-lg">
              <img src={furniture_1} alt="Dining chairs and table" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
