import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolioData';
import HeroOrb from './HeroOrb';
import { ArrowDown, Code2, Sparkles, Download, Send, Github, Linkedin, ExternalLink, MapPin } from 'lucide-react';

export default function Hero({ openResumeModal }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(90);

  const roles = personalInfo.animatedRoles;

  useEffect(() => {
    const currentRole = roles[roleIndex];

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
        if (displayText.length === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 45 : typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, roles, typingSpeed]);

  return (
    <section id="home" className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-12 overflow-hidden">
      {/* Subtle Ambient Radial Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column: Details & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">

            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-cyber-cyan/30 text-xs font-mono text-cyan-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-emerald opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyber-emerald"></span>
              </span>
              <span>Available for Software Engineering Roles</span>
              <span className="text-slate-400">|</span>
              <span className="flex items-center gap-1 text-slate-300">
                <MapPin className="w-3 h-3 text-cyan-400" />
                Nagpur, India
              </span>
            </div>

            {/* Main Name & Titles */}
            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.25em] text-cyber-cyan/90">
                // System.out.println("Hello World");
              </p>

              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                Hi, I'm{' '}
                <span className="gradient-text-cyan-violet drop-shadow-[0_0_25px_rgba(0,242,254,0.3)]">
                  {personalInfo.name}
                </span>
              </h1>

              {/* Animated Role Text */}
              <div className="h-9 sm:h-10 flex items-center justify-center lg:justify-start">
                <div className="inline-flex items-center gap-2 text-lg sm:text-xl md:text-2xl font-mono font-medium text-slate-200">
                  <span className="text-cyber-cyan">&gt;</span>
                  <span className="text-cyan-300">{displayText}</span>
                  <span className="w-2.5 h-6 bg-cyber-cyan inline-block animate-pulse ml-0.5" />
                </div>
              </div>

              {/* Headline */}
              <p className="text-sm sm:text-base font-semibold text-slate-300 dark:text-slate-300">
                {personalInfo.role}
              </p>
            </div>

            {/* Short Introduction */}
            <p className="text-slate-400 dark:text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed mx-auto lg:mx-0">
              {personalInfo.tagline} Crafting mission-critical Java & Spring Boot backends, normalized MySQL databases, and integrating intelligent AI copilot architectures.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              {/* View Projects */}
              <a
                href="#projects"
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-slate-950 bg-gradient-to-r from-cyber-cyan via-cyan-400 to-cyber-cyan hover:shadow-neon-cyan transition-all transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-cyber-cyan"
              >
                <Code2 className="w-4 h-4 text-slate-950" />
                <span>View Projects</span>
              </a>

            </div>

            {/* Secondary Social Profile Links & Stats */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-slate-400">
              <div className="flex items-center gap-3">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 p-2 rounded-lg bg-slate-900/60 border border-slate-800 hover:border-cyber-cyan hover:text-cyber-cyan transition-all"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                  <span className="text-xs font-mono">GitHub</span>
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 p-2 rounded-lg bg-slate-900/60 border border-slate-800 hover:border-cyber-cyan hover:text-cyber-cyan transition-all"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                  <span className="text-xs font-mono">LinkedIn</span>
                </a>
              </div>

              <div className="h-4 w-px bg-slate-800 hidden sm:block" />

              <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                <Sparkles className="w-3.5 h-3.5 text-cyber-cyan" />
                <span>10+ Projects &amp; ERP Architectures</span>
              </div>
            </div>

          </div>

          {/* Right Column: 3D Holographic AI Orb */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <HeroOrb />
          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="mt-14 flex flex-col items-center justify-center">
          <a
            href="#about"
            className="flex flex-col items-center gap-2 text-xs font-mono text-slate-500 hover:text-cyber-cyan transition-colors group"
            aria-label="Scroll to About section"
          >
            <span className="tracking-widest uppercase text-[11px] group-hover:tracking-wider transition-all">
              Initialize Exploration
            </span>
            <div className="w-5 h-8 rounded-full border border-slate-700 flex items-start justify-center p-1 group-hover:border-cyber-cyan transition-colors">
              <div className="w-1 h-2 bg-cyber-cyan rounded-full animate-bounce" />
            </div>
          </a>
        </div>

      </div>
    </section>
  );
}
