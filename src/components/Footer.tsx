import { Code2, Github, Mail } from 'lucide-react';
import { ContactInfo } from '../types';

interface FooterProps {
  name: string;
  contact: ContactInfo;
}

export default function Footer({ name, contact }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1A1A1A] dark:bg-[#0b0b0b] text-[#FBFBF9]/80 py-16 border-t border-[#1A1A1A] dark:border-[#FBFBF9]/10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#FBFBF9]/15">
          
          {/* Brand/Credits */}
          <div className="flex items-center space-x-3.5">
            <div className="w-9 h-9 rounded-none bg-[#FBFBF9] flex items-center justify-center text-[#1A1A1A] font-bold text-base font-mono">
              LP
            </div>
            <div>
              <span className="block font-serif italic text-white text-lg leading-none mb-1.5 font-semibold">
                {name}
              </span>
              <span className="text-[9px] text-[#FBFBF9]/60 font-mono font-bold uppercase tracking-[0.2em] block">
                Portafolio de Programación • Estudiante
              </span>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-3">
            <a
              href={`mailto:${contact.email}`}
              className="w-8 h-8 rounded-none bg-transparent hover:bg-[#FBFBF9] text-[#FBFBF9] hover:text-[#1A1A1A] flex items-center justify-center transition-colors border border-[#FBFBF9]/20"
              title="Enviar Correo"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={contact.github}
              target="_blank"
              referrerPolicy="no-referrer"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-none bg-transparent hover:bg-[#FBFBF9] text-[#FBFBF9] hover:text-[#1A1A1A] flex items-center justify-center transition-colors border border-[#FBFBF9]/20"
              title="Perfil de GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>

        </div>

        {/* Bottom Credits */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-[9px] uppercase tracking-widest font-mono text-[#FBFBF9]/50 text-center">
          <p>© {currentYear} {name}. Todos los derechos reservados.</p>
          <div className="flex items-center space-x-1.5">
            <Code2 className="w-3.5 h-3.5" />
            <span>Creado con React, Vite y Tailwind CSS</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
