import { useState, useRef, useEffect } from "react";
import { ShoppingCart, ChevronDown, Menu, X } from 'lucide-react';

const furnitureItems = [
  { label: "Sofa", value: "sofa" },
  { label: "Bed", value: "bed" },
  { label: "Dining Table", value: "dining-table" },
  { label: "Wardrobe", value: "wardrobe" },
  { label: "Chair", value: "chair" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (!dropdownRef.current?.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <nav className="absolute top-0 left-0 w-full z-50 px-12 py-5 flex items-center justify-between">
      {/* Logo */}
      <p href="#" className="text-white text-2xl font-semibold uppercase tracking-widest cursor-pointer">Panto</p>

      {/* Desktop Nav Links */}
      <ul className="hidden md:flex items-center gap-18 text-white text-md font-normal">

        {/* Furniture Dropdown */}
        <li ref={dropdownRef} className="relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-1 cursor-pointer hover:text-orange transition-colors"
          >
            Furniture
            <ChevronDown
              size={14}
              className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
            />
          </button>

          {/* Dropdown Menu */}
          {isOpen && (
            <ul className="absolute top-full left-0 mt-2 w-40 bg-white text-navy rounded-md shadow-lg z-50 overflow-hidden">
              {furnitureItems.map((item) => (
                <li key={item.value}>

                  <a href={`#${item.value}`}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-2 text-sm hover:bg-orange hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </li>

        <li>
          <a href="#" className="cursor-pointer hover:text-orange transition-colors">Shop</a>
        </li>
        <li>
          <a href="#" className="cursor-pointer hover:text-orange transition-colors">About Us</a>
        </li>
        <li>
          <a href="#" className="cursor-pointer hover:text-orange transition-colors">Contact</a>
        </li>
      </ul >

      {/* Cart Icon */}
      < div className="hidden md:flex items-center gap-4" >
        <div className="relative cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-navy border-gray-200 border-2 flex items-center justify-center text-white hover:text-orange hover:border-orange transition-all">
            <ShoppingCart size={20} className="text-inherit" />
          </div>
          <span className="absolute -top-1 -right-1 bg-orange text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">
            2
          </span>
        </div>
      </div >

      {/* Mobile Menu Toggle */}
      < button className="md:hidden text-white" onClick={() => setMenuOpen(!menuOpen)
      }>
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button >

      {/* Mobile Menu */}
      {
        menuOpen && (
          <div className="absolute top-full left-0 w-full py-1 px-3 md:hidden">
            <div className="bg-white rounded-xl py-6 px-8 flex flex-col gap-4 text-sm font-medium">
              <a href="#" onClick={() => setMenuOpen(false)} className="cursor-pointer text-navy hover:text-orange transition-all">Shop</a>
              <span className="cursor-pointer text-navy hover:text-orange transition-all">Furniture</span>
              <a href="#" onClick={() => setMenuOpen(false)} className="cursor-pointer text-navy hover:text-orange transition-all">About Us</a>
              <a href="#" onClick={() => setMenuOpen(false)} className="cursor-pointer text-navy hover:text-orange transition-all">Contact</a>
            </div>
          </div>
        )
      }
    </nav >
  );
}
