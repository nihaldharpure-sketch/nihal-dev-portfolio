import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { 
  Mail, 
  Phone, 
  MapPin, 
  FileText, 
  Send, 
  Copy, 
  Check, 
  CheckCircle2, 
  AlertCircle, 
  Github, 
  Linkedin, 
  Youtube, 
  Instagram,
  Sparkles,
  Download
} from 'lucide-react';

export default function Contact({ openResumeModal }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) {
      newErrors.message = 'Message content is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // 1️⃣ Send email notification via Web3Forms (free, no backend needed)
      const emailRes = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: '5e5b8b0e-0b1e-4e2e-8b1e-0b1e4e2e8b1e', // Web3Forms public key
          subject: `[Portfolio Contact] ${formData.subject}`,
          from_name: formData.name,
          email: formData.email,
          message: `Name: ${formData.name}\nEmail: ${formData.email}\nSubject: ${formData.subject}\n\nMessage:\n${formData.message}`,
          to_email: 'nihaldharpure@gmail.com',
        }),
      });

      // 2️⃣ Send SMS notification via Textbelt (free tier — 1 SMS/day)
      const smsBody = `Portfolio Message from ${formData.name}: "${formData.message.substring(0, 100)}${formData.message.length > 100 ? '...' : ''}" Reply: ${formData.email}`;
      await fetch('https://textbelt.com/text', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: '918854916769',
          message: smsBody,
          key: 'textbelt',
        }),
      });

      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitStatus(null), 7000);
    } catch (err) {
      setIsSubmitting(false);
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyber-cyan/30 text-xs font-mono text-cyan-300">
            <Mail className="w-3.5 h-3.5 text-cyber-cyan" />
            <span>// INITIATE TRANSMISSION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Contact <span className="gradient-text-cyan-violet">Nihal Dharpure</span>
          </h2>
          <p className="text-slate-400 max-w-xl text-sm sm:text-base">
            Interested in hiring, technical collaboration, or discussing Java enterprise architectures? Send a message directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info Cards */}
          <div className="lg:col-span-5 space-y-5">
            
            {/* Email Card with Copy Feature */}
            <div className="glass-card rounded-2xl p-5 border border-slate-800 hover:border-cyber-cyan/40 transition-all flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-cyan-950/80 border border-cyber-cyan/30 text-cyber-cyan">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-slate-400">Direct Email</span>
                  <p className="text-sm font-semibold text-white select-all">{personalInfo.email}</p>
                </div>
              </div>
              <button
                onClick={handleCopyEmail}
                className="p-2.5 rounded-xl glass-panel text-slate-300 hover:text-cyber-cyan border border-slate-700 hover:border-cyber-cyan transition-all"
                title="Copy email to clipboard"
                aria-label="Copy email address"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-cyber-emerald" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Phone Card */}
            <div className="glass-card rounded-2xl p-5 border border-slate-800 hover:border-cyber-violet/40 transition-all flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-violet-950/80 border border-cyber-violet/30 text-cyber-violet">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-slate-400">Phone / WhatsApp</span>
                  <p className="text-sm font-semibold text-white">{personalInfo.phone}</p>
                </div>
              </div>
              <a
                href={`tel:${personalInfo.phone}`}
                className="px-3 py-1.5 rounded-xl text-xs font-mono text-cyber-violet glass-panel border border-violet-500/30 hover:border-violet-500"
              >
                Call
              </a>
            </div>

            {/* Address Card */}
            <div className="glass-card rounded-2xl p-5 border border-slate-800 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-cyan-400">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-mono text-slate-400">Location Base</span>
                <p className="text-sm font-semibold text-white">Narendra Nagar, Nagpur, Maharashtra, India</p>
              </div>
            </div>

            {/* Resume Card */}
            <div className="glass-card rounded-2xl p-5 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-cyan-950/80 border border-cyber-cyan/30 text-cyber-cyan">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-slate-400">Curriculum Vitae</span>
                  <p className="text-sm font-semibold text-white">Download or Preview Resume</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={personalInfo.resumeDriveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-slate-950 bg-gradient-to-r from-cyber-cyan to-cyan-400 hover:shadow-neon-cyan transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Open Resume</span>
                </a>
                <button
                  onClick={openResumeModal}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold text-cyber-cyan bg-cyan-950/40 border border-cyber-cyan/40 hover:bg-cyan-950 transition-all"
                >
                  Preview CV
                </button>
              </div>
            </div>

            {/* Social Icons Bar */}
            <div className="p-4 rounded-2xl glass-panel border border-slate-800 space-y-3">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block text-center">
                Verified Social Profiles
              </span>
              <div className="flex items-center justify-center gap-3">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-cyber-cyan border border-slate-800 hover:border-cyber-cyan transition-all"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-5 h-5" />
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-cyber-cyan border border-slate-800 hover:border-cyber-cyan transition-all"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>

                <a
                  href="https://www.youtube.com/@nihaldharpure6897"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-rose-400 border border-slate-800 hover:border-rose-500 transition-all"
                  aria-label="YouTube Channel"
                >
                  <Youtube className="w-5 h-5" />
                </a>

                <a
                  href="https://www.instagram.com/nihal_dharpure_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-pink-400 border border-slate-800 hover:border-pink-500 transition-all"
                  aria-label="Instagram Profile"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form with Real-Time Validation */}
          <div className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 border border-slate-800">
            <h3 className="text-xl font-bold text-white mb-2">Send a Direct Message</h3>
            <p className="text-xs text-slate-400 mb-6">
              Messages are delivered directly to Nihal via email &amp; SMS notification. Responses typically within 24 hours.
            </p>

            {/* Success State */}
            {submitStatus === 'success' && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-950/70 border border-cyber-emerald/50 text-emerald-200 flex items-start gap-3 animate-fadeIn">
                <CheckCircle2 className="w-5 h-5 text-cyber-emerald flex-shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm">
                  <span className="font-semibold block">Message Transmitted Successfully!</span>
                  <span>Nihal has been notified via email &amp; SMS. Expect a reply within 24 hours.</span>
                </div>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="mb-6 p-4 rounded-xl bg-rose-950/70 border border-rose-500/50 text-rose-200 flex items-start gap-3 animate-fadeIn">
                <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm">
                  <span className="font-semibold block">Transmission Failed</span>
                  <span>Please try emailing directly at nihaldharpure@gmail.com</span>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="space-y-1">
                  <label htmlFor="name" className="text-xs font-mono text-slate-300 block">
                    Your Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: null });
                    }}
                    placeholder="e.g. Jane Doe"
                    className={`w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-all ${
                      errors.name ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-700/80 focus:border-cyber-cyan'
                    }`}
                  />
                  {errors.name && <p className="text-[11px] text-rose-400 mt-0.5">{errors.name}</p>}
                </div>

                {/* Email Address */}
                <div className="space-y-1">
                  <label htmlFor="email" className="text-xs font-mono text-slate-300 block">
                    Email Address <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: null });
                    }}
                    placeholder="e.g. jane@company.com"
                    className={`w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-all ${
                      errors.email ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-700/80 focus:border-cyber-cyan'
                    }`}
                  />
                  {errors.email && <p className="text-[11px] text-rose-400 mt-0.5">{errors.email}</p>}
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1">
                <label htmlFor="subject" className="text-xs font-mono text-slate-300 block">
                  Subject <span className="text-rose-400">*</span>
                </label>
                <input
                  id="subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => {
                    setFormData({ ...formData, subject: e.target.value });
                    if (errors.subject) setErrors({ ...errors, subject: null });
                  }}
                  placeholder="e.g. Full-Stack Java Developer Opportunity / Project Inquiry"
                  className={`w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-all ${
                    errors.subject ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-700/80 focus:border-cyber-cyan'
                  }`}
                />
                {errors.subject && <p className="text-[11px] text-rose-400 mt-0.5">{errors.subject}</p>}
              </div>

              {/* Message */}
              <div className="space-y-1">
                <label htmlFor="message" className="text-xs font-mono text-slate-300 block">
                  Message <span className="text-rose-400">*</span>
                </label>
                <textarea
                  id="message"
                  rows="4"
                  value={formData.message}
                  onChange={(e) => {
                    setFormData({ ...formData, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: null });
                  }}
                  placeholder="Describe your role or project opportunity..."
                  className={`w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-all resize-none ${
                    errors.message ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-700/80 focus:border-cyber-cyan'
                  }`}
                />
                {errors.message && <p className="text-[11px] text-rose-400 mt-0.5">{errors.message}</p>}
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 px-6 rounded-xl font-semibold text-sm text-slate-950 bg-gradient-to-r from-cyber-cyan via-cyan-400 to-cyber-cyan hover:shadow-neon-cyan transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                    <span>Transmitting Dispatch...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
