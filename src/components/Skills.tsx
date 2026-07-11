import React from 'react';
import { Code } from 'lucide-react';
import { Skill } from '../types';

interface SkillsProps {
  skills: Skill[];
}

export default function Skills({ skills }: SkillsProps) {
  const categories = [
    { key: 'frontend', name: 'Frontend' },
    { key: 'backend', name: 'Backend' },
    { key: 'database', name: 'Bases de Datos' },
    { key: 'tools', name: 'Herramientas' },
  ];

  // Group skills by category for better display
  const getSkillsByCategory = (catKey: string) => {
    return skills.filter(s => s.category === catKey);
  };

  return (
    <section id="habilidades" className="py-24 bg-[#FBFBF9] dark:bg-[#121212] border-b border-[#1A1A1A] dark:border-[#FBFBF9]/20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left max-w-3xl mb-16">
          <div className="inline-flex items-center space-x-2 bg-transparent border border-[#1A1A1A] dark:border-[#FBFBF9] rounded-none px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-[#1A1A1A] dark:text-[#FBFBF9] mb-4">
            <Code className="w-3.5 h-3.5" />
            <span>Habilidades / Stack</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif text-[#1A1A1A] dark:text-[#FBFBF9] leading-tight font-light">
            Mi Stack <span className="italic">Tecnológico</span>
          </h2>
          <p className="mt-4 text-sm uppercase tracking-wider text-[#1A1A1A]/60 dark:text-[#FBFBF9]/60 font-bold">
            Tecnologías y lenguajes de programación que he estudiado y aplicado en proyectos.
          </p>
        </div>

        {/* Skills Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => {
            const catSkills = getSkillsByCategory(cat.key);
            if (catSkills.length === 0) return null;

            return (
              <div 
                key={cat.key} 
                className="bg-transparent rounded-none p-6 border border-[#1A1A1A] dark:border-[#FBFBF9]/30 hover:bg-[#F3F3F1] dark:hover:bg-[#1C1C1C] transition-colors duration-200"
              >
                <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#1A1A1A]/10 dark:border-[#FBFBF9]/10">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-[#1A1A1A] dark:text-[#FBFBF9]">
                    {cat.name}
                  </h3>
                  <span className="text-[10px] text-[#1A1A1A]/60 dark:text-[#FBFBF9]/60 font-mono font-bold uppercase tracking-wider">
                    {catSkills.length} {catSkills.length === 1 ? 'Ítem' : 'Ítems'}
                  </span>
                </div>

                <div className="space-y-6">
                  {catSkills.map((skill) => {
                    return (
                      <div key={skill.name} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold uppercase tracking-wide text-[#1A1A1A] dark:text-[#FBFBF9]">{skill.name}</span>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A]/60 dark:text-[#FBFBF9]/60 font-mono">
                            {skill.level === 5 ? 'Nivel V' : skill.level === 4 ? 'Nivel IV' : skill.level === 3 ? 'Nivel III' : skill.level === 2 ? 'Nivel II' : 'Nivel I'}
                          </span>
                        </div>

                        {/* Skill Level Bar */}
                        <div className="w-full h-[3px] bg-[#1A1A1A]/10 dark:bg-[#FBFBF9]/10 rounded-none overflow-hidden">
                          <div
                            className="h-full rounded-none bg-[#1A1A1A] dark:bg-[#FBFBF9] transition-all duration-500"
                            style={{ width: `${(skill.level / 5) * 100}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
