import { motion } from 'motion/react';
import { User, BookOpen, Rocket, Award, Edit3 } from 'lucide-react';

interface AboutProps {
  profile: {
    name: string;
    aboutDetailed: string;
    role: string;
  };
}

export default function About({ profile }: AboutProps) {
  const cards = [
    {
      icon: BookOpen,
      iconColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      title: 'Educación',
      description: 'Estudiante universitario de informática enfocado en adquirir bases sólidas de ingeniería de software.',
    },
    {
      icon: Rocket,
      iconColor: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      title: 'Enfoque',
      description: 'Desarrollo web moderno, automatización, diseño de interfaces de usuario y soluciones prácticas.',
    },
    {
      icon: Award,
      iconColor: 'text-amber-600',
      bgColor: 'bg-amber-50',
      title: 'Objetivo',
      description: 'Desarrollar productos interactivos que impacten positivamente y seguir creciendo como desarrollador.',
    },
  ];

  return (
    <section id="sobre-mi" className="py-24 bg-[#FBFBF9] dark:bg-[#121212] border-b border-[#1A1A1A] dark:border-[#FBFBF9]/20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left max-w-3xl mb-16">
          <div className="inline-flex items-center space-x-2 bg-transparent border border-[#1A1A1A] dark:border-[#FBFBF9] rounded-none px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-[#1A1A1A] dark:text-[#FBFBF9] mb-4">
            <User className="w-3.5 h-3.5" />
            <span>Sobre Mí / Historial</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif text-[#1A1A1A] dark:text-[#FBFBF9] leading-tight font-light">
            Mi Trayectoria como <span className="italic">Programador</span>
          </h2>
          <p className="mt-4 text-sm uppercase tracking-wider text-[#1A1A1A]/60 dark:text-[#FBFBF9]/60 font-bold">
            Formación, motivación y objetivos en el sector tecnológico.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Detailed Biography Card */}
          <div className="lg:col-span-7 bg-transparent rounded-none p-6 sm:p-10 border border-[#1A1A1A] dark:border-[#FBFBF9]/30 shadow-none">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-12 h-12 bg-[#1A1A1A] dark:bg-[#FBFBF9] text-white dark:text-[#121212] rounded-none flex items-center justify-center font-bold text-lg font-mono">
                LR
              </div>
              <div>
                <h3 className="text-xl font-bold uppercase tracking-wider text-[#1A1A1A] dark:text-[#FBFBF9]">{profile.name}</h3>
                <p className="text-xs font-mono text-[#1A1A1A]/60 dark:text-[#FBFBF9]/60 font-medium">{profile.role}</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none text-slate-800 dark:text-slate-200 leading-relaxed text-sm sm:text-base space-y-4 font-serif">
              <p className="text-lg leading-relaxed font-light">{profile.aboutDetailed}</p>
            </div>

            {/* Custom Interactive Elements (Milestones / Soft Skills) */}
            <div className="mt-10 pt-8 border-t border-[#1A1A1A] dark:border-[#FBFBF9]/10 grid grid-cols-2 gap-4">
              <div>
                <span className="block text-4xl font-serif font-bold italic text-[#1A1A1A] dark:text-[#FBFBF9]">7+</span>
                <span className="text-[10px] uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">Proyectos Clave</span>
              </div>
              <div>
                <span className="block text-4xl font-serif font-bold italic text-[#1A1A1A] dark:text-[#FBFBF9]">100%</span>
                <span className="text-[10px] uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">Motivación y Empeño</span>
              </div>
            </div>
          </div>

          {/* Quick Pillar Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {cards.map((card, idx) => {
              const IconComponent = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="bg-transparent rounded-none p-6 border border-[#1A1A1A] dark:border-[#FBFBF9]/30 shadow-none flex items-start space-x-4 hover:bg-[#F3F3F1] dark:hover:bg-[#1C1C1C] transition-colors duration-200"
                >
                  <div className="p-3 bg-[#1A1A1A] dark:bg-[#FBFBF9] text-white dark:text-[#121212] rounded-none shrink-0">
                    <IconComponent className="w-5 h-5 text-[#FBFBF9] dark:text-[#121212]" />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase tracking-wider text-[#1A1A1A] dark:text-[#FBFBF9] text-sm mb-2">{card.title}</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-serif italic">{card.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
