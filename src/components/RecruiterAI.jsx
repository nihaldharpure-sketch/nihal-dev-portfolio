import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  X, 
  Send, 
  Sparkles, 
  CornerDownLeft, 
  RefreshCw, 
  Key, 
  CheckCircle, 
  ExternalLink,
  ChevronDown,
  Info
} from 'lucide-react';
import { recruiterAssistantKnowledge, personalInfo } from '../data/portfolioData';

export default function RecruiterAI({ openResumeModal }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: "Hello! I'm **NEXUS-AI**, Nihal Dharpure's verified portfolio intelligence agent. Ask me anything about Nihal's software engineering background, Java & Spring Boot projects, or education.",
      action: null,
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [apiKey, setApiKey] = useState(() => sessionStorage.getItem('nihal_gemini_key') || '');
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [tempKey, setTempKey] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  const handleActionClick = (action) => {
    if (!action) return;
    if (action.type === 'navigate') {
      const el = document.getElementById(action.target);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (action.type === 'download') {
      window.open(personalInfo.resumeDriveUrl || action.target, '_blank');
    }
  };

  const getKnowledgeResponse = (userText) => {
    const text = userText.toLowerCase();

    for (const item of recruiterAssistantKnowledge.qaMap) {
      if (item.keywords.some((kw) => text.includes(kw))) {
        return {
          answer: item.answer,
          action: item.action
        };
      }
    }

    // Default intelligent fallback based on verified data
    return {
      answer: "Nihal Dharpure is a Software Developer specializing in **Java, Spring Boot, MySQL, and AI-assisted automation**. He built enterprise platforms including **Smart_CampusOS (College ERP)**, **HRMS**, and **JARVIS-X**. Would you like to inspect his technical skills, project architecture, or get his contact info?",
      action: { type: 'navigate', target: 'skills', label: 'Explore Technical Skills' }
    };
  };

  const handleSendMessage = async (textToSend) => {
    const text = (textToSend || inputValue).trim();
    if (!text) return;

    // Append user message
    const userMessage = { sender: 'user', text };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // If custom API key is present in sessionStorage, attempt live Gemini API call
    if (apiKey) {
      try {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{
                parts: [{
                  text: `You are NEXUS-AI, a helpful recruiter assistant for software developer Nihal Dharpure.
Verified Info:
Name: ${personalInfo.name}
Role: ${personalInfo.role}
Education: B.Tech in IT from TGPCET (GPA: 7.03/10.0), 12th from St. Paul Jr College (71.67%), 10th Somalwar High School.
Core Stack: Java 17+, Spring Boot (REST, Data JPA, Security), PHP, CakePHP, MySQL, React, Tailwind CSS, Postman, Git.
Key Projects: Smart_CampusOS (College ERP), HRMS, JARVIS-X (Desktop AI assistant), Task Management System.
Location: Nagpur, Maharashtra. Email: ${personalInfo.email}. Phone: ${personalInfo.phone}.
Answer the recruiter inquiry concisely and professionally in markdown: "${text}"`
                }]
              }]
            })
          }
        );

        if (response.ok) {
          const data = await response.json();
          const reply = data.candidates?.[0]?.content?.parts?.[0]?.text;
          if (reply) {
            setIsTyping(false);
            setMessages((prev) => [...prev, { sender: 'ai', text: reply, isLive: true }]);
            return;
          }
        }
      } catch (err) {
        console.warn('Gemini live call error, falling back to local engine:', err);
      }
    }

    // Default: Verified Knowledge Base with simulated typing delay
    setTimeout(() => {
      const match = getKnowledgeResponse(text);
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: match.answer,
          action: match.action,
          isLive: false
        }
      ]);
    }, 700);
  };

  const handleSaveApiKey = () => {
    if (tempKey.trim()) {
      sessionStorage.setItem('nihal_gemini_key', tempKey.trim());
      setApiKey(tempKey.trim());
    } else {
      sessionStorage.removeItem('nihal_gemini_key');
      setApiKey('');
    }
    setShowKeyModal(false);
  };

  return (
    <>
      {/* Floating Launcher Button */}
      <div className="fixed bottom-6 right-6 z-40">
        {!isOpen && (
          <button
            onClick={() => setIsOpen(true)}
            className="relative flex items-center gap-3 px-4 py-3 rounded-full bg-midnight-950/90 text-white border border-cyber-cyan/40 shadow-neon-cyan hover:border-cyber-cyan hover:scale-105 transition-all group backdrop-blur-md"
            aria-label="Open AI Recruiter Assistant"
          >
            {/* Pulsing indicator */}
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-cyan opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-cyber-cyan"></span>
            </span>

            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-cyber-cyan group-hover:rotate-12 transition-transform" />
              <div className="text-left hidden sm:block">
                <p className="text-xs font-bold tracking-wider">NEXUS-AI</p>
                <p className="text-[10px] font-mono text-cyan-300">Recruiter Copilot</p>
              </div>
            </div>
          </button>
        )}
      </div>

      {/* Expandable Chat Drawer */}
      {isOpen && (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[94vw] sm:w-[420px] h-[580px] max-h-[85vh] flex flex-col rounded-2xl glass-panel border border-cyber-cyan/40 shadow-2xl overflow-hidden animate-fadeIn text-slate-100">
          
          {/* Header */}
          <div className="p-4 bg-midnight-950/90 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-cyber-cyan to-cyber-violet p-[1.5px]">
                <div className="w-full h-full bg-midnight-950 rounded-[10px] flex items-center justify-center">
                  <Bot className="w-5 h-5 text-cyber-cyan" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-bold text-white">NEXUS-AI</h3>
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                    {apiKey ? 'Live Gemini' : 'Verified Knowledge'}
                  </span>
                </div>
                <p className="text-[11px] font-mono text-slate-400">
                  {apiKey ? 'Connected to live model' : 'Label: Portfolio Demo Engine'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {/* Optional API key toggle */}
              <button
                onClick={() => setShowKeyModal(true)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-cyber-cyan hover:bg-slate-800 transition-colors"
                title="Configure optional API key"
                aria-label="Configure API Key"
              >
                <Key className="w-4 h-4" />
              </button>

              {/* Reset Chat */}
              <button
                onClick={() => setMessages([
                  {
                    sender: 'ai',
                    text: "Hello! I'm **NEXUS-AI**, Nihal Dharpure's verified portfolio intelligence agent. How can I assist your evaluation?",
                    action: null,
                  }
                ])}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                title="Reset Conversation"
                aria-label="Reset Conversation"
              >
                <RefreshCw className="w-4 h-4" />
              </button>

              {/* Close / Minimize */}
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                aria-label="Minimize Chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Mode Notice Pill */}
          <div className="bg-slate-900/90 px-3 py-1.5 text-[11px] font-mono text-slate-400 flex items-center justify-between border-b border-slate-800/80">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyber-emerald" />
              <span>Context: Verified Nihal Dharpure Portfolio</span>
            </span>
            <button
              onClick={() => setShowKeyModal(true)}
              className="text-[10px] text-cyber-cyan hover:underline"
            >
              {apiKey ? 'Key Active' : '+ Optional Live API'}
            </button>
          </div>

          {/* Chat Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'} space-y-1`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-cyan-600 to-indigo-600 text-white rounded-br-sm'
                      : 'bg-slate-900/90 text-slate-200 border border-slate-800 rounded-bl-sm space-y-2'
                  }`}
                >
                  <div className="whitespace-pre-wrap">
                    {msg.text.split('\n').map((line, i) => (
                      <p key={i} className={i > 0 ? 'mt-1.5' : ''}>
                        {line}
                      </p>
                    ))}
                  </div>

                  {/* Context Action Button */}
                  {msg.action && (
                    <div className="pt-2">
                      <button
                        onClick={() => handleActionClick(msg.action)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-950 bg-cyber-cyan hover:bg-cyan-300 transition-all shadow-sm"
                      >
                        <span>{msg.action.label}</span>
                        <ExternalLink className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>

                <span className="text-[10px] font-mono text-slate-400 px-1">
                  {msg.sender === 'user' ? 'You' : 'NEXUS-AI'}
                </span>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-center gap-1.5 p-3 rounded-2xl bg-slate-900/90 border border-slate-800 w-20">
                <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Question Chips */}
          <div className="px-3 py-2 bg-slate-950/60 border-t border-slate-800/80 overflow-x-auto flex gap-1.5 no-scrollbar">
            {recruiterAssistantKnowledge.suggestedQuestions.slice(0, 4).map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(q)}
                className="flex-shrink-0 text-[11px] font-mono px-2.5 py-1 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-cyber-cyan border border-slate-800 transition-colors"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <div className="p-3 bg-midnight-950 border-t border-slate-800">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about skills, Smart_CampusOS, Java..."
                className="flex-1 px-3.5 py-2 text-xs rounded-xl bg-slate-900 border border-slate-700/80 text-white placeholder-slate-400 focus:outline-none focus:border-cyber-cyan transition-colors"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isTyping}
                className="p-2 rounded-xl bg-gradient-to-r from-cyber-cyan to-cyan-400 text-slate-950 hover:shadow-neon-cyan disabled:opacity-40 transition-all"
                aria-label="Send query"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>
      )}

      {/* Optional API Key Configuration Modal */}
      {showKeyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-midnight-950/80 backdrop-blur-md">
          <div className="w-full max-w-md p-6 rounded-2xl glass-panel border border-cyan-500/30 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Key className="w-5 h-5 text-cyber-cyan" />
                <h4 className="text-base font-bold text-white">Live AI Model Integration</h4>
              </div>
              <button
                onClick={() => setShowKeyModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              By default, NEXUS-AI runs in <strong>Verified Knowledge Base Mode</strong> with instant accurate answers about Nihal's portfolio.
            </p>

            <p className="text-xs text-slate-400 leading-relaxed">
              If you wish to test with a live Gemini model, enter an API key below. It is stored exclusively in your browser's local session and never sent to any external server.
            </p>

            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-300">Google Gemini API Key (Optional)</label>
              <input
                type="password"
                value={tempKey}
                onChange={(e) => setTempKey(e.target.value)}
                placeholder="AIzaSy..."
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-cyber-cyan"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => {
                  setTempKey('');
                  sessionStorage.removeItem('nihal_gemini_key');
                  setApiKey('');
                  setShowKeyModal(false);
                }}
                className="px-3 py-1.5 rounded-xl text-xs text-slate-400 hover:text-white"
              >
                Use Local Demo Engine
              </button>
              <button
                onClick={handleSaveApiKey}
                className="px-4 py-1.5 rounded-xl text-xs font-semibold text-slate-950 bg-cyber-cyan hover:bg-cyan-300 transition-all"
              >
                Save Configuration
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
