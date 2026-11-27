import React, { useState, useEffect } from 'react';
import { 
  Server, 
  Layout, 
  Database, 
  Wrench, 
  Cpu, 
  Sparkles, 
  Zap, 
  Layers, 
  CheckCircle2, 
  Code,
  Flame,
  Globe,
  Terminal,
  Activity
} from 'lucide-react';
import { skillsData } from '../data/portfolioData';

const TECH_NODES = [
  // Backend
  { id: 'java', name: 'Java (SE/EE)', category: 'backend', level: 'Advanced', proficiency: 95, icon: '☕', project: 'Smart_CampusOS & HRMS', desc: 'OOP, Collections, Multithreading, Streams, JVM Memory model' },
  { id: 'spring-boot', name: 'Spring Boot', category: 'backend', level: 'Production', proficiency: 92, icon: '🍃', project: 'Smart_CampusOS ERP', desc: 'REST APIs, Spring Data JPA, Spring Security, Dependency Injection' },
  { id: 'hibernate', name: 'Hibernate / JPA', category: 'backend', level: 'Proficient', proficiency: 88, icon: '⚡', project: 'Enterprise Systems', desc: 'Object-relational mapping, transactions, caching, lazy loading' },
  { id: 'rest-api', name: 'RESTful Services', category: 'backend', level: 'Advanced', proficiency: 94, icon: '🔗', project: 'All Flagship Apps', desc: 'Contract design, JSON serialization, HTTP status codes, stateless auth' },
  { id: 'php', name: 'PHP & CakePHP', category: 'backend', level: 'Proficient', proficiency: 85, icon: '🐘', project: 'HRMS Enterprise', desc: 'MVC architecture, session validation, modular business logic' },

  // Database
  { id: 'mysql', name: 'MySQL', category: 'database', level: 'Advanced', proficiency: 93, icon: '🐬', project: 'All Enterprise DBs', desc: 'Normalized 3NF relational schemas, indexes, joins, ACID transactions' },
  { id: 'sql-opt', name: 'SQL Query Tuning', category: 'database', level: 'Proficient', proficiency: 87, icon: '📊', project: 'High-Volume Queries', desc: 'Execution plans, complex subqueries, indexing strategies' },
  { id: 'jdbc', name: 'JDBC Persistence', category: 'database', level: 'Advanced', proficiency: 90, icon: '🔌', project: 'Java Database Bridges', desc: 'Prepared statements, connection pooling, transaction isolation' },

  // Frontend
  { id: 'react', name: 'React & Vite', category: 'frontend', level: 'Proficient', proficiency: 90, icon: '⚛️', project: 'Modern Portfolio & Apps', desc: 'Hooks, virtual DOM, component lifecycle, rapid HMR builds' },
  { id: 'javascript', name: 'JavaScript (ES6+)', category: 'frontend', level: 'Advanced', proficiency: 92, icon: '💛', project: 'AutoApply AI & StreamFlix', desc: 'Async/await, closures, event loop, DOM manipulation' },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'frontend', level: 'Advanced', proficiency: 94, icon: '🎨', project: 'Cyberpunk Portfolio', desc: 'Utility tokens, glassmorphism, responsive grid, dark/light systems' },
  { id: 'bootstrap', name: 'Bootstrap 5', category: 'frontend', level: 'Advanced', proficiency: 92, icon: '🅱️', project: 'ERP Frontends', desc: 'Modular layouts, utility typography, accessible UI controls' },

  // AI & Automation
  { id: 'gemini', name: 'Gemini AI API', category: 'ai', level: 'Advanced', proficiency: 92, icon: '✨', project: 'Nexus-AI & JARVIS-X', desc: 'Multimodal prompts, multi-turn chat, system instructions, function calling' },
  { id: 'automation', name: 'OS Desktop Automation', category: 'ai', level: 'Proficient', proficiency: 88, icon: '🤖', project: 'JARVIS-X Assistant', desc: 'Speech recognition, system action triggers, scheduled background tasks' },
  { id: 'prompt-eng', name: 'Prompt Engineering', category: 'ai', level: 'Advanced', proficiency: 93, icon: '🧠', project: 'AutoApply AI Parser', desc: 'Context injection, structured JSON output formatting, role orchestration' },

  // Tools & DevOps
  { id: 'git', name: 'Git & GitHub', category: 'tools', level: 'Advanced', proficiency: 92, icon: '🐙', project: 'Version Control', desc: 'Branching workflows, pull requests, semantic commit conventions' },
  { id: 'postman', name: 'Postman', category: 'tools', level: 'Advanced', proficiency: 90, icon: '🚀', project: 'REST API Verification', desc: 'API testing, automated collection scripts, endpoint mock docs' },
  { id: 'intellij', name: 'IntelliJ & Eclipse', category: 'tools', level: 'Advanced', proficiency: 93, icon: '🛠️', project: 'Java Enterprise IDEs', desc: 'Maven lifecycle, profiling, refactoring, JVM debugging' }
];

