import React, { useEffect, useRef, useState } from 'react';

export default function HeroOrb() {
  const containerRef = useRef(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setRotate({ x: y * -20, y: x * 20 });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex items-center justify-center w-full max-w-[420px] aspect-square mx-auto cursor-pointer select-none group"
      style={{ perspective: '1000px' }}
    >
      {/* Outer Atmospheric Glow */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500/20 via-violet-600/20 to-transparent blur-3xl animate-pulse-slow pointer-events-none" />

      {/* 3D Transform Container */}
      <div
        className="relative w-full h-full flex items-center justify-center transition-transform duration-300 ease-out"
        style={{
          transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Orbital Ring 1: Cyan Outer */}
        <div
          className="absolute w-[86%] h-[86%] rounded-full border border-cyber-cyan/30 animate-spin-slow pointer-events-none"
          style={{
            borderDasharray: '4 8',
            transform: 'rotateX(65deg) rotateZ(0deg)',
            boxShadow: '0 0 25px rgba(0, 242, 254, 0.25)',
          }}
        >
          <div className="absolute -top-1.5 left-1/2 w-3 h-3 bg-cyber-cyan rounded-full shadow-neon-cyan" />
        </div>

        {/* Orbital Ring 2: Violet Counter-spin */}
        <div
          className="absolute w-[72%] h-[72%] rounded-full border border-cyber-violet/40 pointer-events-none"
          style={{
            animation: 'spin 24s linear infinite reverse',
            transform: 'rotateY(60deg) rotateZ(45deg)',
            boxShadow: '0 0 20px rgba(139, 92, 246, 0.25)',
          }}
        >
          <div className="absolute -bottom-1.5 right-1/4 w-2.5 h-2.5 bg-cyber-violet rounded-full shadow-neon-violet" />
        </div>

        {/* Orbital Ring 3: Diagonal Cyber Ring */}
        <div
          className="absolute w-[60%] h-[60%] rounded-full border border-dashed border-cyan-400/40 pointer-events-none animate-spin-slow"
          style={{
            transform: 'rotateX(45deg) rotateY(45deg)',
          }}
        />

        {/* Core Glowing Sphere */}
        <div className="relative w-36 h-36 rounded-full bg-gradient-to-br from-cyber-cyan via-indigo-600 to-purple-800 p-1 shadow-neon-glow flex items-center justify-center animate-float">
          {/* Internal Shimmer */}
          <div className="w-full h-full rounded-full bg-midnight-950/80 backdrop-blur-md flex flex-col items-center justify-center relative overflow-hidden border border-cyan-400/30">
            {/* Core Pulser */}
            <div className="absolute w-20 h-20 rounded-full bg-gradient-to-r from-cyber-cyan to-cyber-violet blur-md opacity-75 animate-ping" />
            
            {/* AI Core Icon / Visual */}
            <div className="relative z-10 flex flex-col items-center">
              <svg className="w-10 h-10 text-cyan-300 drop-shadow-[0_0_8px_rgba(0,242,254,0.8)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="3" fill="#00f2fe" />
                <path d="M12 2v3m0 14v3M2 12h3m14 0h3M4.93 4.93l2.12 2.12m9.9 9.9l2.12 2.12M4.93 19.07l2.12-2.12m9.9-9.9l2.12-2.12" strokeLinecap="round" />
              </svg>
              <span className="mt-1 font-mono text-[9px] uppercase tracking-widest text-cyan-200/90 font-semibold">
                NEXUS AI
              </span>
            </div>

            {/* Scanning Line Effect */}
            <div
              className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyber-cyan to-transparent opacity-60"
              style={{
                animation: 'float 3s ease-in-out infinite',
              }}
            />
          </div>
        </div>

        {/* Floating Data Nodes */}
        <div
          className="absolute -top-3 right-6 px-2.5 py-1 rounded-full glass-panel border border-cyan-500/30 text-[10px] font-mono text-cyan-300 flex items-center gap-1.5 shadow-lg"
          style={{ transform: 'translateZ(30px)' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cyber-emerald animate-pulse" />
          <span>Java 17+ / Spring</span>
        </div>

        <div
          className="absolute -bottom-2 left-6 px-2.5 py-1 rounded-full glass-panel border border-violet-500/30 text-[10px] font-mono text-purple-300 flex items-center gap-1.5 shadow-lg"
          style={{ transform: 'translateZ(25px)' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cyber-violet animate-pulse" />
          <span>AI Assisted</span>
        </div>

        <div
          className="absolute top-1/2 -left-8 px-2 py-1 rounded-full glass-panel border border-cyan-500/20 text-[9px] font-mono text-slate-300 hidden sm:flex items-center gap-1 shadow-sm"
          style={{ transform: 'translateZ(20px)' }}
        >
          <span>MySQL Relational</span>
        </div>
      </div>
    </div>
  );
}
