import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import {
  GraduationCap,
  MapPin,
  Languages,
  Cpu,
  Database,
  Layers,
  ShieldCheck,
  Terminal,
  Sparkles,
  ExternalLink,
  Code
} from 'lucide-react';

export default function About({ openResumeModal }) {
  const [activeTab, setActiveTab] = useState('philosophy');

  const tabs = [
    { id: 'philosophy', label: 'Engineering Philosophy', icon: Layers },
    { id: 'strengths', label: 'Core Competencies', icon: ShieldCheck },
    { id: 'workflow', label: 'Development Workflow', icon: Terminal },
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyber-cyan/30 text-xs font-mono text-cyan-300">
            <Terminal className="w-3.5 h-3.5 text-cyber-cyan" />
            <span>// PROFILE &amp; IDENTITY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About <span className="gradient-text-cyan-violet">Nihal</span>
          </h2>
        </div>

        {/* Main Grid: Profile Card + Philosophy Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* Left Column: Profile Card */}
          <div className="lg:col-span-5 glass-card rounded-2xl p-6 sm:p-8 space-y-6 border border-slate-800">

            {/* Avatar & Basic Info */}
            <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
              <div className="relative group">
                <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-cyber-cyan via-indigo-600 to-cyber-violet opacity-75 blur group-hover:opacity-100 transition duration-500 animate-spin-slow pointer-events-none" />
                <div className="relative w-28 h-28 rounded-full overflow-hidden border-2 border-slate-900 bg-midnight-950 p-1">
                  <img
                    src={personalInfo.avatar}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover rounded-full"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "/image/nihal_photo.jpg";
                    }}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <h3 className="text-xl font-bold text-white">{personalInfo.name}</h3>
                <p className="text-xs font-mono text-cyber-cyan">Full-Stack Java Developer</p>
                <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs text-slate-400 pt-1">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>{personalInfo.location}</span>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs text-slate-400">
                  <GraduationCap className="w-3.5 h-3.5 text-violet-400 flex-shrink-0" />
                  <span>B.Tech in Information Technology</span>
                </div>
              </div>
            </div>

            {/* Bio Paragraph */}
            <p className="text-sm text-slate-300 leading-relaxed border-t border-slate-800/80 pt-4">
              {personalInfo.bio}
            </p>

            {/* Quick Info Grid */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-cyber-cyan font-mono">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Education</span>
                </div>
                <p className="text-xs font-medium text-slate-200">B.Tech IT (TGPCET)</p>
                <p className="text-[11px] text-slate-400">GPA: 7.03 / 10.0</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-cyber-violet font-mono">
                  <Languages className="w-3.5 h-3.5" />
                  <span>Languages</span>
                </div>
                <p className="text-xs font-medium text-slate-200">English, Hindi, Marathi</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-cyber-emerald font-mono">
                  <Database className="w-3.5 h-3.5" />
                  <span>Core Stack</span>
                </div>
                <p className="text-xs font-medium text-slate-200">Java &amp; Spring Boot</p>
                <p className="text-[11px] text-slate-400">MySQL, REST APIs</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-amber-400 font-mono">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>AI Domain</span>
                </div>
                <p className="text-xs font-medium text-slate-200">LLM Integrations</p>
                <p className="text-[11px] text-slate-400">Desktop Automation</p>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              <a
                href={personalInfo.resumeDriveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-3 rounded-xl text-xs font-semibold text-cyber-cyan bg-cyan-950/40 border border-cyber-cyan/40 hover:bg-cyan-900/50 transition-all text-center flex items-center justify-center gap-1.5"
              >
                <span>Open Resume</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

            </div>

          </div>

          {/* Right Column: Tabbed Mindset, Stats & Architecture Highlights */}
          <div className="lg:col-span-7 space-y-6">

            {/* Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {personalInfo.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="glass-card rounded-xl p-4 text-center border border-slate-800 hover:border-cyber-cyan/40 transition-colors"
                >
                  <p className={`font-extrabold gradient-text-cyan-violet tracking-tight ${
                    stat.value.length > 7 ? 'text-xl sm:text-2xl lg:text-3xl' : 'text-2xl sm:text-3xl'
                  }`}>
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-400 font-mono mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Tab Navigation */}
            <div className="glass-panel p-1.5 rounded-xl flex gap-1 border border-slate-800">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold transition-all ${isActive
                      ? 'bg-gradient-to-r from-cyber-cyan/20 to-cyber-violet/20 text-cyber-cyan border border-cyber-cyan/40 shadow-sm'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                      }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{tab.label}</span>
                    <span className="sm:hidden">{tab.id.toUpperCase()}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Content Panels */}
            <div className="glass-card rounded-2xl p-6 sm:p-8 border border-slate-800 space-y-5">
              {activeTab === 'philosophy' && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-cyan-950/60 border border-cyber-cyan/30 text-cyber-cyan">
                      <Layers className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-white">Clean Architecture &amp; Domain Integrity</h4>
                      <p className="text-xs font-mono text-slate-400">Separation of Concerns in Java Ecosystems</p>
                    </div>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    I believe great software is born out of predictable, modular structures. By adhering to clean <strong>Layered MVC patterns</strong> in Spring Boot (Controllers, Service interfaces, Repositories, and DTOs), I build systems that are easy to test, audit, and scale without architectural drift.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div className="p-3 rounded-lg bg-midnight-950/60 border border-slate-800 text-xs space-y-1">
                      <span className="text-cyber-cyan font-semibold">Strict Data Contracts</span>
                      <p className="text-slate-400 text-[11px]">Enforcing DTO validations, typed payloads, and idempotent REST endpoints.</p>
                    </div>
                    <div className="p-3 rounded-lg bg-midnight-950/60 border border-slate-800 text-xs space-y-1">
                      <span className="text-cyber-violet font-semibold">Relational Rigor</span>
                      <p className="text-slate-400 text-[11px]">Ensuring foreign key constraints, 3NF normalization, and ACID safety in MySQL.</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'strengths' && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-violet-950/60 border border-cyber-violet/30 text-cyber-violet">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-white">Engineering Strengths</h4>
                      <p className="text-xs font-mono text-slate-400">Battle-tested competencies across the stack</p>
                    </div>
                  </div>
                  <ul className="space-y-2.5 text-sm text-slate-300">
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan mt-2 flex-shrink-0" />
                      <span><strong>Enterprise ERP Systems:</strong> Experienced in architecting end-to-end multi-role systems (Smart_CampusOS, HRMS) with role-based authentication and complex approval workflows.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyber-violet mt-2 flex-shrink-0" />
                      <span><strong>High-Performance Database Layer:</strong> Proficient in designing normalized MySQL schemas, writing optimized queries, and leveraging Spring Data JPA / Hibernate ORM.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyber-emerald mt-2 flex-shrink-0" />
                      <span><strong>AI &amp; Automation Integration:</strong> Experienced in bridging AI models (Gemini API, LLMs) with desktop automation routines (JARVIS-X) to deliver tangible productivity gains.</span>
                    </li>
                  </ul>
                </div>
              )}

              {activeTab === 'workflow' && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-emerald-950/60 border border-cyber-emerald/30 text-cyber-emerald">
                      <Terminal className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-white">Full-Lifecycle Engineering Workflow</h4>
                      <p className="text-xs font-mono text-slate-400">From problem analysis to verified release</p>
                    </div>
                  </div>
                  <div className="space-y-3 pt-1">
                    <div className="flex items-center gap-3 p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
                      <span className="w-6 h-6 rounded-md bg-cyan-950 text-cyber-cyan flex items-center justify-center font-mono text-xs font-bold">1</span>
                      <div className="text-xs">
                        <span className="font-semibold text-slate-200">Domain &amp; Schema Modeling:</span>
                        <span className="text-slate-400 ml-1">Drafting entity-relationship models and defining table structures in MySQL before code execution.</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
                      <span className="w-6 h-6 rounded-md bg-violet-950 text-cyber-violet flex items-center justify-center font-mono text-xs font-bold">2</span>
                      <div className="text-xs">
                        <span className="font-semibold text-slate-200">API Contract &amp; Service Layer:</span>
                        <span className="text-slate-400 ml-1">Building modular Spring Boot controllers, validation logic, and automated Postman test suites.</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
                      <span className="w-6 h-6 rounded-md bg-emerald-950 text-cyber-emerald flex items-center justify-center font-mono text-xs font-bold">3</span>
                      <div className="text-xs">
                        <span className="font-semibold text-slate-200">Frontend Presentation &amp; AI Integration:</span>
                        <span className="text-slate-400 ml-1">Creating accessible, responsive UI with real-time feedback, error states, and optional AI copilot capabilities.</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
