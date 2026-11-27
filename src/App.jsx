import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ParticleNetwork from './components/ParticleNetwork';
import Hero from './components/Hero';
import DeveloperIntro from './components/DeveloperIntro';
import About from './components/About';
import Projects from './components/Projects';
import TechEcosystem from './components/TechEcosystem';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Timeline from './components/Timeline';
import DeveloperTerminal from './components/DeveloperTerminal';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import RecruiterAI from './components/RecruiterAI';
import CyberAudioPlayer from './components/CyberAudioPlayer';

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('nihal_portfolio_theme');
    if (saved) return saved === 'dark';
    return true; // default dark Midnight AI theme
  });

  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('nihal_portfolio_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('nihal_portfolio_theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <div className="relative min-h-screen bg-midnight-950 dark:bg-midnight-950 text-slate-100 cyber-grid overflow-x-hidden transition-colors duration-300">
      {/* Particle Network Canvas Background */}
      <ParticleNetwork isDark={isDark} />

      {/* Main Navigation */}
      <Navbar
        isDark={isDark}
        toggleTheme={toggleTheme}
        openResumeModal={() => setIsResumeModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <Hero openResumeModal={() => setIsResumeModalOpen(true)} />
        <DeveloperIntro openResumeModal={() => setIsResumeModalOpen(true)} />
        <About openResumeModal={() => setIsResumeModalOpen(true)} />
        <Projects />
        <TechEcosystem />
        <Skills />
        <Experience />
        <Timeline />
        <DeveloperTerminal openResumeModal={() => setIsResumeModalOpen(true)} />
        <Contact openResumeModal={() => setIsResumeModalOpen(true)} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Resume Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />

      {/* Floating Ambient Music & Audio Synthesizer */}
      <CyberAudioPlayer />

      {/* Floating AI Recruiter Assistant */}
      <RecruiterAI openResumeModal={() => setIsResumeModalOpen(true)} />
    </div>
  );
}
