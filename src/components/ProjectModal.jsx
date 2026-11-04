import React, { useEffect } from 'react';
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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-midnight-950/80 backdrop-blur-xl animate-fadeIn">
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glass-panel rounded-2xl border border-cyan-500/30 shadow-2xl p-6 sm:p-8 space-y-6 text-slate-100"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white bg-slate-900/80 border border-slate-700/80 hover:border-cyber-cyan transition-all"
          aria-label="Close project modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-2 pr-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyber-cyan/40 text-xs font-mono text-cyan-300">
            <span>{project.badge || project.category}</span>
          </div>
          <h3 id="modal-title" className="text-2xl sm:text-3xl font-extrabold text-white">
            {project.title}
          </h3>
          <p className="text-sm text-cyan-300/90 font-medium">
            {project.tagline}
          </p>
        </div>

        {/* Image Preview & Quick Summary */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-7 rounded-xl overflow-hidden border border-slate-700/80 bg-midnight-900/90 aspect-video relative group">
            <img
              src={project.thumbnail}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight-950/90 via-transparent to-transparent opacity-60" />
          </div>

          <div className="md:col-span-5 space-y-4">
            <div className="space-y-1">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">Overview</span>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {project.summary}
              </p>
            </div>

            {/* Tech Stack Chips */}
            <div className="space-y-1.5">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">Technologies Used</span>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-800/80 border border-slate-700 text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white transition-all"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Repository</span>
              </a>
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyber-cyan to-cyan-400 text-slate-950 transition-all shadow-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* System Architecture Section */}
        {project.architecture && (
          <div className="p-4 sm:p-5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono text-cyber-cyan uppercase tracking-wider">
              <Layers className="w-4 h-4" />
              <span>System &amp; Architectural Design</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-mono">
              {project.architecture}
            </p>
          </div>
        )}

        {/* Two Column Grid: Key Features & Technical Challenges */}
        {(project.features?.length > 0 || project.challenges?.length > 0) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            
            {/* Key Features */}
            {project.features?.length > 0 && (
              <div className="space-y-3 p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                <div className="flex items-center gap-2 text-xs font-mono text-cyber-emerald uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Key Features &amp; Implementation</span>
                </div>
                <ul className="space-y-2 text-xs text-slate-300">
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
              <div className="space-y-3 p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                <div className="flex items-center gap-2 text-xs font-mono text-amber-400 uppercase tracking-wider">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Engineering Challenges Overcome</span>
                </div>
                <ul className="space-y-2 text-xs text-slate-300">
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

      </div>
    </div>
  );
}
