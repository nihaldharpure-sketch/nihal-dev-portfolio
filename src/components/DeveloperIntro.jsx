import React, { useState, useEffect } from 'react';
import { 
  Terminal, 
  Code2, 
  Cpu, 
  CheckCircle2, 
  Copy, 
  Check, 
  Play, 
  Sparkles, 
  ShieldCheck, 
  Layers, 
  Database, 
  Zap, 
  ArrowRight,
  ExternalLink,
  FolderGit2
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const CODE_SNIPPET = `/**
 * @name NihalDharpure.java
 * @role Enterprise Java Developer & Full-Stack Architect
 * @location Nagpur, Maharashtra, India
 */
public class NihalDharpure implements EnterpriseArchitect {
    private final String name = "Nihal Dharpure";
    private final String degree = "B.Tech in Information Technology (TGPCET)";
    private final String coreFocus = "Java, Spring Boot, MySQL & AI Automation";
    private final boolean readyForHire = true;

    @Override
    public Solution architectEnterpriseSystem(Requirements req) {
        LayeredMVC backend = new SpringBootApplication(req)
            .enforceDataIntegrity(MySQL.InnoDB_ACID)
            .secureWith(SpringSecurity.JWT_RBAC)
            .integrateAI(GeminiAPI.latestModel());
            
        return backend.deployHighAvailabilityService();
    }

    public Status getAvailability() {
        return Status.IMMEDIATE_FULL_TIME;
    }
}`;

const METRICS = [
  { label: 'Java & Spring Boot Ecosystem', value: 95, icon: Layers, color: 'from-cyan-400 to-blue-500', desc: 'REST APIs, Data JPA, Security & Microservices' },
  { label: 'Relational Database Engineering', value: 92, icon: Database, color: 'from-violet-400 to-purple-600', desc: 'MySQL, 3NF Normalization, Indexing, ACID' },
  { label: 'Modern Frontend & Fluid UI', value: 88, icon: Code2, color: 'from-emerald-400 to-teal-500', desc: 'React, Vite, Modern CSS3 & Tailwind CSS' },
  { label: 'AI Augmentation & Automation', value: 90, icon: Cpu, color: 'from-amber-400 to-rose-500', desc: 'Gemini API, OS Automation, Prompt Systems' },
];

export default function DeveloperIntro({ openResumeModal }) {
  const [activeTab, setActiveTab] = useState('code');
  const [copied, setCopied] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [executionOutput, setExecutionOutput] = useState(null);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(CODE_SNIPPET);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRunCode = () => {
    setIsRunning(true);
    setExecutionOutput(null);
    setTimeout(() => {
      setIsRunning(false);
      setExecutionOutput([
        '✔ [JVM 21] Compiled NihalDharpure.java successfully (0 errors, 0 warnings)',
        '✔ [Persistence] Initializing MySQL connection pool: 10 active connections',
        '✔ [Security] Spring Security configured with Role-Based Access Control',
        '✔ [AI Integration] Gemini LLM client connected and calibrated',
        '✔ [Test Suite] 18/18 Unit & Integration tests PASSED (100% coverage)',
        '🚀 Status: IMMEDIATE_FULL_TIME • Candidate ready for deployment'
      ]);
    }, 1100);
  };

  return (
    <section className="relative py-16 sm:py-20 overflow-hidden">
      {/* Background radial glows */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-80 bg-violet-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-cyber-cyan/30 text-xs font-mono text-cyan-300">
            <Sparkles className="w-3.5 h-3.5 text-cyber-cyan" />
            <span>// SYSTEM INITIALIZATION • DEVELOPER BLUEPRINT</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Meet <span className="gradient-text-cyan-violet">Nihal Dharpure</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Bridging rigorous enterprise backend architecture with responsive, fluid frontend design and intelligent AI integration.
          </p>
        </div>

        {/* Interactive Master Card */}
        <div className="glass-card rounded-2xl border border-slate-800 shadow-2xl overflow-hidden">
          
          {/* Top IDE Window Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 sm:px-6 bg-slate-950/80 border-b border-slate-800/80">
            {/* Mac / Linux Window Dots */}
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 border border-rose-600" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 border border-amber-600" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 border border-emerald-600" />
              <span className="ml-2 font-mono text-xs text-slate-400 hidden sm:inline">
                nihal-workspace/src/NihalDharpure.java
              </span>
            </div>

            {/* Navigation Tabs */}
            <div className="flex items-center gap-1.5 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setActiveTab('code')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  activeTab === 'code'
                    ? 'bg-cyber-cyan/15 text-cyber-cyan border border-cyber-cyan/30 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>Code Persona</span>
              </button>

              <button
                onClick={() => setActiveTab('metrics')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  activeTab === 'metrics'
                    ? 'bg-cyber-cyan/15 text-cyber-cyan border border-cyber-cyan/30 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Capability Matrix</span>
              </button>

              <button
                onClick={() => setActiveTab('mission')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  activeTab === 'mission'
                    ? 'bg-cyber-cyan/15 text-cyber-cyan border border-cyber-cyan/30 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Engineering Ethics</span>
              </button>
            </div>
          </div>

          {/* Tab 1: Live Code Persona */}
          {activeTab === 'code' && (
            <div className="p-4 sm:p-6 lg:p-8 space-y-6">
              <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
                
                {/* Code Window Box */}
                <div className="w-full lg:w-7/12 rounded-xl bg-slate-950/90 border border-slate-800 p-4 font-mono text-xs sm:text-[13px] leading-relaxed relative group overflow-x-auto shadow-inner">
                  {/* Copy Button */}
                  <div className="absolute top-3 right-3 flex items-center gap-2">
                    <button
                      onClick={handleCopyCode}
                      className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-all text-xs flex items-center gap-1"
                      title="Copy Code"
                      aria-label="Copy Java Code"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-[11px] text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span className="text-[11px]">Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <pre className="text-slate-300">
                    <code>
                      <span className="text-slate-500">// Enterprise Java Identity Definition</span>{'\n'}
                      <span className="text-pink-400">public class</span> <span className="text-cyber-cyan font-bold">NihalDharpure</span> <span className="text-pink-400">implements</span> <span className="text-amber-300">EnterpriseArchitect</span> {'{'}{'\n'}
                      {'    '}<span className="text-violet-400">private final String</span> <span className="text-white">name</span> = <span className="text-emerald-300">"Nihal Dharpure"</span>;{'\n'}
                      {'    '}<span className="text-violet-400">private final String</span> <span className="text-white">degree</span> = <span className="text-emerald-300">"B.Tech in IT (TGPCET)"</span>;{'\n'}
                      {'    '}<span className="text-violet-400">private final String</span> <span className="text-white">coreFocus</span> = <span className="text-emerald-300">"Java, Spring Boot, MySQL & AI"</span>;{'\n'}
                      {'    '}<span className="text-violet-400">private final boolean</span> <span className="text-white">readyForHire</span> = <span className="text-cyan-400">true</span>;{'\n\n'}
                      {'    '}<span className="text-amber-400">@Override</span>{'\n'}
                      {'    '}<span className="text-pink-400">public</span> <span className="text-amber-300">Solution</span> <span className="text-cyan-400 font-semibold">architectEnterpriseSystem</span>(Requirements req) {'{'}{'\n'}
                      {'        '}LayeredMVC backend = <span className="text-pink-400">new</span> <span className="text-amber-300">SpringBootApplication</span>(req){'\n'}
                      {'            '}.enforceDataIntegrity(<span className="text-white">MySQL.InnoDB_ACID</span>){'\n'}
                      {'            '}.secureWith(<span className="text-white">SpringSecurity.JWT_RBAC</span>){'\n'}
                      {'            '}.integrateAI(<span className="text-white">GeminiAPI.latestModel()</span>);{'\n'}
                      {'        '}<span className="text-pink-400">return</span> backend.deployHighAvailabilityService();{'\n'}
                      {'    '}{'}'}{'\n\n'}
                      {'    '}<span className="text-pink-400">public</span> <span className="text-amber-300">Status</span> <span className="text-cyan-400 font-semibold">getAvailability</span>() {'{'}{'\n'}
                      {'        '}<span className="text-pink-400">return</span> <span className="text-emerald-400 font-bold">Status.IMMEDIATE_FULL_TIME</span>;{'\n'}
                      {'    '}{'}'}{'\n'}
                      {'}'}
                    </code>
                  </pre>

                  {/* Run Code Trigger Button */}
                  <div className="pt-4 border-t border-slate-800/80 mt-4 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500 font-mono">
                      Target: JDK 21 • Spring Boot 3.x
                    </span>
                    <button
                      onClick={handleRunCode}
                      disabled={isRunning}
                      className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-cyber-cyan to-cyan-400 text-slate-950 hover:shadow-neon-cyan transition-all disabled:opacity-50"
                    >
                      <Play className={`w-3.5 h-3.5 fill-current ${isRunning ? 'animate-spin' : ''}`} />
                      <span>{isRunning ? 'Compiling & Running...' : 'Execute Simulator'}</span>
                    </button>
                  </div>
                </div>

                {/* Right Side: Simulation Console Output & Highlights */}
                <div className="w-full lg:w-5/12 space-y-4">
                  <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-mono text-cyan-300 uppercase tracking-wider font-bold">
                      <Terminal className="w-4 h-4 text-cyber-cyan" />
                      <span>Runtime Console Terminal</span>
                    </div>

                    {executionOutput ? (
                      <div className="space-y-2 text-xs font-mono text-slate-300 bg-slate-950 p-3 rounded-lg border border-slate-800 animate-fadeIn">
                        {executionOutput.map((line, idx) => (
                          <p key={idx} className={idx === executionOutput.length - 1 ? 'text-cyber-cyan font-bold pt-1' : 'text-slate-300'}>
                            {line}
                          </p>
                        ))}
                      </div>
                    ) : (
                      <div className="p-4 rounded-lg bg-slate-950/60 border border-dashed border-slate-800 text-center space-y-2">
                        <Cpu className="w-8 h-8 text-cyan-400/50 mx-auto animate-pulse" />
                        <p className="text-xs font-mono text-slate-400">
                          Click <strong className="text-cyber-cyan">"Execute Simulator"</strong> to compile the Java class and run automated runtime telemetry.
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Highlights Pill Cards */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                      <span className="text-[10px] font-mono text-slate-400 uppercase">Architecture</span>
                      <p className="text-xs font-bold text-white">Layered Spring Boot</p>
                      <p className="text-[11px] text-slate-400">Clean MVC &amp; DTOs</p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                      <span className="text-[10px] font-mono text-slate-400 uppercase">Database</span>
                      <p className="text-xs font-bold text-white">MySQL Strict ACID</p>
                      <p className="text-[11px] text-slate-400">3NF Normalization</p>
                    </div>
                  </div>

                  {/* Direct Contact Action */}
                  <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-950/40 via-midnight-950/60 to-purple-950/40 border border-cyber-cyan/30 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-white">Looking for a Java / Full-Stack Engineer?</p>
                      <p className="text-[11px] text-slate-400">Available for full-time engineering teams</p>
                    </div>
                    <a
                      href="#contact"
                      className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyber-cyan to-cyan-400 text-slate-950 hover:shadow-neon-cyan transition-all flex items-center gap-1"
                    >
                      <span>Connect</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                </div>

              </div>
            </div>
          )}

          {/* Tab 2: Capability Matrix */}
          {activeTab === 'metrics' && (
            <div className="p-4 sm:p-6 lg:p-8 space-y-6 animate-fadeIn">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {METRICS.map((metric) => {
                  const Icon = metric.icon;
                  return (
                    <div
                      key={metric.label}
                      className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-cyber-cyan/40 transition-all space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="p-2 rounded-lg bg-slate-800 text-cyber-cyan border border-slate-700">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-white">{metric.label}</h4>
                            <p className="text-[11px] text-slate-400">{metric.desc}</p>
                          </div>
                        </div>
                        <span className="text-sm font-mono font-extrabold text-cyber-cyan">
                          {metric.value}%
                        </span>
                      </div>

                      {/* Animated Progress Bar */}
                      <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          style={{ width: `${metric.value}%` }}
                          className={`h-full rounded-full bg-gradient-to-r ${metric.color} transition-all duration-1000 shadow-sm`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Verified Engineering Summary */}
              <div className="p-5 rounded-xl bg-slate-900/50 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 flex-shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs sm:text-sm font-bold text-white">Full-Stack Production Ready</h5>
                    <p className="text-xs text-slate-400">
                      15+ real-world repositories and enterprise projects written with strict standards.
                    </p>
                  </div>
                </div>

                <a
                  href="#projects"
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-cyber-cyan bg-cyan-950/40 border border-cyber-cyan/40 hover:bg-cyan-950 transition-all flex items-center gap-1.5"
                >
                  <span>Explore 15+ Projects</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}

          {/* Tab 3: Engineering Ethics & Mission */}
          {activeTab === 'mission' && (
            <div className="p-4 sm:p-6 lg:p-8 space-y-6 animate-fadeIn">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                
                <div className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2.5">
                  <div className="w-8 h-8 rounded-lg bg-cyan-950/80 border border-cyber-cyan/40 text-cyber-cyan flex items-center justify-center">
                    <Layers className="w-4 h-4" />
                  </div>
                  <h4 className="text-sm font-bold text-white">Predictable Layered MVC</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Strict separation between Controllers, Service Interfaces, Repositories, and Data Transfer Objects. Zero business logic leaks into presentation layers.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2.5">
                  <div className="w-8 h-8 rounded-lg bg-violet-950/80 border border-violet-500/40 text-violet-400 flex items-center justify-center">
                    <Database className="w-4 h-4" />
                  </div>
                  <h4 className="text-sm font-bold text-white">Relational Data Rigor</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Schemas modeled strictly in 3NF with foreign key constraints, connection pooling, and atomic ACID transactions to eliminate orphaned records and dirty reads.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2.5">
                  <div className="w-8 h-8 rounded-lg bg-amber-950/80 border border-amber-500/40 text-amber-400 flex items-center justify-center">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <h4 className="text-sm font-bold text-white">AI-Augmented Velocity</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Harnessing LLM APIs (Gemini) and OS automation to turn manual workflows into automated background jobs without sacrificing enterprise reliability.
                  </p>
                </div>

              </div>

              {/* Education & Academic Milestone */}
              <div className="p-5 rounded-xl bg-slate-900/50 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase text-cyber-cyan font-bold tracking-wider">
                    Graduation Credentials
                  </span>
                  <p className="text-sm font-extrabold text-white">
                    B.Tech in Information Technology • TGPCET, Nagpur
                  </p>
                  <p className="text-xs text-slate-400 font-mono">
                    GPA: 7.03 / 10.0 • Session 2021 – 2025
                  </p>
                </div>

                <button
                  onClick={openResumeModal}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-950 bg-gradient-to-r from-cyber-cyan to-cyan-400 hover:shadow-neon-cyan transition-all"
                >
                  Inspect Full Resume
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}

