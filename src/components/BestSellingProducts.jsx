import { useState } from 'react';
import { Plus, Star, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import chair_1 from "../assets/images/chair1.png";
import chair_2 from "../assets/images/chair2.png";
import chair_3 from "../assets/images/chair3.png";
import chair_4 from "../assets/images/chair4.png";

const tabs = ['Chair', 'Beds', 'Sofa', 'Lamp'];

const products = [
  { id: 1, imgSRC: chair_1, category: 'Chair', name: 'Sakarias Armchair', type: 'Chair', price: 392, stars: 4 },
  { id: 2, imgSRC: chair_2, category: 'Chair', name: 'Baltsar Chair', type: 'Chair', price: 299, stars: 4 },
  { id: 3, imgSRC: chair_3, category: 'Chair', name: 'Anjay Chair', type: 'Chair', price: 519, stars: 4 },
  { id: 4, imgSRC: chair_4, category: 'Chair', name: 'Nyantuy Chair', type: 'Chair', price: 921, stars: 4 },
];

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          size={10}
          className={s <= count ? 'fill-orange text-orange' : 'fill-gray-200 text-gray-200'}
        />
      ))}
    </div>
  );
}

export default function BestSellingProducts() {
  const [activeTab, setActiveTab] = useState('Chair');

  return (
    <section className="py-20 px-6 md:px-16 bg-[#f5f5f5]">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center text-navy mb-8">
          Best Selling Product
        </h2>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-10">
          <div className='flex justify-center gap-2 bg-[#EEEEEE] rounded-full px-3 py-2'>
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-1.5 rounded-full text-sm font-medium border cursor-pointer transition-all ${activeTab === tab
                  ? 'bg-navy text-white border-navy'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-orange'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid with nav arrows */}
        <div className="relative flex items-center gap-4">
          {/* Left arrow */}
          <button className="shrink-0 w-9 h-9 rounded-full border border-gray-300 bg-white cursor-pointer flex items-center justify-center hover:border-orange hover:text-orange transition-colors">
            <ChevronLeft size={16} />
          </button>

          {/* Cards */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {products.map((p) => (
              <div key={p.id} className="bg-white rounded-2xl p-2 shadow-sm hover:shadow-md transition-shadow group">
                {/* Image box */}
                <div className="bg-[#f0f0f0] rounded-xl h-48 mb-4 overflow-hidden flex items-center justify-center">
                  <img
                    src={p.imgSRC}
                    alt={p.name}
                    className="w-full h-9/10 object-contain"
                  />
                </div>

                {/* Meta */}
                <div className="p-2">
                  <p className="text-[11px] text-gray-500 mb-1">{p.type}</p>
                  <h3 className="text-md font-semibold text-navy mb-2 leading-tight">{p.name}</h3>
                  <StarRating count={p.stars} />

                  {/* Price + Add */}
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-md font-bold text-navy">
                      <span className="text-md">$ </span>{p.price}
                    </span>
                    <button className="w-10 h-10 bg-navy rounded-full flex items-center justify-center cursor-pointer hover:bg-orange transition-colors">
                      <Plus size={17} className="text-white" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right arrow */}
          <button className="shrink-0 w-9 h-9 rounded-full border border-gray-300 bg-white cursor-pointer flex items-center justify-center hover:border-orange hover:text-orange transition-colors">
            <ChevronRight size={16} />
          </button>
        </div>

        {/* View All */}
        <div className="flex justify-center mt-10">
          <button className="flex items-center gap-2 text-sm text-navy font-semibold cursor-pointer border-2 border-orange px-4 py-2 rounded-full hover:text-orange transition-colors">
            View All <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}
