import React from 'react';
import { ArrowUp, Github, Linkedin, Youtube, Instagram, Heart, Terminal } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-midnight-950 border-t border-slate-800/80 pt-16 pb-12 overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-32 bg-cyan-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">

          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyber-cyan to-cyber-violet p-[1.5px]">
                <div className="w-full h-full bg-midnight-950 rounded-[10px] flex items-center justify-center">
                  <span className="font-mono text-xs font-bold text-cyber-cyan">ND</span>
                </div>
              </div>
              <span className="text-lg font-bold text-white tracking-tight">Nihal Dharpure</span>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">
              Software Developer specializing in Java enterprise systems, Spring Boot microservices, MySQL databases, and AI automation.
            </p>

            <div className="flex items-center gap-2 text-xs font-mono text-cyber-cyan">
              <span className="w-2 h-2 rounded-full bg-cyber-emerald animate-pulse" />
              <span>Available for Full-Time Roles &amp; Engineering Teams</span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-4 grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400">Navigation</span>
              <ul className="space-y-2 text-xs text-slate-300">
                <li><a href="#home" className="hover:text-cyber-cyan transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-cyber-cyan transition-colors">About</a></li>
                <li><a href="#projects" className="hover:text-cyber-cyan transition-colors">Projects</a></li>
                <li><a href="#skills" className="hover:text-cyber-cyan transition-colors">Skills</a></li>
                <li><a href="#timeline" className="hover:text-cyber-cyan transition-colors">Timeline</a></li>
                <li><a href="#contact" className="hover:text-cyber-cyan transition-colors">Contact</a></li>
              </ul>
            </div>

            <div className="space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400">Flagship Systems</span>
              <ul className="space-y-2 text-xs text-slate-300">
                <li><a href="#projects" className="hover:text-cyber-cyan transition-colors">Smart_CampusOS</a></li>
                <li><a href="#projects" className="hover:text-cyber-cyan transition-colors">HRMS Enterprise</a></li>
                <li><a href="#projects" className="hover:text-cyber-cyan transition-colors">Task Management</a></li>
              </ul>
            </div>
          </div>

          {/* Back to Top & Social Connect */}
          <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between space-y-4">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider text-slate-300 hover:text-white glass-panel border border-slate-800 hover:border-cyber-cyan transition-all group"
              aria-label="Back to top of page"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform text-cyber-cyan" />
            </button>

            <div className="flex items-center gap-3">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://www.youtube.com/@nihaldharpure6897"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-rose-400 border border-slate-800 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/nihal_dharpure_"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-pink-400 border border-slate-800 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <p>© {new Date().getFullYear()} Nihal Dharpure. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <span>Built with React, Vite &amp; Tailwind CSS</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
