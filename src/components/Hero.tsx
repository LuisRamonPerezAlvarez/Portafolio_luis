import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Mail, MapPin } from 'lucide-react';
import { ContactInfo } from '../types';

interface HeroProps {
  profile: {
    name: string;
    role: string;
    bio: string;
  };
  contact: ContactInfo;
}

export default function Hero({ profile, contact }: HeroProps) {
  const handleScrollTo = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-[#FBFBF9] dark:bg-[#121212] border-b border-[#1A1A1A] dark:border-[#FBFBF9]/20 transition-colors duration-300"
    >
      {/* Editorial Watermark Lines/Grid instead of generic blobs */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="absolute top-0 left-1/3 bottom-0 w-[1px] bg-[#1A1A1A] dark:bg-[#FBFBF9]" />
        <div className="absolute top-0 right-1/3 bottom-0 w-[1px] bg-[#1A1A1A] dark:bg-[#FBFBF9]" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Name Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-4"
        >
          <h1 className="text-4xl sm:text-7xl font-serif font-light tracking-tight text-[#1A1A1A] dark:text-[#FBFBF9] leading-none mb-2">
            {profile.name}
          </h1>
        </motion.div>

        {/* Role Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-8"
        >
          <h2 className="text-xs sm:text-sm font-bold uppercase tracking-[0.3em] text-[#1A1A1A]/60 dark:text-[#FBFBF9]/60">
            {profile.role}
          </h2>
        </motion.div>

        {/* Brief Bio */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-2xl mx-auto mb-12"
        >
          <p className="text-lg sm:text-xl font-serif italic text-slate-800 dark:text-slate-200 leading-relaxed font-light">
            "{profile.bio}"
          </p>
        </motion.div>

        {/* Interactive Badges / Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-12 text-[10px] uppercase tracking-widest text-[#1A1A1A] dark:text-[#FBFBF9] font-bold"
        >
          <div className="flex items-center space-x-2 bg-transparent px-3 py-2 border border-[#1A1A1A] dark:border-[#FBFBF9]/30 rounded-none">
            <MapPin className="w-3.5 h-3.5 text-[#1A1A1A] dark:text-[#FBFBF9]" />
            <span>{contact.location}</span>
          </div>
          <div className="flex items-center space-x-2 bg-[#1A1A1A] dark:bg-[#FBFBF9] text-[#FBFBF9] dark:text-[#121212] px-3 py-2 border border-[#1A1A1A] dark:border-[#FBFBF9] rounded-none">
            <span className="w-1.5 h-1.5 rounded-none bg-emerald-400 dark:bg-emerald-500 animate-pulse" />
            <span>DISPONIBLE PARA PROYECTOS</span>
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={(e) => handleScrollTo(e, '#proyectos')}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 py-4 bg-[#1A1A1A] dark:bg-[#FBFBF9] hover:bg-[#1A1A1A]/90 dark:hover:bg-[#FBFBF9]/90 text-white dark:text-[#121212] font-bold uppercase tracking-widest text-xs rounded-none transition-all duration-200 cursor-pointer border border-[#1A1A1A] dark:border-[#FBFBF9]"
          >
            <span>Ver Proyectos</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={(e) => handleScrollTo(e, '#contacto')}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 py-4 bg-transparent hover:bg-[#1A1A1A]/5 dark:hover:bg-[#FBFBF9]/5 text-[#1A1A1A] dark:text-[#FBFBF9] font-bold uppercase tracking-widest text-xs rounded-none border border-[#1A1A1A] dark:border-[#FBFBF9]/30 transition-all duration-200 cursor-pointer"
          >
            <Mail className="w-4 h-4" />
            <span>Contáctame</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
