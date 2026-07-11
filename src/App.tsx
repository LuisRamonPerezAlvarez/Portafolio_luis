import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

import {
  INITIAL_PROFILE,
  INITIAL_SKILLS,
  INITIAL_PROJECTS,
  INITIAL_CONTACT
} from './data';

export default function App() {
  const [profile] = useState(INITIAL_PROFILE);
  const [skills] = useState(INITIAL_SKILLS);
  const [projects] = useState(INITIAL_PROJECTS);
  const [contact] = useState(INITIAL_CONTACT);

  // Theme support
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('lr_theme');
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
    return 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('lr_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="min-h-screen text-[#1A1A1A] dark:text-[#FBFBF9] bg-[#FBFBF9] dark:bg-[#121212] font-sans antialiased selection:bg-[#1A1A1A] dark:selection:bg-[#FBFBF9] selection:text-white dark:selection:text-[#121212] transition-colors duration-300">
      {/* Navigation */}
      <Header theme={theme} toggleTheme={toggleTheme} />

      {/* Main Layout Sections */}
      <main className="relative">
        <Hero profile={profile} contact={contact} />
        <About profile={profile} />
        <Skills skills={skills} />
        <Projects projects={projects} />
        <Contact contact={contact} />
      </main>

      {/* Footer */}
      <Footer name={profile.name} contact={contact} />
    </div>
  );
}
