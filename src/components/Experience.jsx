import React, { useState, useRef, useEffect } from 'react';
import {
  Briefcase, Award, BookOpen, MapPin, Calendar, Clock, CheckCircle,
  Building2, GraduationCap, Sparkles, ChevronDown, ChevronUp
} from 'lucide-react';
import { experiences, certifications, courses } from '../data/portfolioData';

/* ─── Intersection Observer hook ─────────────────────────────────────────── */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

/* ─── Experience Card ───────────────────────────────────────────────────── */
function ExperienceCard({ exp, index }) {
  const [expanded, setExpanded] = useState(false);
  const [ref, inView] = useInView();

  return (
    <div
      ref={ref}
      className={`relative transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      {/* Timeline dot */}
      <div className="absolute left-0 top-6 w-4 h-4 rounded-full border-2 border-cyber-cyan bg-midnight-950 shadow-neon-cyan z-10 -translate-x-[9px]" />

      <div className="ml-8 group relative bg-midnight-900/60 backdrop-blur-sm border border-slate-700/50 hover:border-cyber-cyan/40 rounded-2xl p-6 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,245,255,0.08)]">
        {/* Current badge */}
        {exp.current && (
          <span className="absolute top-4 right-4 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-semibold tracking-wider uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Current
          </span>
        )}

        {/* Header */}
        <div className="flex items-start gap-4 pr-20">
          <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-cyber-cyan/20 to-indigo-600/20 border border-cyber-cyan/30 flex items-center justify-center">
            <Building2 className="w-5 h-5 text-cyber-cyan" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-100 group-hover:text-cyber-cyan transition-colors">
              {exp.title}
            </h3>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
              <span className="text-cyber-cyan/80 font-semibold text-sm">{exp.company}</span>
              <span className="text-slate-500 text-xs">·</span>
              <span className="text-slate-400 text-xs font-mono">{exp.type}</span>
            </div>
          </div>
        </div>

        {/* Meta */}
        <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4 ml-16 text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-cyber-cyan/60" />{exp.period}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-cyber-cyan/60" />{exp.duration}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-cyber-cyan/60" />{exp.location} · {exp.locationType}
          </span>
        </div>

        {/* Description */}
        <p className="mt-4 text-slate-300 text-sm leading-relaxed ml-16">{exp.description}</p>

        {/* Expandable highlights */}
        {exp.highlights && exp.highlights.length > 0 && (
          <div className="ml-16 mt-3">
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-1.5 text-xs text-cyber-cyan/70 hover:text-cyber-cyan transition-colors font-mono"
            >
              {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              {expanded ? 'Hide highlights' : 'Show highlights'}
            </button>
            {expanded && (
              <ul className="mt-3 space-y-2">
                {exp.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2 text-slate-300 text-sm">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                    {h}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Skill tags */}
        <div className="flex flex-wrap gap-2 mt-4 ml-16">
          {exp.skills.map((s) => (
            <span
              key={s}
              className="px-2.5 py-0.5 rounded-full bg-slate-800/70 border border-slate-700/60 text-slate-300 text-[11px] font-mono"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Certification Card ────────────────────────────────────────────────── */
function CertCard({ cert, index }) {
  const [ref, inView] = useInView();
  const gradients = [
    'from-cyber-cyan/15 via-indigo-600/5 to-transparent',
    'from-indigo-500/15 via-purple-600/5 to-transparent',
    'from-emerald-500/15 via-teal-600/5 to-transparent',
  ];
  const borders  = ['border-cyber-cyan/30', 'border-indigo-500/30', 'border-emerald-500/30'];
  const texts    = ['text-cyber-cyan', 'text-indigo-400', 'text-emerald-400'];

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className={`group h-full bg-gradient-to-br ${gradients[index % 3]} bg-midnight-900/60 backdrop-blur-sm border ${borders[index % 3]} hover:scale-[1.02] rounded-2xl p-6 transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,245,255,0.1)]`}>
        <div className="flex items-start justify-between mb-4">
          <div className={`w-11 h-11 rounded-xl bg-midnight-950/60 border ${borders[index % 3]} flex items-center justify-center`}>
            <Award className={`w-5 h-5 ${texts[index % 3]}`} />
          </div>
          <span className={`text-xs font-mono ${texts[index % 3]} px-2.5 py-1 rounded-full bg-midnight-950/40 border ${borders[index % 3]}`}>
            {cert.issued || cert.year}
          </span>
        </div>

        <h3 className="text-base font-bold text-slate-100 group-hover:text-white transition-colors leading-snug mb-1">
          {cert.title}
        </h3>
        <p className={`text-sm font-medium ${texts[index % 3]} mb-3`}>{cert.issuer}</p>

        {cert.credentialId && (
          <p className="text-[11px] font-mono text-slate-500 mb-3">{cert.credentialId}</p>
        )}

        <div className="flex flex-wrap gap-1.5">
          {cert.skills.map((s) => (
            <span
              key={s}
              className="px-2 py-0.5 rounded-full bg-midnight-950/60 border border-slate-700/50 text-slate-300 text-[10px] font-mono"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Course Card ───────────────────────────────────────────────────────── */
function CourseCard({ course, index }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="group bg-midnight-900/60 backdrop-blur-sm border border-purple-500/30 hover:border-purple-400/50 rounded-2xl p-5 transition-all duration-300 hover:shadow-[0_0_25px_rgba(139,92,246,0.12)] flex items-start gap-4">
        <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center">
          <GraduationCap className="w-5 h-5 text-purple-400" />
        </div>
        <div className="flex-1">
          <h3 className="text-base font-bold text-slate-100 group-hover:text-purple-300 transition-colors">
            {course.title}
          </h3>
          <p className="text-purple-400 text-sm mt-0.5">{course.providerShort}</p>
          <p className="text-slate-500 text-xs mt-0.5">{course.provider}</p>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {course.skills.map((s) => (
              <span key={s} className="px-2 py-0.5 rounded-full bg-midnight-950/60 border border-slate-700/50 text-slate-300 text-[10px] font-mono">
                {s}
              </span>
            ))}
          </div>
        </div>
        <span className="text-xs font-mono text-purple-400/70 mt-0.5 flex-shrink-0">{course.year}</span>
      </div>
    </div>
  );
}

/* ─── Main Export ───────────────────────────────────────────────────────── */
export default function Experience() {
  const [headerRef, headerInView] = useInView(0.1);

  return (
    <section id="experience" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-cyber-cyan/4 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-600/4 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Work Experience ──────────────────────────────────────────── */}
        <div
          ref={headerRef}
          className={`text-center mb-14 transition-all duration-700 ${headerInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan text-xs font-mono tracking-widest uppercase mb-4">
            <Briefcase className="w-3.5 h-3.5" />
            Work History
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-100 tracking-tight mb-3">
            Professional Experience
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm leading-relaxed">
            Real-world industry experience building enterprise software and scalable web solutions.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto mb-24">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-cyber-cyan/60 via-cyber-cyan/20 to-transparent" />
          <div className="space-y-8 pl-4">
            {experiences.map((exp, i) => (
              <ExperienceCard key={i} exp={exp} index={i} />
            ))}
          </div>
        </div>

        {/* ── Certifications ──────────────────────────────────────────── */}
        <div className="mb-14 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono tracking-widest uppercase mb-4">
            <Award className="w-3.5 h-3.5" />
            Verified Credentials
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-100 tracking-tight mb-3">
            Licenses &amp; Certifications
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm leading-relaxed">
            Verified professional certifications from industry-recognized institutions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-24">
          {certifications.map((cert, i) => (
            <CertCard key={i} cert={cert} index={i} />
          ))}
        </div>

        {/* ── Courses ─────────────────────────────────────────────────── */}
        <div className="mb-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-mono tracking-widest uppercase mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            LinkedIn Learning
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-100 tracking-tight mb-3">
            Courses
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm">
            Academic and professional courses completed and verified.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {courses.map((course, i) => (
            <CourseCard key={i} course={course} index={i} />
          ))}
        </div>

        {/* Divider */}
        <div className="mt-20 flex items-center gap-4">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-700/50 to-transparent" />
          <Sparkles className="w-4 h-4 text-cyber-cyan/40" />
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-700/50 to-transparent" />
        </div>

      </div>
    </section>
  );
}
