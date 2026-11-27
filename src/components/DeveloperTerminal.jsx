import React, { useState, useRef, useEffect } from 'react';
import { 
  Terminal as TerminalIcon, 
  Maximize2, 
  Minimize2, 
  RotateCcw, 
  Copy, 
  Check, 
  Sparkles, 
  ExternalLink,
  CornerDownLeft,
  Flame,
  Zap
} from 'lucide-react';
import { personalInfo, featuredProjects } from '../data/portfolioData';

const VIRTUAL_FILES = {
  'bio.txt': `Nihal Dharpure — Software Developer & Full-Stack Java Architect
Based in: Nagpur, Maharashtra, India
Graduation: B.Tech in Information Technology from TGPCET (GPA: 7.03 / 10.0)
Status: Available for Immediate Hire / Engineering Teams`,

  'stack.json': JSON.stringify({
    primary: "Java (SE/EE), Spring Boot, MySQL",
    frontend: "React, Vite, JavaScript ES6+, Tailwind CSS, Bootstrap 5",
    database: "MySQL 3NF Normalization, ACID Transactions, Connection Pooling",
    ai_automation: "Gemini API, OS Desktop Automation, Prompt Engineering",
    tooling: "Git, GitHub, Postman, Eclipse, IntelliJ IDEA, VS Code"
  }, null, 2),

  'flagship_projects.txt': `1. Smart_CampusOS — Enterprise College ERP (Java, Spring Boot, MySQL)
2. HRMS Enterprise — Human Resource Management (Spring Boot / PHP, MySQL)
3. AutoApply AI — Autonomous Job Hunter & Resume Matcher
4. JARVIS-X — Desktop Voice & AI Automation System`
};

const SUGGESTED_COMMANDS = ['help', 'about', 'skills', 'projects', 'contact', 'resume', 'matrix', 'clear'];

