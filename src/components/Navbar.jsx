import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Studio', href: '#studio' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
    { name: 'FAQs', href: '#faqs' },
  ];

  return (
    <nav className="relative z-50 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto w-full">
      <div className="flex items-center">
        <span className="text-xl font-bold font-display tracking-tight">Elementum</span>
      </div>
      
      <div className="hidden md:flex items-center space-x-12">
        {navLinks.map((link) => (
          <a key={link.name} href={link.href} className="text-sm font-medium hover:text-gray-600 transition-colors">
            {link.name}
          </a>
        ))}
      </div>
      
      <div className="flex items-center">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors md:hidden z-50"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <div className="hidden md:block w-8 h-[2px] bg-black"></div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 p-8 flex flex-col space-y-6 md:hidden shadow-xl animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsOpen(false)}
              className="text-lg font-bold font-display tracking-tight hover:text-gray-600 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
