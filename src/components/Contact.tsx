import React, { useState } from 'react';
import { Mail, Github, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { ContactInfo } from '../types';

interface ContactProps {
  contact: ContactInfo;
}

export default function Contact({ contact }: ContactProps) {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderMessage, setSenderMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !senderMessage.trim()) return;

    setIsSubmitting(true);

    // Simulate sending message
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setSenderName('');
      setSenderEmail('');
      setSenderMessage('');

      // Auto clear alert
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1200);
  };

  return (
    <section id="contacto" className="py-24 bg-[#FBFBF9] dark:bg-[#121212] border-b border-[#1A1A1A] dark:border-[#FBFBF9]/20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left max-w-3xl mb-16">
          <div className="inline-flex items-center space-x-2 bg-transparent border border-[#1A1A1A] dark:border-[#FBFBF9] rounded-none px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-[#1A1A1A] dark:text-[#FBFBF9] mb-4">
            <Mail className="w-3.5 h-3.5" />
            <span>Contacto / Correspondencia</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif text-[#1A1A1A] dark:text-[#FBFBF9] leading-tight font-light">
            Ponte en <span className="italic">Contacto</span>
          </h2>
          <p className="mt-4 text-sm uppercase tracking-wider text-[#1A1A1A]/60 dark:text-[#FBFBF9]/60 font-bold">
            ¿Tienes alguna pregunta, propuesta o proyecto académico en el que podamos colaborar? ¡Escríbeme!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-transparent rounded-none p-6 sm:p-10 border border-[#1A1A1A] dark:border-[#FBFBF9]/30">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#1A1A1A] dark:text-[#FBFBF9] mb-8 pb-3 border-b border-[#1A1A1A]/10 dark:border-[#FBFBF9]/10">Información de Contacto</h3>
              
              <div className="space-y-8">
                
                {/* Email detail */}
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-[#1A1A1A] dark:bg-[#FBFBF9] text-white dark:text-[#121212] rounded-none shrink-0 border border-[#1A1A1A] dark:border-[#FBFBF9]">
                    <Mail className="w-4.5 h-4.5" />
                  </div>
                  <div className="w-full">
                    <span className="block text-[10px] uppercase tracking-wider font-bold text-[#1A1A1A]/55 dark:text-[#FBFBF9]/55 mb-1">Correo Electrónico</span>
                    <a 
                      href={`mailto:${contact.email}`}
                      className="text-[#1A1A1A] dark:text-[#FBFBF9] hover:underline font-serif italic text-base transition-colors break-all"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>

                {/* GitHub link detail */}
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-[#1A1A1A] dark:bg-[#FBFBF9] text-white dark:text-[#121212] rounded-none shrink-0 border border-[#1A1A1A] dark:border-[#FBFBF9]">
                    <Github className="w-4.5 h-4.5" />
                  </div>
                  <div className="w-full">
                    <span className="block text-[10px] uppercase tracking-wider font-bold text-[#1A1A1A]/55 dark:text-[#FBFBF9]/55 mb-1">GitHub</span>
                    <a 
                      href={contact.github}
                      target="_blank"
                      referrerPolicy="no-referrer"
                      rel="noopener noreferrer"
                      className="text-[#1A1A1A] dark:text-[#FBFBF9] hover:underline font-serif italic text-base transition-colors break-all"
                    >
                      {contact.github}
                    </a>
                  </div>
                </div>

                {/* Location detail */}
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-[#1A1A1A] dark:bg-[#FBFBF9] text-white dark:text-[#121212] rounded-none shrink-0 border border-[#1A1A1A] dark:border-[#FBFBF9]">
                    <MapPin className="w-4.5 h-4.5" />
                  </div>
                  <div className="w-full">
                    <span className="block text-[10px] uppercase tracking-wider font-bold text-[#1A1A1A]/55 dark:text-[#FBFBF9]/55 mb-1">Ubicación</span>
                    <span className="text-[#1A1A1A] dark:text-[#FBFBF9] font-serif italic text-base">
                      {contact.location}
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Contact Message Form */}
          <div className="lg:col-span-7 bg-transparent rounded-none p-6 sm:p-10 border border-[#1A1A1A] dark:border-[#FBFBF9]/30">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#1A1A1A] dark:text-[#FBFBF9] mb-8 pb-3 border-b border-[#1A1A1A]/10 dark:border-[#FBFBF9]/10">Formulario de Contacto (Simulado)</h3>

            {submitSuccess && (
              <div className="mb-6 p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 rounded-none flex items-start space-x-3.5 animate-in fade-in duration-300">
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-emerald-950 dark:text-emerald-200">¡Mensaje Enviado con Éxito!</h4>
                  <p className="text-xs text-emerald-800 dark:text-emerald-300 mt-1 font-serif italic leading-relaxed">
                    Como este portafolio corre 100% del lado del cliente, el envío de tu correo se ha simulado con éxito. En una versión de producción, esto se conectaría a un servicio de emails.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-700 dark:text-slate-300 mb-1">Nombre Completo</label>
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Ej. Juan Pérez"
                    className="w-full text-xs bg-[#FBFBF9] dark:bg-[#1A1A1A] border border-[#1A1A1A] dark:border-[#FBFBF9]/30 rounded-none px-4 py-3 text-[#1A1A1A] dark:text-[#FBFBF9] focus:outline-hidden focus:bg-[#F3F3F1] dark:focus:bg-[#222222] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-700 dark:text-slate-300 mb-1">Correo Electrónico</label>
                  <input
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="correo@ejemplo.com"
                    className="w-full text-xs bg-[#FBFBF9] dark:bg-[#1A1A1A] border border-[#1A1A1A] dark:border-[#FBFBF9]/30 rounded-none px-4 py-3 text-[#1A1A1A] dark:text-[#FBFBF9] focus:outline-hidden focus:bg-[#F3F3F1] dark:focus:bg-[#222222] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-700 dark:text-slate-300 mb-1">Mensaje o Comentarios</label>
                <textarea
                  required
                  value={senderMessage}
                  onChange={(e) => setSenderMessage(e.target.value)}
                  rows={4}
                  placeholder="Escribe tu mensaje aquí..."
                  className="w-full text-xs bg-[#FBFBF9] dark:bg-[#1A1A1A] border border-[#1A1A1A] dark:border-[#FBFBF9]/30 rounded-none px-4 py-3 text-[#1A1A1A] dark:text-[#FBFBF9] focus:outline-hidden focus:bg-[#F3F3F1] dark:focus:bg-[#222222] transition-colors"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
                <span className="text-[9px] uppercase tracking-wider text-slate-400 dark:text-slate-500 font-bold flex items-center space-x-1.5 max-w-full sm:max-w-[65%] leading-normal">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>Los datos no se envían a ningún servidor externo.</span>
                </span>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center space-x-2 px-6 py-3.5 bg-[#1A1A1A] dark:bg-[#FBFBF9] hover:bg-[#1A1A1A]/90 dark:hover:bg-[#FBFBF9]/90 disabled:bg-[#1A1A1A]/40 dark:disabled:bg-[#FBFBF9]/40 text-white dark:text-[#121212] font-bold text-[10px] uppercase tracking-widest rounded-none cursor-pointer transition-all shrink-0 border border-[#1A1A1A] dark:border-[#FBFBF9]"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Enviando...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Enviar Mensaje</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
