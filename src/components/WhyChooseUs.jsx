import { ArrowRight } from 'lucide-react';

const features = [
  {
    title: 'Luxury Facilities',
    description:
      'The advantage of hiring a workspace with us is that it gives you comfortable service and all-around facilities.',
  },
  {
    title: 'Affordable Price',
    description:
      'You can get a workspace of the highest quality at an affordable price and still enjoy the facilities that are sty here.',
  },
  {
    title: 'Many Choices',
    description:
      'We provide many unique work space choices so that you can choose the workspace to your liking.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 px-6 md:px-16 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 items-start">
        {/* Left heading */}
        <div className="md:w-1/4 shrink-0">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-navy leading-snug">
            Why<br />Choosing Us
          </h2>
        </div>

        {/* Right columns */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="flex flex-col gap-3">
              <h3 className="text-md sm:text-lg md:text-xl font-semibold text-navy">{f.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.description}</p>
              <button className="flex items-center gap-1 text-sm text-orange font-semibold mt-1 cursor-pointer hover:gap-2 transition-all">
                More Info <ArrowRight size={13} className='mt-1' />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
