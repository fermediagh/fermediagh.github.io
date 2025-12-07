import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAVIGATION_LINKS } from '../constants';

interface NavigationProps {
  logoUrl: string | null;
}

const Navigation: React.FC<NavigationProps> = ({ logoUrl }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled 
          ? 'bg-background/90 backdrop-blur-md border-white/10 py-2' 
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex flex-col group relative z-50">
          {logoUrl ? (
            <img 
              src={logoUrl} 
              alt="fermediagh" 
              className="h-20 md:h-28 w-auto object-contain transition-transform group-hover:scale-105" 
            />
          ) : (
            <div className="flex flex-col items-start select-none">
              <div className="font-display font-bold text-4xl md:text-5xl tracking-tight leading-none">
                <span className="text-[#4361ee]">fer</span>
                <span className="text-primary">media</span>
                <span className="text-[#4361ee]">gh</span>
              </div>
              <span className="text-[0.65rem] md:text-[0.75rem] uppercase tracking-[0.4em] text-gray-400 mt-1 ml-1 group-hover:text-primary transition-colors w-full text-justify">
                creative solutions
              </span>
            </div>
          )}
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {NAVIGATION_LINKS.map((link) => (
            <a 
              key={link.label} 
              href={link.href}
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative after:content-[''] after:absolute after:w-0 after:h-[2px] after:bg-primary after:left-0 after:-bottom-1 after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
          <a 
            href="#contact" 
            className="px-6 py-2.5 bg-white text-black font-semibold text-sm rounded-sm hover:bg-primary hover:text-white transition-all transform hover:scale-105 shadow-[0_0_15px_rgba(255,255,255,0.1)]"
          >
            Start Project
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white p-2 relative z-50"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-background/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center gap-8 animate-fade-in md:hidden">
          {NAVIGATION_LINKS.map((link) => (
            <a 
              key={link.label} 
              href={link.href}
              className="text-3xl font-display font-bold text-gray-300 hover:text-primary transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a 
            href="#contact" 
            onClick={() => setIsOpen(false)}
            className="mt-8 px-8 py-4 bg-white text-black font-bold text-xl rounded-sm hover:bg-primary hover:text-white transition-colors"
          >
            Start Project
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navigation;