const CATEGORIES = [
  { id: 'all', label: 'Complete Ecosystem', icon: Globe },
  { id: 'backend', label: 'Backend & Spring', icon: Server },
  { id: 'database', label: 'MySQL & Persistence', icon: Database },
  { id: 'frontend', label: 'Frontend & React', icon: Layout },
  { id: 'ai', label: 'AI & Automation', icon: Cpu },
  { id: 'tools', label: 'DevOps & Tools', icon: Wrench },
];

export default function TechEcosystem() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedTech, setSelectedTech] = useState(TECH_NODES[0]);
  const [hoveredTech, setHoveredTech] = useState(null);
  const [pulseDegree, setPulseDegree] = useState(0);

  // Subtle orbital rotation simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setPulseDegree((prev) => (prev + 1) % 360);
    }, 50);
    return () => clearInterval(timer);
  }, []);

  const filteredNodes = activeCategory === 'all' 
    ? TECH_NODES 
    : TECH_NODES.filter(n => n.category === activeCategory);

  const activeNode = hoveredTech || selectedTech;

  return (
    <section id="tech-ecosystem" className="relative py-20 sm:py-24 overflow-hidden border-t border-slate-800/80">
      {/* Background radial ambiance */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-cyan-500/5 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-cyber-cyan/30 text-xs font-mono text-cyan-300">
            <Activity className="w-3.5 h-3.5 text-cyber-cyan animate-pulse" />
            <span>// ARCHITECTURAL CAPABILITY • TECH CONSTELLATION</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Animated <span className="gradient-text-cyan-violet">Technology Ecosystem</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            An interconnected galaxy of enterprise backend frameworks, normalized databases, modern frontend engines, and AI integrations.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-cyber-cyan to-cyan-400 text-slate-950 font-bold shadow-neon-cyan transform -translate-y-0.5'
                    : 'glass-panel text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-slate-950' : 'text-cyan-400'}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Main Interactive Grid & Radar View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side: Interactive Technology Nodes Constellation */}
          <div className="lg:col-span-7 glass-card rounded-2xl p-5 sm:p-7 border border-slate-800 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                <span className="w-2 h-2 rounded-full bg-cyber-emerald animate-pulse" />
                <span>Showing {filteredNodes.length} Verified Technologies</span>
              </div>
              <span className="text-[11px] font-mono text-cyan-400 hidden sm:inline">
                Hover or click to inspect radar
              </span>
            </div>

            {/* Nodes Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {filteredNodes.map((tech) => {
                const isSelected = activeNode.id === tech.id;
                return (
                  <button
                    key={tech.id}
                    onClick={() => setSelectedTech(tech)}
                    onMouseEnter={() => setHoveredTech(tech)}
                    onMouseLeave={() => setHoveredTech(null)}
                    className={`p-3.5 rounded-xl border text-left transition-all relative overflow-hidden group ${
                      isSelected
                        ? 'bg-slate-900 border-cyber-cyan shadow-lg shadow-cyan-950/60 transform -translate-y-1'
                        : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-850'
                    }`}
                  >
                    {/* Top ambient highlight on selected */}
                    {isSelected && (
                      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyber-cyan via-cyan-300 to-cyber-violet animate-pulse" />
                    )}

                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xl sm:text-2xl">{tech.icon}</span>
                      <span className="text-[10px] font-mono font-bold text-cyber-cyan px-1.5 py-0.5 rounded bg-cyan-950/80 border border-cyber-cyan/30">
                        {tech.proficiency}%
                      </span>
                    </div>

                    <h4 className="text-xs font-bold text-white group-hover:text-cyber-cyan transition-colors truncate">
                      {tech.name}
                    </h4>
                    
                    <p className="text-[10px] font-mono text-slate-400 truncate mt-0.5">
                      {tech.level}
                    </p>

                    {/* Mini progress line */}
                    <div className="w-full h-1 rounded-full bg-slate-800 mt-2.5 overflow-hidden">
                      <div 
                        style={{ width: `${tech.proficiency}%` }}
                        className={`h-full rounded-full transition-all duration-500 ${
                          isSelected ? 'bg-cyber-cyan' : 'bg-slate-600 group-hover:bg-cyan-400'
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Core Architectural Stack Summary Banner */}
            <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyber-cyan" />
                Enterprise Java Core • REST Architectures • MySQL Strict ACID
              </span>
              <span className="text-cyber-emerald font-bold hidden sm:inline">100% Production Ready</span>
            </div>
          </div>

          {/* Right Side: Deep Dive Radar Telemetry Card */}
          <div className="lg:col-span-5 sticky top-24 space-y-4">
            <div className="glass-card rounded-2xl p-6 sm:p-7 border border-cyan-500/30 shadow-2xl space-y-6 relative overflow-hidden bg-midnight-950/85">
              
              {/* Card Aura */}
              <div className="absolute -top-12 -right-12 w-40 h-40 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

              {/* Node Header */}
              <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-5">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{activeNode.icon}</span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                      {activeNode.name}
                    </h3>
                  </div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono uppercase tracking-wider bg-cyan-950/60 border border-cyber-cyan/40 text-cyber-cyan font-bold">
                    {activeNode.category.toUpperCase()} • {activeNode.level}
                  </span>
                </div>

                <div className="text-right">
                  <span className="text-2xl sm:text-3xl font-black font-mono text-cyber-cyan">
                    {activeNode.proficiency}%
                  </span>
                  <p className="text-[10px] font-mono text-slate-400 uppercase">Proficiency</p>
                </div>
              </div>

              {/* Engineering Scope Description */}
              <div className="space-y-1.5">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                  Core Engineering Capabilities
                </span>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {activeNode.desc}
                </p>
              </div>

              {/* Flagship Production Usage */}
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                <span className="text-[10px] font-mono text-cyber-cyan uppercase font-bold tracking-wider flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5" />
                  Flagship Architecture Implementation
                </span>
                <p className="text-xs font-semibold text-white">
                  {activeNode.project}
                </p>
              </div>

              {/* Radar Progress Metric */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-400">Mastery Index</span>
                  <span className="text-cyber-cyan font-bold">{activeNode.proficiency} / 100</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    style={{ width: `${activeNode.proficiency}%` }}
                    className="h-full rounded-full bg-gradient-to-r from-cyber-cyan via-cyan-300 to-cyber-violet shadow-sm shadow-cyan-400/50 transition-all duration-700"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center gap-3">
                <a
                  href="#projects"
                  className="flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyber-cyan to-cyan-400 text-slate-950 hover:shadow-neon-cyan transition-all text-center flex items-center justify-center gap-1.5 font-sans"
                >
                  <span>View Projects Using {activeNode.name}</span>
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

