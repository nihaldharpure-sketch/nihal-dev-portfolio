import React, { useEffect, useState } from 'react';
import { personalInfo, educationTimeline, certifications, skillsData, featuredProjects } from '../data/portfolioData';
import { X, Download, Printer, ExternalLink, GraduationCap, Briefcase, Cpu, CheckCircle2, Mail, Phone, MapPin } from 'lucide-react';

export default function ResumeModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('summary');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto bg-midnight-950/85 backdrop-blur-xl animate-fadeIn">
      <div 
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto glass-panel rounded-2xl border border-cyan-500/30 shadow-2xl p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-6 text-slate-100"
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-title"
      >
        {/* Top Controls */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyber-cyan animate-pulse" />
            <h2 id="resume-title" className="text-xl font-bold text-white">
              Curriculum Vitae • {personalInfo.name}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all hidden sm:flex items-center gap-1.5 text-xs font-mono"
              title="Print Resume"
            >
              <Printer className="w-4 h-4" />
              <span>Print</span>
            </button>

            <a
              href={personalInfo.resumeDriveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-950 bg-gradient-to-r from-cyber-cyan to-cyan-400 hover:shadow-neon-cyan transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-900 border border-slate-800 hover:border-cyber-cyan transition-all ml-2"
              aria-label="Close resume modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Header Card */}
        <div className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left space-y-1">
            <h3 className="text-2xl font-extrabold text-white">{personalInfo.name}</h3>
            <p className="text-xs font-mono text-cyber-cyan">{personalInfo.role}</p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-slate-400 pt-1">
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-cyan-400" />
                {personalInfo.location}
              </span>
              <span className="flex items-center gap-1">
                <Mail className="w-3 h-3 text-violet-400" />
                {personalInfo.email}
              </span>
              <span className="flex items-center gap-1">
                <Phone className="w-3 h-3 text-emerald-400" />
                {personalInfo.phone}
              </span>
            </div>
          </div>

          <a
            href={personalInfo.resumeDriveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-xs font-mono text-cyan-400 hover:underline"
          >
            <span>Google Drive Direct Link</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* Tab Filters */}
        <div className="flex border-b border-slate-800 gap-2">
          {['summary', 'projects', 'education', 'skills'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-2 px-3 text-xs font-mono uppercase tracking-wider transition-all border-b-2 -mb-px ${
                activeTab === tab
                  ? 'border-cyber-cyan text-cyber-cyan font-bold'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Contents */}
        <div className="space-y-6 text-sm">
          {activeTab === 'summary' && (
            <div className="space-y-4">
              <div className="space-y-2">
                <h4 className="text-sm font-mono uppercase text-cyber-cyan font-bold">Professional Summary</h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {personalInfo.bio}
                </p>
              </div>

              <div className="space-y-2 pt-2">
                <h4 className="text-sm font-mono uppercase text-cyber-cyan font-bold">Key Architectural Strengths</h4>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyber-cyan mt-0.5 flex-shrink-0" />
                    <span><strong>Enterprise Java &amp; Spring Boot:</strong> Robust layered MVC systems, Spring Data JPA, relational mapping, and REST APIs.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyber-cyan mt-0.5 flex-shrink-0" />
                    <span><strong>Relational Database Modeling:</strong> High-integrity schema design in MySQL, foreign keys, 3NF normalization, and query tuning.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyber-cyan mt-0.5 flex-shrink-0" />
                    <span><strong>AI-Augmented Engineering:</strong> Incorporating LLMs (Gemini API), prompt engineering, and desktop OS automation (JARVIS-X).</span>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-4">
              {featuredProjects.map((p) => (
                <div key={p.id} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <h5 className="font-bold text-white text-sm">{p.title}</h5>
                    <span className="text-[11px] font-mono text-cyan-300">{p.badge}</span>
                  </div>
                  <p className="text-xs text-slate-300">{p.summary}</p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {p.stack.map(s => (
                      <span key={s} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'education' && (
            <div className="space-y-4">
              {educationTimeline.map((edu, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <h5 className="font-bold text-white text-sm">{edu.degree} — {edu.field}</h5>
                    <span className="text-xs font-mono text-cyber-cyan">{edu.period}</span>
                  </div>
                  <p className="text-xs text-slate-300">{edu.institution}, {edu.location}</p>
                  <p className="text-xs font-mono text-cyber-emerald">{edu.score}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'skills' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Object.entries(skillsData).map(([key, category]) => (
                <div key={key} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                  <h5 className="text-xs font-mono uppercase text-cyber-cyan font-bold">{category.title}</h5>
                  <div className="flex flex-wrap gap-1.5">
                    {category.skills.map((s) => (
                      <span key={s.name} className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-200">
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-400 font-mono hidden sm:inline">Available for immediate hire / interviews</span>
            <a
              href={personalInfo.resumeDriveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-mono text-cyber-cyan hover:underline"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open in Google Drive</span>
            </a>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-white"
          >
            Close Viewer
          </button>
        </div>
      </div>
    </div>
  );
}
