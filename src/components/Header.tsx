import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import profileImage from '../assets/profile.png';

interface HeaderProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export default function Header({ theme, toggleTheme }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Sobre Mí', href: '#sobre-mi' },
    { name: 'Habilidades', href: '#habilidades' },
    { name: 'Proyectos', href: '#proyectos' },
    { name: 'Contacto', href: '#contacto' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // height of fixed header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsOpen(false);
    }
  };

  return (
    <header
      id="header-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#FBFBF9]/95 dark:bg-[#121212]/95 backdrop-blur-xs border-b border-[#1A1A1A] dark:border-[#FBFBF9]/20 py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Branding */}
          <a 
            href="#inicio" 
            onClick={(e) => handleNavClick(e, '#inicio')}
            className="flex items-center space-x-3 group"
          >
            <img
              src={profileImage}
              alt="Luís Pérez"
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-md object-cover border border-[#1A1A1A] dark:border-[#FBFBF9]/30 shadow-xs transition-all duration-300 group-hover:scale-105 group-hover:opacity-90"
            />
            <div className="flex flex-col">
              <span className="font-serif italic text-lg text-[#1A1A1A] dark:text-[#FBFBF9] leading-none mb-1 font-semibold">
                Luís Pérez
              </span>
              <span className="text-[9px] text-[#1A1A1A]/60 dark:text-[#FBFBF9]/60 font-bold uppercase tracking-[0.2em]">Vol. 01 / Portfolio</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="px-3.5 py-1.5 text-[11px] uppercase tracking-widest font-bold text-[#1A1A1A]/70 dark:text-[#FBFBF9]/70 hover:text-[#1A1A1A] dark:hover:text-[#FBFBF9] hover:border-b-2 hover:border-[#1A1A1A] dark:hover:border-[#FBFBF9] transition-all duration-150"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Right Controls: Theme Toggle */}
          <div className="hidden md:flex items-center space-x-3">
            <button
              onClick={toggleTheme}
              className="flex items-center justify-center p-2 rounded-none border border-[#1A1A1A] dark:border-[#FBFBF9] text-[#1A1A1A] dark:text-[#FBFBF9] hover:bg-[#1A1A1A] hover:text-[#FBFBF9] dark:hover:bg-[#FBFBF9] dark:hover:text-[#121212] transition-colors duration-200 cursor-pointer"
              title={theme === 'dark' ? 'Cambiar a Modo Claro' : 'Cambiar a Modo Oscuro'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center space-x-2 md:hidden">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-none border border-[#1A1A1A] dark:border-[#FBFBF9] text-[#1A1A1A] dark:text-[#FBFBF9] hover:bg-[#1A1A1A] hover:text-[#FBFBF9] dark:hover:bg-[#FBFBF9] dark:hover:text-[#121212] transition-colors duration-200"
              title="Cambiar tema"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-none border border-[#1A1A1A] dark:border-[#FBFBF9] text-[#1A1A1A] dark:text-[#FBFBF9] hover:bg-[#1A1A1A] hover:text-[#FBFBF9] dark:hover:bg-[#FBFBF9] dark:hover:text-[#121212] transition-colors focus:outline-hidden"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#FBFBF9] dark:bg-[#121212] border-b border-[#1A1A1A] dark:border-[#FBFBF9]/20 shadow-lg px-4 pt-2 pb-6 space-y-1 absolute top-full left-0 right-0 z-40 transition-all duration-200">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="block px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#1A1A1A] dark:text-[#FBFBF9] hover:bg-[#1A1A1A]/5 dark:hover:bg-[#FBFBF9]/5 rounded-none transition-all"
            >
              {item.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
