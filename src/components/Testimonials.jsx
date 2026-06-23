import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import reviewImage_1 from "../assets/images/review-image-1.png";
import reviewImage_2 from "../assets/images/review-image-2.png";
import reviewImage_3 from "../assets/images/review-image-3.png";
import avatar_1 from "../assets/images/avatar-1.png";
import avatar_2 from "../assets/images/avatar-2.png";
import avatar_3 from "../assets/images/avatar-3.png";


const testimonials = [
  {
    prodImage: reviewImage_1,
    name: 'Bang Upin',
    role: 'Furniture Designer',
    review:
      'Terminalah banyak, lalu nyaman, hal yang anda butuh untuk tempat nyaman nanti terlepas mahal!',
    stars: 4,
    avatar: avatar_1,
  },
  {
    prodImage: reviewImage_2,
    name: 'Ibuk Sukijan',
    role: 'Carpenter',
    review:
      'Memang Panto, lalu memang fantastic terus kalau ingin tempat kerja yang sering terasa keying tertarik bersawa!',
    stars: 5,
    avatar: avatar_2,
  },
  {
    prodImage: reviewImage_3,
    name: 'Mpok Ina',
    role: 'Interior Designer',
    review:
      'Sari tempat menjalani, olah berbagai tempat berkumis yang telah mendiami dan furniture-nyaol',
    stars: 4,
    avatar: avatar_3,
  },
];

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          size={11}
          className={s <= count ? 'fill-orange text-orange' : 'fill-gray-200 text-gray-200'}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-20 px-6 md:px-16 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <p className="text-center text-orange text-sm font-semibold uppercase tracking-widest mb-2">
          Testimonials
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-center text-navy mb-12">
          Our Client Reviews
        </h2>

        {/* Cards with arrows */}
        <div className="relative flex items-center gap-4">
          {/* Left Arrow */}
          <button className="shrink-0 w-9 h-9 rounded-full border border-gray-300 bg-white cursor-pointer flex items-center justify-center hover:border-orange hover:text-orange transition-colors z-10">
            <ChevronLeft size={16} />
          </button>

          {/* Cards */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className=" flex flex-col justify-end gap-4 h-[400px] bg-white rounded-2xl shadow-md py-3 px-3 hover:shadow-lg transition-shadow bg-center bg-cover bg-no-repeat"
                style={{ backgroundImage: `url(${t.prodImage})` }}
              >
                {/* Avatar + Name */}
                <div className="relative flex items-center justify-end gap-3 flex-col text-center bg-white rounded-xl px-2 py-4 h-[50%]">
                  <div className=" absolute top-[-12%] flex items-center flex-col gap-1">
                    <div className="w-12 h-12 rounded-full bg-orange border-3 border-white overflow-hidden shrink-0">
                      <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-navy">{t.name}</p>
                      <p className="text-xs text-gray-400">{t.role}</p>
                    </div>
                  </div>

                  {/* Review text */}
                  <p className="text-xs text-gray-500 leading-relaxed italic">"{t.review}"</p>

                  {/* Stars */}
                  <StarRating count={t.stars} />
                </div>
              </div>
            ))}
          </div>

          {/* Right Arrow */}
          <button className="shrink-0 w-9 h-9 rounded-full border border-gray-300 bg-white cursor-pointer flex items-center justify-center hover:border-orange hover:text-orange transition-colors z-10">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
