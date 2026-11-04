import React, { useState } from 'react';
import { skillsData } from '../data/portfolioData';
import { 
  Server, 
  Layout, 
  Database, 
  Wrench, 
  Cpu, 
  Code2, 
  CheckCircle, 
  Layers,
  Sparkles
} from 'lucide-react';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('backend');

  const categoryMap = [
    { key: 'backend', label: 'Backend Engineering', icon: Server, color: 'text-cyber-cyan' },
    { key: 'frontend', label: 'Frontend Interface', icon: Layout, color: 'text-cyber-violet' },
    { key: 'database', label: 'Database & SQL', icon: Database, color: 'text-cyber-emerald' },
    { key: 'tools', label: 'Tools & DevOps', icon: Wrench, color: 'text-amber-400' },
    { key: 'ai', label: 'AI & Automation', icon: Cpu, color: 'text-pink-400' },
  ];

  const currentCategoryData = skillsData[activeCategory];

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyber-cyan/30 text-xs font-mono text-cyan-300">
            <Cpu className="w-3.5 h-3.5 text-cyber-cyan" />
            <span>// TECHNICAL STACK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Developer <span className="gradient-text-cyan-violet">Capabilities</span>
          </h2>
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
            Verified technical competencies across enterprise backends, relational databases, responsive frontends, and intelligent automation.
          </p>
        </div>

        {/* Category Pill Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {categoryMap.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-cyber-cyan/20 to-cyber-violet/20 text-white border border-cyber-cyan/50 shadow-neon-cyan'
                    : 'glass-panel text-slate-400 hover:text-white hover:border-slate-700'
                }`}
              >
                <Icon className={`w-4 h-4 ${cat.color}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid for Active Category */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
          {currentCategoryData.skills.map((skill, index) => (
            <div
              key={skill.name}
              className="glass-card rounded-2xl p-6 border border-slate-800 hover:border-cyber-cyan/40 transition-all flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                {/* Header: Skill Name & Tier Badge */}
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white group-hover:text-cyber-cyan transition-colors">
                    {skill.name}
                  </h3>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase font-bold tracking-wider ${
                    skill.level === 'Advanced' || skill.level === 'Production'
                      ? 'bg-cyan-950/80 text-cyber-cyan border border-cyber-cyan/30'
                      : 'bg-violet-950/80 text-violet-300 border border-violet-500/30'
                  }`}>
                    {skill.level}
                  </span>
                </div>

                {/* Skill Description / Capabilities */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {skill.desc}
                </p>
              </div>

              {/* Bottom Visual Indicator */}
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1.5 text-cyber-cyan">
                  <CheckCircle className="w-3.5 h-3.5 text-cyber-cyan" />
                  <span>Verified Skill</span>
                </span>
                <span className="text-[11px] text-slate-400">Core Stack</span>
              </div>
            </div>
          ))}
        </div>

        {/* Holistic Ecosystem Banner */}
        <div className="mt-14 glass-panel rounded-2xl p-6 sm:p-8 border border-cyber-cyan/20 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-base font-bold text-white flex items-center justify-center md:justify-start gap-2">
              <Sparkles className="w-4 h-4 text-cyber-cyan" />
              <span>Full-Cycle Java &amp; Systems Architecture</span>
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Nihal writes clean, type-safe Java backed by normalized MySQL schemas and modern responsive UIs, avoiding bloated abstractions in favor of maintainable business logic.
            </p>
          </div>
          <a
            href="#projects"
            className="flex-shrink-0 px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider text-slate-950 bg-gradient-to-r from-cyber-cyan to-cyan-400 hover:from-cyan-300 hover:to-cyber-cyan transition-all shadow-sm"
          >
            Review Code in Projects
          </a>
        </div>

      </div>
    </section>
  );
}
