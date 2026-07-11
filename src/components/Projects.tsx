import React, { useState } from 'react';
import { Briefcase, ExternalLink, Code2, Eye, X } from 'lucide-react';
import { Project } from '../types';

interface ProjectsProps {
  projects: Project[];
}

export default function Projects({ projects }: ProjectsProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const webProjects = projects.filter(p => p.category === 'web');
  const terrariaProjects = projects.filter(p => p.category === 'terraria');

  const renderProjectCard = (project: Project) => (
    <div
      key={project.id}
      onClick={() => setSelectedProject(project)}
      className="group bg-transparent rounded-none p-6 sm:p-8 border border-[#1A1A1A] dark:border-[#FBFBF9]/30 hover:bg-[#F3F3F1] dark:hover:bg-[#1C1C1C] shadow-none transition-all duration-300 flex flex-col justify-between cursor-pointer relative overflow-hidden"
    >
      <div>
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-none bg-[#1A1A1A] dark:bg-[#FBFBF9] flex items-center justify-center text-[#FBFBF9] dark:text-[#121212] border border-[#1A1A1A] dark:border-[#FBFBF9] group-hover:bg-[#FBFBF9] dark:group-hover:bg-[#121212] group-hover:text-[#1A1A1A] dark:group-hover:text-[#FBFBF9] transition-colors duration-300">
              <Code2 className="w-4.5 h-4.5" />
            </div>
            <h3 className="text-base font-bold uppercase tracking-wider text-[#1A1A1A] dark:text-[#FBFBF9] group-hover:underline">
              {project.title}
            </h3>
          </div>

          {project.featured && (
            <span className="bg-[#1A1A1A] dark:bg-[#FBFBF9] text-[#FBFBF9] dark:text-[#121212] border border-[#1A1A1A] dark:border-[#FBFBF9] rounded-none px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-widest">
              Destacado
            </span>
          )}
        </div>

        <p className="text-slate-800 dark:text-slate-300 text-sm font-serif italic font-light leading-relaxed mb-6">
          {project.description}
        </p>
      </div>

      <div>
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 bg-[#1A1A1A]/5 dark:bg-[#FBFBF9]/5 text-[#1A1A1A] dark:text-[#FBFBF9] rounded-none text-[10px] font-bold uppercase tracking-wider border border-[#1A1A1A]/10 dark:border-[#FBFBF9]/10"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Footer action link */}
        <div className="flex items-center justify-between pt-4 border-t border-[#1A1A1A]/10 dark:border-[#FBFBF9]/10">
          <span className="inline-flex items-center space-x-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 group-hover:text-[#1A1A1A] dark:group-hover:text-[#FBFBF9] transition-colors">
            <Eye className="w-4.5 h-4.5" />
            <span>Ver Detalles</span>
          </span>
          
          <div className="flex items-center space-x-2">
            {project.steamUrl && (
              <a
                href={project.steamUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center space-x-1 px-3 py-1.5 border border-[#1A1A1A] dark:border-[#FBFBF9] hover:bg-[#1A1A1A] dark:hover:bg-[#FBFBF9] hover:text-[#FBFBF9] dark:hover:text-[#121212] font-bold text-[9px] uppercase tracking-wider transition-colors duration-200"
              >
                <span>Ver en Steam Workshop</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
            <div className="w-7 h-7 rounded-none bg-transparent border border-[#1A1A1A] dark:border-[#FBFBF9] flex items-center justify-center text-[#1A1A1A] dark:text-[#FBFBF9] group-hover:bg-[#1A1A1A] dark:group-hover:bg-[#FBFBF9] group-hover:text-[#FBFBF9] dark:group-hover:text-[#121212] transition-all duration-300">
              <ExternalLink className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section id="proyectos" className="py-24 bg-[#FBFBF9] dark:bg-[#121212] border-b border-[#1A1A1A] dark:border-[#FBFBF9]/20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left max-w-3xl mb-16">
          <div className="inline-flex items-center space-x-2 bg-transparent border border-[#1A1A1A] dark:border-[#FBFBF9] rounded-none px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-[#1A1A1A] dark:text-[#FBFBF9] mb-4">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Portafolio / Obras</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif text-[#1A1A1A] dark:text-[#FBFBF9] leading-tight font-light">
            Mis <span className="italic">Proyectos</span>
          </h2>
          <p className="mt-4 text-sm uppercase tracking-wider text-[#1A1A1A]/60 dark:text-[#FBFBF9]/60 font-bold">
            Una colección de aplicaciones web y mods para videojuegos en los que he estado trabajando recientemente.
          </p>
        </div>

        {/* Subsection 1: Academic and Development Projects */}
        <div className="mb-8">
          <h3 className="text-xl sm:text-2xl font-serif text-[#1A1A1A] dark:text-[#FBFBF9] font-light">
            Proyectos <span className="italic">Académicos y de Desarrollo</span>
          </h3>
          <p className="mt-2 text-xs uppercase tracking-wider text-[#1A1A1A]/60 dark:text-[#FBFBF9]/60 font-bold max-w-2xl">
            Sistemas e iniciativas desarrolladas para resolver problemas reales mediante código web, bases de datos e integraciones.
          </p>
        </div>

        {/* Web Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {webProjects.map(renderProjectCard)}
        </div>

        {/* Separator */}
        <div className="border-t border-[#1A1A1A]/10 dark:border-[#FBFBF9]/10 my-16" />

        {/* Subsection 2: Terraria Mods */}
        <div className="mb-8">
          <h3 className="text-xl sm:text-2xl font-serif text-[#1A1A1A] dark:text-[#FBFBF9] font-light">
            Mods de <span className="italic">Terraria</span>
          </h3>
          <p className="mt-2 text-xs uppercase tracking-wider text-[#1A1A1A]/60 dark:text-[#FBFBF9]/60 font-bold max-w-2xl">
            Proyectos personales desarrollados en C# con tModLoader para Terraria y publicados o preparados para Steam Workshop.
          </p>
        </div>

        {/* Terraria Mods Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {terrariaProjects.map(renderProjectCard)}
        </div>

        {/* Project Detail Modal */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-xs">
            <div className="bg-[#FBFBF9] dark:bg-[#121212] rounded-none max-w-2xl w-full p-6 sm:p-10 border border-[#1A1A1A] dark:border-[#FBFBF9]/30 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 bg-[#1A1A1A]/5 dark:bg-[#FBFBF9]/5 hover:bg-[#1A1A1A]/15 dark:hover:bg-[#FBFBF9]/15 text-slate-500 hover:text-slate-900 dark:text-slate-300 dark:hover:text-[#FBFBF9] border border-transparent hover:border-[#1A1A1A] dark:hover:border-[#FBFBF9] rounded-none transition-colors"
                aria-label="Cerrar modal"
              >
                <X className="w-4.5 h-4.5" />
              </button>

              <div className="flex items-center space-x-4 mb-6 pb-4 border-b border-[#1A1A1A]/10 dark:border-[#FBFBF9]/10">
                <div className="w-10 h-10 bg-[#1A1A1A] dark:bg-[#FBFBF9] flex items-center justify-center text-[#FBFBF9] dark:text-[#121212] rounded-none border border-[#1A1A1A] dark:border-[#FBFBF9]">
                  <Code2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-serif text-[#1A1A1A] dark:text-[#FBFBF9] font-light leading-tight">
                    {selectedProject.title}
                  </h3>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A]/60 dark:text-[#FBFBF9]/60 font-mono">
                      {selectedProject.category === 'terraria' ? 'Mod de Videojuego' : 'Proyecto de Desarrollo'} / Pág. 01
                    </span>
                    {selectedProject.featured && (
                      <span className="text-[9px] bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-200 px-1.5 py-0.2 rounded-none border border-amber-200 dark:border-amber-800 font-bold uppercase">Destacado</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Tag Pill List */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 bg-[#1A1A1A]/5 dark:bg-[#FBFBF9]/5 text-[#1A1A1A] dark:text-[#FBFBF9] rounded-none text-[10px] font-bold uppercase tracking-wider border border-[#1A1A1A]/10 dark:border-[#FBFBF9]/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Main Explanatory Block */}
              <div className="space-y-4 text-slate-800 dark:text-slate-200 text-sm sm:text-base leading-relaxed mb-8 font-serif">
                <p className="font-medium text-[#1A1A1A] dark:text-[#FBFBF9] text-lg font-serif italic">
                  "{selectedProject.description}"
                </p>
                {selectedProject.longDescription && (
                  <div className="pt-4 border-t border-[#1A1A1A]/10 dark:border-[#FBFBF9]/10">
                    <h4 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2 font-mono">Desglose Técnico</h4>
                    <p className="text-slate-700 dark:text-slate-300 text-sm font-serif font-light leading-relaxed">
                      {selectedProject.longDescription}
                    </p>
                  </div>
                )}
              </div>

              {/* Action row inside Modal */}
              <div className="flex justify-end gap-3 pt-4 border-t border-[#1A1A1A]/10 dark:border-[#FBFBF9]/10">
                {selectedProject.steamUrl && (
                  <a
                    href={selectedProject.steamUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 bg-transparent hover:bg-[#1A1A1A]/5 dark:hover:bg-[#FBFBF9]/5 text-[#1A1A1A] dark:text-[#FBFBF9] font-bold text-[10px] uppercase tracking-widest rounded-none transition-colors border border-[#1A1A1A] dark:border-[#FBFBF9]"
                  >
                    Ver en Steam Workshop
                  </a>
                )}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-6 py-2.5 bg-[#1A1A1A] dark:bg-[#FBFBF9] hover:bg-[#1A1A1A]/80 dark:hover:bg-[#FBFBF9]/80 text-[#FBFBF9] dark:text-[#121212] font-bold text-[10px] uppercase tracking-widest rounded-none transition-colors cursor-pointer border border-[#1A1A1A] dark:border-[#FBFBF9]"
                >
                  Entendido
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
