import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Github, ExternalLink, Cpu, CheckCircle2, AlertTriangle, Layers, Database, ArrowRight } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!project) return null;

  return createPortal(
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto bg-midnight-950/85 backdrop-blur-xl animate-fadeIn"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="presentation"
    >
      <div 
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-panel rounded-2xl border border-cyan-500/30 shadow-2xl p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-6 text-slate-100"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header & Controls Bar */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-800/80 pb-3 sm:pb-4">
          <div className="space-y-1 sm:space-y-1.5 flex-1 min-w-0 pr-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-950/60 border border-cyber-cyan/40 text-[11px] sm:text-xs font-mono text-cyan-300">
              <span>{project.badge || project.category}</span>
            </div>
            <h3 id="modal-title" className="text-base sm:text-xl md:text-2xl font-extrabold text-white leading-snug break-words hyphens-auto">
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm text-cyan-300/90 font-medium break-words">
              {project.tagline}
            </p>
          </div>

          {/* Close Button - Always visible, never covered by navbar */}
          <button
            onClick={onClose}
            className="flex-shrink-0 p-2 sm:p-2.5 rounded-xl text-slate-300 hover:text-white bg-slate-800/90 hover:bg-slate-700 border border-slate-700/80 hover:border-cyber-cyan transition-all shadow-md active:scale-95 touch-manipulation"
            aria-label="Close project modal"
            title="Close (Esc)"
          >
            <X className="w-5 h-5 text-slate-200" />
          </button>
        </div>

        {/* Image Preview & Quick Summary */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-center">
          <div className="md:col-span-7 rounded-xl overflow-hidden border border-slate-700/80 bg-midnight-900/90 aspect-video relative group max-h-56 sm:max-h-none">
            <img
              src={project.thumbnail}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight-950/90 via-transparent to-transparent opacity-60" />
          </div>

          <div className="md:col-span-5 space-y-3 sm:space-y-4">
            <div className="space-y-1">
              <span className="text-[11px] sm:text-xs font-mono text-slate-400 uppercase tracking-wider">Overview</span>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed break-words">
                {project.summary}
              </p>
            </div>

            {/* Tech Stack Chips */}
            <div className="space-y-1.5">
              <span className="text-[11px] sm:text-xs font-mono text-slate-400 uppercase tracking-wider">Technologies Used</span>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md text-[11px] sm:text-xs font-mono bg-slate-800/80 border border-slate-700 text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-2 pt-1 sm:pt-2">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white transition-all"
              >
                <Github className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>GitHub Repo</span>
              </a>
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyber-cyan to-cyan-400 text-slate-950 transition-all shadow-sm"
                >
                  <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* System Architecture Section */}
        {project.architecture && (
          <div className="p-3.5 sm:p-5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1.5 sm:space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono text-cyber-cyan uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>System &amp; Architectural Design</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans sm:font-mono break-words">
              {project.architecture}
            </p>
          </div>
        )}

        {/* Two Column Grid: Key Features & Technical Challenges */}
        {(project.features?.length > 0 || project.challenges?.length > 0) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 pt-1">
            {/* Key Features */}
            {project.features?.length > 0 && (
              <div className="space-y-2.5 p-3.5 sm:p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                <div className="flex items-center gap-2 text-xs font-mono text-cyber-emerald uppercase tracking-wider">
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>Key Features &amp; Implementation</span>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {project.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyber-emerald mt-1.5 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Technical Challenges & Solutions */}
            {project.challenges?.length > 0 && (
              <div className="space-y-2.5 p-3.5 sm:p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                <div className="flex items-center gap-2 text-xs font-mono text-amber-400 uppercase tracking-wider">
                  <AlertTriangle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>Engineering Challenges</span>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {project.challenges.map((chal, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
                      <span>{chal}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Bottom Actions */}
        <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-3">
          <span className="text-[11px] sm:text-xs text-slate-400 font-mono hidden sm:inline">
            Press Esc or click Close to exit
          </span>
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 active:bg-slate-600 text-white border border-slate-700 transition-all text-center"
          >
            Close Architecture
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
