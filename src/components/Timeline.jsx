import React from 'react';
import { educationTimeline } from '../data/portfolioData';
import { GraduationCap, Calendar, MapPin, CheckCircle2, BookOpen } from 'lucide-react';

export default function Timeline() {
  return (
    <section id="timeline" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyber-cyan/30 text-xs font-mono text-cyan-300">
            <GraduationCap className="w-3.5 h-3.5 text-cyber-cyan" />
            <span>// ACADEMIC &amp; MILESTONE TRAJECTORY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education &amp; <span className="gradient-text-cyan-violet">Background</span>
          </h2>
          <p className="text-slate-400 max-w-xl text-sm sm:text-base">
            Verified academic milestones and rigorous foundations in computer science and engineering.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-2 text-sm font-mono text-cyber-cyan font-semibold uppercase tracking-wider mb-8">
            <BookOpen className="w-4 h-4" />
            <span>Academic Degrees</span>
          </div>

          <div className="relative pl-6 sm:pl-8 border-l-2 border-cyan-500/20 space-y-10">
            {educationTimeline.map((item, index) => (
              <div key={index} className="relative group">
                {/* Timeline Node Icon */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-7 h-7 rounded-full bg-midnight-950 border-2 border-cyber-cyan flex items-center justify-center shadow-neon-cyan group-hover:scale-110 transition-transform">
                  <div className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse" />
                </div>

                {/* Card */}
                <div className="glass-card rounded-2xl p-6 border border-slate-800 hover:border-cyber-cyan/40 transition-all space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyan-950/70 text-cyber-cyan border border-cyber-cyan/30">
                      {item.period}
                    </span>
                    <span className="text-xs font-mono text-cyber-emerald font-semibold">
                      {item.score}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-cyber-cyan transition-colors">
                      {item.degree}
                    </h3>
                    <p className="text-xs font-medium text-slate-300">
                      {item.field}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-violet-400" />
                    <span>{item.institution}, {item.location}</span>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-1.5 pt-2 border-t border-slate-800/80 text-xs text-slate-300">
                    {item.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyber-cyan mt-0.5 flex-shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
