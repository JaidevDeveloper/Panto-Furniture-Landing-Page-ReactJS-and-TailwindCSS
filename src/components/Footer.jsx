import { Share2, Link2, ExternalLink } from 'lucide-react';

const services  = ['Email Marketing', 'Campaigns', 'Branding'];
const furniture = ['Beds', 'Chair', 'All'];
const social    = [
  { icon: Share2,       label: 'Facebook'  },
  { icon: Link2,        label: 'Twitter'   },
  { icon: ExternalLink, label: 'Instagram' },
];

export default function Footer() {
  return (
    <footer className="py-16 px-6 md:px-16 bg-[#f5f5f5]">
      <div className="max-w-6xl mx-auto grid grid-cols-2 lg:flex justify-between  md:grid-cols-3 gap-10">
        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <h3 className="text-2xl font-semibold uppercase tracking-widest text-orange mb-4">Panto</h3>
          <p className="text-xs text-gray-600 leading-relaxed max-w-xs">
            The advantage of hiring a workspace with us is that it gives you comfortable service
            and all-around facilities.
          </p>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-xs font-semibold text-navy uppercase tracking-widest mb-4">
            Services
          </h4>
          <ul className="flex flex-col gap-2">
            {services.map((s) => (
              <li key={s} className="text-xs text-gray-600 hover:text-orange cursor-pointer transition-colors">
                {s}
              </li>
            ))}
          </ul>
        </div>

        {/* Furniture */}
        <div>
          <h4 className="text-xs font-semibold text-navy uppercase tracking-widest mb-4">
            Furniture
          </h4>
          <ul className="flex flex-col gap-2">
            {furniture.map((f) => (
              <li key={f} className="text-xs text-gray-600 hover:text-orange cursor-pointer transition-colors">
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* Follow Us */}
        <div>
          <h4 className="text-xs font-semibold text-navy uppercase tracking-widest mb-4">
            Follow Us
          </h4>
          <ul className="flex flex-col gap-2">
            {social.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2 text-xs text-gray-600 hover:text-orange cursor-pointer transition-colors"
              >
                <Icon size={13} />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-gray-300 flex flex-col sm:flex-row justify-between items-center gap-3">
        <p className="text-[10px] text-gray-600">Copyright © 2026</p>
        <div className="flex gap-6">
          <span className="text-[10px] text-gray-600 hover:text-orange cursor-pointer transition-colors">
            Terms &amp; Conditions
          </span>
          <span className="text-[10px] text-gray-600 hover:text-orange cursor-pointer transition-colors">
            Privacy Policy
          </span>
        </div>
      </div>
    </footer>
  );
}
