import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Cpu, ArrowRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  onLaunchApp: () => void;
}

// Memoize individual NavLink to avoid re-rendering
const NavLink: React.FC<{ item: string; onClick: () => void }> = React.memo(({ item, onClick }) => (
  <button
    onClick={onClick}
    className="relative text-sm font-medium text-mint/80 hover:text-arctic transition-colors duration-150 py-2 group focus:outline-none focus:text-forsythia"
  >
    {item}
    <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-forsythia transition-all duration-150 group-hover:w-full" />
  </button>
));

NavLink.displayName = 'NavLink';

export const Navbar: React.FC<NavbarProps> = React.memo(({ onLaunchApp }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (window.scrollY > 20) {
            setIsScrolled(true);
          } else {
            setIsScrolled(false);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    // Use passive scroll event listener to boost scrolling performance and eliminate main-thread blocking
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = useCallback((id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  }, []);

  const navItems = useMemo(() => ['Features', 'Pricing', 'Testimonials', 'FAQ'], []);

  const handleLogoClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <header
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-350 ${
        isScrolled 
          ? 'glass py-4 shadow-lg border-b border-mint/10' 
          : 'bg-transparent py-6 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a 
          href="#" 
          className="flex items-center gap-3 group focus:outline-none"
          onClick={handleLogoClick}
          aria-label="FlowMind AI Home"
        >
          <div className="w-10 h-10 rounded-xl bg-nocturnal border border-mint/20 flex items-center justify-center transition-all duration-300 group-hover:border-forsythia/50 group-hover:glass-glow">
            <Cpu className="w-5 h-5 text-forsythia transition-transform duration-300 group-hover:scale-110" />
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-lg font-bold tracking-tight text-gradient">
              FLOWMIND
            </span>
            <span className="text-[10px] font-mono text-mint/60 tracking-wider -mt-1 uppercase">
              AI Data Engine
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
          {navItems.map((item) => (
            <NavLink
              key={item}
              item={item}
              onClick={() => scrollToSection(item.toLowerCase())}
            />
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={onLaunchApp}
            className="group relative inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-xs font-mono font-bold tracking-wider uppercase bg-forsythia text-oceanic hover:bg-saffron transition-all duration-150 overflow-hidden focus:outline-none focus:ring-2 focus:ring-forsythia focus:ring-offset-2"
            aria-label="Launch FlowMind AI application workspace"
          >
            <span className="relative z-10 flex items-center gap-2">
              Launch App
              <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
            </span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(prev => !prev)}
          className="md:hidden p-2 text-mint hover:text-arctic focus:outline-none focus:ring-2 focus:ring-forsythia rounded-lg"
          aria-label={isMobileMenuOpen ? 'Close Menu' : 'Open Menu'}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`md:hidden fixed inset-x-0 top-[73px] glass border-b border-mint/10 transition-all duration-300 ease-in-out origin-top ${
          isMobileMenuOpen 
            ? 'opacity-100 scale-y-100 pointer-events-auto h-screen' 
            : 'opacity-0 scale-y-0 pointer-events-none h-0'
        }`}
      >
        <div className="flex flex-col p-6 gap-6">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase())}
              className="text-left text-lg font-medium text-mint/80 hover:text-arctic py-2 border-b border-mint/5 focus:outline-none focus:text-forsythia"
            >
              {item}
            </button>
          ))}
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              onLaunchApp();
            }}
            className="flex items-center justify-center gap-2 w-full py-4 rounded-xl font-mono font-bold uppercase tracking-wider bg-forsythia text-oceanic hover:bg-saffron transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-forsythia"
          >
            Launch App
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
});

Navbar.displayName = 'Navbar';