export default function DeveloperTerminal({ openResumeModal }) {
  const [history, setHistory] = useState([
    { type: 'system', text: '⚡ NEXUS-OS v2.4 (x86_64-nihal-linux) Initialized.' },
    { type: 'system', text: 'Type "help" or click suggested command pills below to explore.' },
    { type: 'output', text: 'Welcome! Explore candidate profile, architecture, and live projects via CLI.' }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [cmdIndex, setCmdIndex] = useState(-1);
  const [commandLog, setCommandLog] = useState([]);
  const [isMatrixMode, setIsMatrixMode] = useState(false);
  const [copied, setCopied] = useState(false);

  const inputRef = useRef(null);
  const terminalEndRef = useRef(null);
  const matrixCanvasRef = useRef(null);

  // Auto-scroll to bottom of terminal output
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  // Matrix Rain Animation Canvas
  useEffect(() => {
    if (!isMatrixMode) return;
    const canvas = matrixCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement.clientWidth);
    let height = (canvas.height = canvas.parentElement.clientHeight);

    const characters = '0123456789ABCDEFJAVA_SPRING_BOOT_MYSQL_REACT_AI_<>{}[]*&^%$#@!';
    const fontSize = 14;
    const columns = Math.floor(width / fontSize);
    const drops = Array(columns).fill(1);

    const interval = setInterval(() => {
      ctx.fillStyle = 'rgba(2, 6, 23, 0.12)';
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#00f2fe';
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = characters.charAt(Math.floor(Math.random() * characters.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }, 45);

    return () => clearInterval(interval);
  }, [isMatrixMode]);

  const executeCommand = (rawCmd) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    // Append to user history
    setCommandLog((prev) => [...prev, trimmed]);
    setCmdIndex(-1);

    const args = trimmed.split(' ');
    const command = args[0].toLowerCase();
    const param = args[1] ? args[1].toLowerCase() : '';

    const newHistory = [...history, { type: 'input', text: trimmed }];

    switch (command) {
      case 'help':
        newHistory.push({
          type: 'output',
          text: `Available Terminal Commands:
  • about       - Developer bio, graduation credentials, and role
  • skills      - Technical skill breakdown and proficiencies
  • projects    - View flagship enterprise and full-stack projects
  • resume      - Open / Download Nihal's verified Google Drive Resume
  • contact     - Display verified contact details, email, and socials
  • cat [file]  - Read virtual file (e.g., cat bio.txt, cat stack.json)
  • ls          - List available virtual directory files
  • matrix      - Toggle matrix digital rain animation mode
  • whoami      - Print current user session
  • clear       - Clean terminal screen buffer
  • exit        - Exit matrix or active mode`
        });
        break;

      case 'about':
      case 'whoami':
        newHistory.push({
          type: 'output',
          text: `Developer Identity:
  Name:        Nihal Dharpure
  Role:        Software Developer | Java & Full-Stack Architect
  Education:   B.Tech in Information Technology, TGPCET, Nagpur (GPA 7.03 / 10.0)
  Focus:       Layered Spring Boot MVC, MySQL Schema Rigor, AI Integration
  Status:      AVAILABLE IMMEDIATELY for full-time engineering positions`
        });
        break;

      case 'skills':
        newHistory.push({
          type: 'output',
          text: `Core Technical Matrix:
  [Backend]   Java SE/EE (95%) | Spring Boot (92%) | Hibernate (88%) | REST APIs (94%)
  [Database]  MySQL (93%) | 3NF Schema (90%) | Query Tuning (88%) | ACID (95%)
  [Frontend]  React & Vite (90%) | JavaScript ES6+ (92%) | Tailwind CSS (94%)
  [AI / Auto] Gemini API (92%) | OS Automation (88%) | Prompt Engineering (93%)
  [DevOps]    Git/GitHub (92%) | Postman (90%) | IntelliJ IDEA (93%)`
        });
        break;

      case 'projects':
        newHistory.push({
          type: 'output',
          text: `Flagship Enterprise Systems:
  1. Smart_CampusOS — College ERP (Java, Spring Boot, MySQL, REST API)
  2. HRMS Enterprise — Employee Lifecycle & Payroll Engine (PHP / Spring, MySQL)
  3. AutoApply AI — Client-Side AI Resume Parser & Job Matcher
  4. JARVIS-X — Desktop Voice Command & Automation Platform
  
  [TIP] Scroll to the Projects section or type "resume" to see complete verified work.`
        });
        break;

      case 'resume':
      case 'cv':
        window.open(personalInfo.resumeDriveUrl, '_blank', 'noopener,noreferrer');
        newHistory.push({
          type: 'success',
          text: `✔ Opened Nihal Dharpure's Resume in Google Drive: ${personalInfo.resumeDriveUrl}`
        });
        break;

      case 'contact':
        newHistory.push({
          type: 'output',
          text: `Direct Communication Coordinates:
  • Email:    ${personalInfo.email}
  • Phone:    ${personalInfo.phone}
  • Location: ${personalInfo.location}
  • GitHub:   ${personalInfo.github}
  • LinkedIn: ${personalInfo.linkedin}`
        });
        break;

      case 'ls':
        newHistory.push({
          type: 'output',
          text: `Available files in ~/workspace:\n  ${Object.keys(VIRTUAL_FILES).join('   ')}`
        });
        break;

      case 'cat':
        if (!param) {
          newHistory.push({
            type: 'error',
            text: `Usage: cat [filename] (e.g., cat bio.txt, cat stack.json)`
          });
        } else if (VIRTUAL_FILES[param]) {
          newHistory.push({
            type: 'output',
            text: VIRTUAL_FILES[param]
          });
        } else {
          newHistory.push({
            type: 'error',
            text: `cat: ${param}: No such file. Try "ls" to view available files.`
          });
        }
        break;

      case 'matrix':
        setIsMatrixMode((prev) => !prev);
        newHistory.push({
          type: 'success',
          text: isMatrixMode 
            ? 'Matrix streaming terminated. Returned to standard shell.' 
            : 'Matrix neural stream activated. Type "matrix" again to exit.'
        });
        break;

      case 'clear':
        setHistory([
          { type: 'system', text: 'Terminal buffer cleared. Type "help" for options.' }
        ]);
        setInputVal('');
        return;

      case 'sudo':
        newHistory.push({
          type: 'error',
          text: 'Permission denied: User "guest" is not in the sudoers file. This incident will be reported.'
        });
        break;

      case 'date':
        newHistory.push({
          type: 'output',
          text: new Date().toString()
        });
        break;

      case 'exit':
        if (isMatrixMode) {
          setIsMatrixMode(false);
          newHistory.push({ type: 'system', text: 'Matrix mode exited.' });
        } else {
          newHistory.push({ type: 'output', text: 'Session active. Type "help" to navigate.' });
        }
        break;

      default:
        newHistory.push({
          type: 'error',
          text: `zsh: command not found: "${trimmed}". Type "help" for valid commands.`
        });
    }

    setHistory(newHistory);
    setInputVal('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      executeCommand(inputVal);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandLog.length === 0) return;
      const nextIdx = cmdIndex === -1 ? commandLog.length - 1 : Math.max(0, cmdIndex - 1);
      setCmdIndex(nextIdx);
      setInputVal(commandLog[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (commandLog.length === 0 || cmdIndex === -1) return;
      const nextIdx = cmdIndex + 1;
      if (nextIdx >= commandLog.length) {
        setCmdIndex(-1);
        setInputVal('');
      } else {
        setCmdIndex(nextIdx);
        setInputVal(commandLog[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const current = inputVal.trim().toLowerCase();
      const match = SUGGESTED_COMMANDS.find((c) => c.startsWith(current));
      if (match) {
        setInputVal(match);
      }
    }
  };

  const copyTerminalOutput = () => {
    const textToCopy = history.map(h => h.text).join('\n');
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="terminal" className="relative py-20 sm:py-24 overflow-hidden border-t border-slate-800/80">
      {/* Background glow */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-cyber-cyan/30 text-xs font-mono text-cyan-300">
            <TerminalIcon className="w-3.5 h-3.5 text-cyber-cyan" />
            <span>// COMMAND LINE INTERFACE • REAL-TIME INTERACTION</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Interactive <span className="gradient-text-cyan-violet">Developer Terminal</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Run live CLI commands, inspect architectural specs, or trigger matrix digital rain in an authentic Unix terminal shell.
          </p>
        </div>

        {/* Quick Suggestion Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs font-mono text-slate-400 hidden sm:inline mr-1">Quick Commands:</span>
          {SUGGESTED_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              onClick={() => executeCommand(cmd)}
              className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-900/80 hover:bg-cyan-950/60 border border-slate-800 hover:border-cyber-cyan text-slate-300 hover:text-cyber-cyan transition-all"
            >
              ${cmd}
            </button>
          ))}
        </div>

        {/* The Terminal Shell Box */}
        <div className="rounded-2xl border border-cyan-500/30 shadow-2xl bg-midnight-950/95 overflow-hidden font-mono relative backdrop-blur-xl">
          
          {/* Matrix Rain Canvas Overlay (when enabled) */}
          {isMatrixMode && (
            <canvas
              ref={matrixCanvasRef}
              className="absolute inset-0 pointer-events-none opacity-40 z-0 w-full h-full"
            />
          )}

          {/* Terminal Title Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-slate-950 border-b border-slate-800/80 relative z-10">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 border border-rose-600 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 border border-amber-600 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 border border-emerald-600 inline-block" />
              <span className="ml-2 text-xs text-slate-400 font-bold hidden sm:inline">
                nihal@enterprise-box: ~/portfolio
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="text-[11px] text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyber-cyan/30">
                bash / zsh
              </span>

              <button
                onClick={copyTerminalOutput}
                className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                title="Copy Terminal Logs"
                aria-label="Copy Terminal Output"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>

              <button
                onClick={() => executeCommand('clear')}
                className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                title="Reset Shell"
                aria-label="Clear Terminal"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Terminal Body */}
          <div 
            onClick={() => inputRef.current?.focus()}
            className="p-4 sm:p-6 min-h-[320px] max-h-[460px] overflow-y-auto space-y-2.5 text-xs sm:text-sm text-slate-200 relative z-10 cursor-text scrollbar-thin scrollbar-thumb-slate-800"
          >
            {history.map((entry, idx) => {
              if (entry.type === 'input') {
                return (
                  <div key={idx} className="flex items-center gap-2 text-cyber-cyan">
                    <span className="text-emerald-400 font-bold">nihal@dev:~$</span>
                    <span className="text-white font-bold">{entry.text}</span>
                  </div>
                );
              }
              if (entry.type === 'system') {
                return (
                  <p key={idx} className="text-slate-500 text-xs italic">
                    {entry.text}
                  </p>
                );
              }
              if (entry.type === 'error') {
                return (
                  <p key={idx} className="text-rose-400 whitespace-pre-wrap leading-relaxed">
                    {entry.text}
                  </p>
                );
              }
              if (entry.type === 'success') {
                return (
                  <p key={idx} className="text-emerald-400 whitespace-pre-wrap leading-relaxed font-bold">
                    {entry.text}
                  </p>
                );
              }
              return (
                <div key={idx} className="text-slate-300 whitespace-pre-wrap leading-relaxed pl-2 border-l border-slate-800">
                  {entry.text}
                </div>
              );
            })}

            {/* Live Command Prompt Input */}
            <div className="flex items-center gap-2 pt-1 text-cyber-cyan">
              <span className="text-emerald-400 font-bold">nihal@dev:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent border-none outline-none text-white font-mono caret-cyber-cyan text-xs sm:text-sm"
                placeholder='Type a command (try "help", "skills", "projects")...'
                autoComplete="off"
                spellCheck="false"
              />
            </div>

            <div ref={terminalEndRef} />
          </div>

          {/* Terminal Footer Helper */}
          <div className="px-4 py-2 bg-slate-950/80 border-t border-slate-800/80 flex flex-wrap items-center justify-between text-[11px] text-slate-500 font-mono">
            <span>[Tab] Auto-complete • [↑/↓] History • [Enter] Execute</span>
            <span className="text-cyber-cyan">Ready for input</span>
          </div>

        </div>

      </div>
    </section>
  );
}

