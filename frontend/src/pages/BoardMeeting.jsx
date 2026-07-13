import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, 
  Send, 
  Trash2, 
  Copy, 
  Check, 
  FileText, 
  Play, 
  UsersRound, 
  Briefcase, 
  TrendingUp, 
  Users, 
  Scale, 
  Award,
  ChevronRight,
  ArrowRight,
  Printer,
  Calendar,
  Layers,
  MessageSquare,
  Clock,
  Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { streamResponse } from '../services/api';

const ADVISORS = [
  {
    id: 'ceo',
    name: 'CEO Advisor',
    avatar: '👨💼',
    color: 'border-cyan-500/30 text-cyan-400 bg-cyan-500/5',
    pillColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/25',
    icon: Briefcase,
    thinkingLogs: [
      'Evaluating global market opportunity size...',
      'Mapping initial capital requirements and margins...',
      'Conducting SWOT feasibility audit...',
      'Synthesizing business model strategies...'
    ],
    responses: {
      fitness: `### Strategic Business Blueprint: AI Fitness Application

1.  **Value Wedge**: Instead of generic workout programs, position around "Real-time AI biofeedback-driven macro calibration" targeting tech workers with sedentary profiles.
2.  **Revenue Model**: Premium dual-tier subscription:
    *   *Core AI Copilot*: $14.99/mo (workouts + daily food tracking).
    *   *Bio-Sync Pro*: $29.99/mo (real-time camera posture checks + custom wearables sync).
3.  **SWOT Summary**:
    *   *Strength*: Proprietary posture assessment algorithm.
    *   *Threat*: Immediate feature copies by giants (Apple/Google Fitness).
    *   *Mitigation*: Focus heavily on social accountability groups.`,
      default: `### Strategic Business Blueprint

1.  **Value Wedge**: Identify your high-intent micro-niche. Solve one specific, acute pain point before scaling general features.
2.  **Revenue Model**: dual-tier subscription (Starter and Pro) combined with usage-based expansion metrics.
3.  **SWOT Summary**:
    *   *Strength*: Agility, fast customer response loops, zero legacy overhead.
    *   *Weakness*: Small initial brand trust, limited marketing reach.
    *   *Opportunities*: Leverage AI agents to operate at 1/10th typical capital requirements.`
    }
  },
  {
    id: 'marketing',
    name: 'Marketing Expert',
    avatar: '📈',
    color: 'border-emerald-500/30 text-emerald-400 bg-emerald-500/5',
    pillColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25',
    icon: TrendingUp,
    thinkingLogs: [
      'Identifying high-intent organic search keyphrases...',
      'Analyzing CPC keywords and social demographics...',
      'Constructing growth funnel frameworks...',
      'Drafting target copywriting angles...'
    ],
    responses: {
      fitness: `### Growth & Marketing Architecture

1.  **Primary Funnel (Organic Engine)**:
    *   Establish content databases targeting "correcting desk posture" and "automated macro plans for programmers".
    *   Build interactive programmatic calculators (e.g., "Desk Worker Burnout Calculator") as visual lead magnets.
2.  **Paid Advertising Plan**:
    *   *Channels*: Target fitness professionals on Instagram and LinkedIn (highlighting trainer automation).
    *   *A/B Visual Angle*: "Your AI personal trainer, inside your pocket. No gym membership required."
3.  **Launch Campaign**: Build a private beta waitlist on Product Hunt with gamified score ranks.`,
      default: `### Growth & Marketing Architecture

1.  **Primary Funnel**:
    *   Focus on programmatic SEO targeting long-tail, high-intent keywords.
    *   Leverage niche platforms (Reddit, HackerNews, IndieHackers) to build initial feedback threads.
2.  **Copywriting Hook**: Focus on *outcomes*, not features. Say "Save 12 hours of manual ledger auditing" instead of "AI ledger analyzer tool".
3.  **Paid Strategy**: Delay massive ad campaigns until product-market-fit is verified. Start with micro-influencer reviews.`
    }
  },
  {
    id: 'hiring',
    name: 'Hiring Assistant',
    avatar: '👨💻',
    color: 'border-purple-500/30 text-purple-400 bg-purple-500/5',
    pillColor: 'bg-purple-500/10 text-purple-400 border-purple-500/25',
    icon: Users,
    thinkingLogs: [
      'Structuring early organization team layouts...',
      'Drafting technical credentials and job requirements...',
      'Generating vetting scorecard rubrics...',
      'Mapping initial headcount milestones...'
    ],
    responses: {
      fitness: `### Human Capital & Staffing Roadmap

1.  **Core Team Architecture (Pre-Seed)**:
    *   1 Lead React Native Developer (mobile experience).
    *   1 Part-time AI/Computer Vision Researcher (camera posture algorithm).
    *   1 Contract Content/Community Manager.
2.  **Vetting Scorecard Priority**:
    *   Candidates must show experience with camera APIs, WebRTC, and low-latency mobile rendering.
3.  **Compensation Milestone**: Propose standard equity splits (0.5% - 2%) combined with competitive base salaries post-preseed funding.`,
      default: `### Human Capital & Staffing Roadmap

1.  **Core Team Architecture (Pre-Seed)**:
    *   Founder/CEO (Product + Distribution).
    *   1 Full-Stack Developer (Generalist, high-velocity builder).
    *   1 Part-time UX/UI designer.
2.  **Vetting Priority**: Prioritize *high agency* and *extreme ownership* over corporate tenure. Look for generalists who can learn quickly.
3.  **Sourcing Channel**: Leverage cold Twitter/LinkedIn outreach and niche communities (Y Combinator jobs, local dev meetups).`
    }
  },
  {
    id: 'legal',
    name: 'Legal Advisor',
    avatar: '⚖️',
    color: 'border-rose-500/30 text-rose-400 bg-rose-500/5',
    pillColor: 'bg-rose-500/10 text-rose-400 border-rose-500/25',
    icon: Scale,
    thinkingLogs: [
      'Auditing user data storage liabilities...',
      'Drafting NDA compliance safeguards...',
      'Outlining platform terms of use criteria...',
      'Formulating corporate health and compliance logs...'
    ],
    responses: {
      fitness: `### Legal & Compliance Directives

1.  **Liability Waiver**: Create a prominent, clear medical disclaimer before workouts. "Not medical advice; consult a doctor before commencing workouts."
2.  **Data Protections (GDPR/CCPA)**:
    *   Ensure all wearable sensor details and camera scans are processed *on-device* or fully encrypted in transit.
3.  **IP Protections**: Sign assignment of intellectual property forms with early contractors to lock code ownership.`,
      default: `### Legal & Compliance Directives

1.  **Platform Disclaimers**: Draft clear limit of liability agreements capping damages at the user subscription fee paid.
2.  **Data Protections**: Ensure robust cookie consent banners, clear opt-out forms, and GDPR compliance policies.
3.  **Contracts**: Use standardized advisory contracts (FAST templates) and standard mutual NDAs before pitching.`
    }
  }
];

export default function BoardMeeting() {
  const [ideaInput, setIdeaInput] = useState('');
  const [currentMeeting, setCurrentMeeting] = useState(null);
  const [meetingHistory, setMeetingHistory] = useState([]);
  
  // Simulation states
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeAdvisorIdx, setActiveAdvisorIdx] = useState(-1);
  const [logIdx, setLogIdx] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  const containerRef = useRef(null);
  const messagesEndRef = useRef(null);

  // Load boardroom meetings from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('foundrai_boardroom_history');
    if (saved) {
      try {
        setMeetingHistory(JSON.parse(saved));
      } catch (err) {
        console.error("Failed to load boardroom history:", err);
      }
    }
  }, []);

  const handleStartAnalysis = (e) => {
    e.preventDefault();
    if (!ideaInput.trim() || isAnalyzing) return;

    setIsAnalyzing(true);
    setCurrentMeeting({
      id: `meeting-${Date.now()}`,
      idea: ideaInput,
      timestamp: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      responses: {},
      summary: ''
    });
    
    // Begin sequential advisor trigger
    setActiveAdvisorIdx(0);
    setLogIdx(0);
  };

  // Sequential logic effect
  useEffect(() => {
    if (!isAnalyzing || activeAdvisorIdx < 0) return;

    if (activeAdvisorIdx < ADVISORS.length) {
      const advisor = ADVISORS[activeAdvisorIdx];
      
      // Phase 1: Thinking Logs sequence
      if (logIdx < advisor.thinkingLogs.length) {
        const timer = setTimeout(() => {
          setLogIdx((prev) => prev + 1);
        }, 800); // Pulse speed for each log
        return () => clearTimeout(timer);
      } 
      
      // Phase 2: Live local stream typewriter for advisor
      if (logIdx === advisor.thinkingLogs.length) {
        setIsTyping(true);
        
        // Inject empty advisor response card
        setCurrentMeeting((prev) => ({
          ...prev,
          responses: {
            ...prev.responses,
            [advisor.id]: {
              content: '',
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
          }
        }));

        // Determine content based on user concept
        const promptLower = currentMeeting.idea.toLowerCase();
        let targetText = advisor.responses.default;
        if (promptLower.includes('fitness') || promptLower.includes('health app') || promptLower.includes('workout')) {
          targetText = advisor.responses.fitness;
        }

        let curChar = 0;
        const interval = setInterval(() => {
          const nextChunk = targetText.slice(curChar, curChar + 6);
          setCurrentMeeting((prev) => {
            const prevResponse = prev.responses[advisor.id] || { content: '' };
            return {
              ...prev,
              responses: {
                ...prev.responses,
                [advisor.id]: {
                  ...prevResponse,
                  content: prevResponse.content + nextChunk
                }
              }
            };
          });

          curChar += 6;
          if (curChar >= targetText.length) {
            clearInterval(interval);
            setIsTyping(false);
            setActiveAdvisorIdx((prev) => prev + 1);
            setLogIdx(0);
          }
        }, 20);
      }
    } else if (activeAdvisorIdx === ADVISORS.length) {
      // Phase 3: Compile combined recommendation summary locally
      setIsTyping(true);
      
      const promptLower = currentMeeting.idea.toLowerCase();
      let summaryText = `### Unified Strategic Action Plan

1.  **Immediate Step (CEO)**: Focus on small scope MVP parameters to test early cohorts.
2.  **Traffic Catalyst (Marketing)**: Launch content clusters and SEO queries for B2B channels.
3.  **Capabilities Vetting (Hiring)**: Recruit high agency builders post-validation.
4.  **Operational Safety (Legal)**: Ensure contracts and disclaimers are finalized before beta releases.`;

      if (promptLower.includes('fitness') || promptLower.includes('health app') || promptLower.includes('workout')) {
        summaryText = `### Unified Strategic Action Plan: FitTech AI

1.  **Immediate Step (CEO Strategy)**: Convene focus groups to audit camera posture calibrations and biofeedback features.
2.  **Traffic Catalyst (Marketing Growth)**: Distribute custom gym referral tags and run visual ad loops.
3.  **Capabilities Vetting (Hiring Recruiting)**: Contract 1 developer experienced in WebRTC/sensor processing.
4.  **Operational Safety (Legal Compliance)**: Display mandatory liability disclaimers and confirm on-device bio-data encryption schemes.`;
      }

      let curChar = 0;
      const interval = setInterval(() => {
        const nextChunk = summaryText.slice(curChar, curChar + 8);
        setCurrentMeeting((prev) => ({
          ...prev,
          summary: (prev.summary || '') + nextChunk
        }));

        curChar += 8;
        if (curChar >= summaryText.length) {
          clearInterval(interval);
          setIsTyping(false);
          setIsAnalyzing(false);
          setActiveAdvisorIdx(-1);
          
          // Save completed meeting into history logs
          setCurrentMeeting((prev) => {
            setMeetingHistory((history) => {
              const updatedHistory = [prev, ...history.filter(h => h.id !== prev.id)];
              localStorage.setItem('foundrai_boardroom_history', JSON.stringify(updatedHistory));
              return updatedHistory;
            });
            return prev;
          });
        }
      }, 20);
      
      // Temporarily step indices past length to prevent double triggers
      setActiveAdvisorIdx((prev) => prev + 1);
    }
  }, [isAnalyzing, activeAdvisorIdx, logIdx]);

  const handleCopyText = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleLoadSavedMeeting = (meeting) => {
    if (isAnalyzing) return;
    setCurrentMeeting(meeting);
    setIdeaInput(meeting.idea);
  };

  const handleCreateNewMeeting = () => {
    if (isAnalyzing) return;
    setCurrentMeeting(null);
    setIdeaInput('');
    setActiveAdvisorIdx(-1);
  };

  const handleDeleteMeeting = (meetingId, e) => {
    e.stopPropagation();
    if (window.confirm("Delete this session from boardroom history?")) {
      const updated = meetingHistory.filter(m => m.id !== meetingId);
      setMeetingHistory(updated);
      localStorage.setItem('foundrai_boardroom_history', JSON.stringify(updated));
      if (currentMeeting && currentMeeting.id === meetingId) {
        setCurrentMeeting(null);
        setIdeaInput('');
      }
    }
  };

  const handleExportPDF = () => {
    window.print();
  };

  const renderMarkdown = (text) => {
    return text.split('\n').map((line, idx) => {
      let content = line;
      let className = "text-slate-300 text-sm leading-relaxed my-1.5";

      if (line.startsWith('### ')) {
        content = line.replace('### ', '');
        className = "text-sm md:text-base font-bold text-white mb-2 font-display uppercase tracking-wider";
      } else if (line.startsWith('*   **')) {
        const cleaned = line.replace('*   **', '').split('**: ');
        return (
          <p key={idx} className="text-sm text-slate-300 ml-3 my-1">
            • <strong className="text-white">{cleaned[0]}:</strong> {cleaned[1]}
          </p>
        );
      } else if (line.startsWith('• ') || line.startsWith('- ')) {
        content = line.replace(/^[•-]\s+/, '');
        className = "list-disc list-inside text-slate-300 pl-3 my-1 text-sm";
      } else if (line.startsWith('1. ') || line.startsWith('2. ') || line.startsWith('3. ') || line.startsWith('4. ')) {
        className = "pl-2 font-medium text-slate-300 my-1 text-sm";
      }

      // Inline strong tag replacements
      const matches = content.match(/\*\*(.*?)\*\*/g);
      if (matches) {
        return (
          <p key={idx} className={className}>
            {content.split(/\*\*(.*?)\*\*/g).map((part, i) => 
              i % 2 === 1 ? <strong key={i} className="text-white">{part}</strong> : part
            )}
          </p>
        );
      }

      return <p key={idx} className={className}>{content}</p>;
    });
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-4 gap-8 min-h-[calc(100vh-8.5rem)] relative font-sans print:grid-cols-1 print:p-0">
      
      {/* Dynamic Print CSS Overrides */}
      <style>{`
        @media print {
          body { background: white !important; color: black !important; }
          aside, header, nav, .no-print { display: none !important; }
          .lg\\:pl-72 { padding-left: 0 !important; }
          .print\\:grid-cols-1 { grid-template-cols: repeat(1, minmax(0, 1fr)) !important; }
          .glass-card { background: white !important; border: 1px solid #ccc !important; box-shadow: none !important; color: black !important; }
          p, h1, h2, h3, h4, span, strong { color: black !important; }
        }
      `}</style>

      {/* History Sidebar Panel */}
      <div className="xl:col-span-1 glass-card rounded-2xl p-4 border border-white/5 flex flex-col h-[calc(100vh-10rem)] overflow-hidden no-print">
        <div className="flex items-center justify-between mb-4 shrink-0">
          <h3 className="font-display font-bold text-sm text-white flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-brand-cyan" />
            Boardroom Logs
          </h3>
          <button 
            onClick={handleCreateNewMeeting}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 border border-white/5 transition-colors text-xs font-semibold"
            title="Create New Board Session"
          >
            New
          </button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {meetingHistory.length === 0 ? (
            <div className="text-center py-8 text-slate-500 text-xs font-medium">
              No boardroom records saved.
            </div>
          ) : (
            meetingHistory.map((m) => (
              <div 
                key={m.id}
                onClick={() => handleLoadSavedMeeting(m)}
                className={`p-3 rounded-xl border text-left cursor-pointer transition-all group flex justify-between gap-3 relative ${
                  currentMeeting && currentMeeting.id === m.id
                    ? 'bg-white/5 border-white/10 text-white shadow-sm'
                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`}
              >
                <div className="min-w-0">
                  <h4 className="text-xs font-semibold truncate leading-normal">{m.idea}</h4>
                  <span className="text-[9px] text-slate-500 flex items-center gap-1 mt-1">
                    <Calendar className="w-3 h-3" />
                    {m.timestamp}
                  </span>
                </div>
                <button
                  onClick={(e) => handleDeleteMeeting(m.id, e)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-1 text-slate-500 hover:text-rose-400 rounded hover:bg-rose-500/10 shrink-0"
                  title="Remove meeting"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Main Workspace Boardroom */}
      <div className="xl:col-span-3 flex flex-col h-[calc(100vh-10rem)] overflow-hidden min-h-0">
        
        {/* Workspace Toolbar Header */}
        <div className="glass-card rounded-2xl p-4 border border-white/5 flex items-center justify-between gap-4 mb-4 shrink-0 no-print">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-brand-cyan to-brand-indigo text-white shadow-indigo-glow">
              <UsersRound className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-sm text-white">AI Boardroom</h3>
              <p className="text-[10px] text-slate-400">Deploy four integrated advisors to critique your idea.</p>
            </div>
          </div>
          
          {currentMeeting && currentMeeting.summary && (
            <button
              onClick={handleExportPDF}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-white flex items-center gap-1.5 transition-all shadow-sm"
              title="Print standard report or export to PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              Export PDF
            </button>
          )}
        </div>

        {/* Boardroom Content View */}
        <div className="flex-1 overflow-y-auto min-h-0 glass-card rounded-2xl border border-white/5 p-4 md:p-6 space-y-8 relative">
          
          {/* Prompt Entry State */}
          {!currentMeeting && (
            <div className="max-w-xl mx-auto py-12 text-center space-y-6 animate-fade-in no-print">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-cyan via-brand-indigo to-brand-violet text-white flex items-center justify-center mx-auto shadow-indigo-glow">
                <UsersRound className="w-8 h-8 animate-pulse-slow" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-white">Convene Your Virtual Board</h3>
                <p className="text-xs text-slate-400 leading-relaxed mt-1 max-w-sm mx-auto">
                  Type your startup concept below. All four specialized AI advisors will conduct concurrent SWOT, growth, hiring, and compliance blueprints.
                </p>
              </div>

              <form onSubmit={handleStartAnalysis} className="flex gap-2 relative">
                <input
                  type="text"
                  value={ideaInput}
                  onChange={(e) => setIdeaInput(e.target.value)}
                  placeholder="e.g. I want to build an AI-powered fitness app..."
                  className="flex-1 px-4 py-3.5 rounded-xl text-sm glass-input text-slate-200 focus:outline-none"
                  disabled={isAnalyzing}
                />
                <button
                  type="submit"
                  disabled={!ideaInput.trim() || isAnalyzing}
                  className="px-5 py-3.5 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-indigo text-white font-bold text-sm shadow-md hover:opacity-90 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-1.5 shrink-0"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Analyze
                </button>
              </form>

              {/* Sample prompts suggestions */}
              <div className="space-y-2 border-t border-white/5 pt-6 text-left">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Sample Concepts</span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {[
                    { label: 'AI Fitness Platform', text: 'I want to build an AI-powered fitness app.' },
                    { label: 'Local Drone Shipping', text: 'We are launching a short-haul drone shipping delivery service.' }
                  ].map((s, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setIdeaInput(s.text);
                      }}
                      className="p-3 text-left rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/5 hover:border-brand-cyan/35 text-xs text-slate-300 transition-all font-medium"
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Active Meeting Timeline Thread */}
          {currentMeeting && (
            <div className="space-y-8 relative">
              
              {/* Top Banner showing Prompt Summary */}
              <div className="p-4 rounded-xl border border-white/15 bg-white/5 text-left flex items-start gap-3 relative overflow-hidden print:border-transparent print:bg-transparent">
                <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-brand-cyan/5 to-transparent pointer-events-none" />
                <div className="w-8 h-8 rounded-lg bg-slate-800 text-brand-cyan border border-white/5 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  ID
                </div>
                <div>
                  <span className="text-[9px] font-mono text-brand-cyan font-bold tracking-wider block uppercase">Startup Directive Prompt</span>
                  <h4 className="text-sm font-semibold text-white mt-0.5">{currentMeeting.idea}</h4>
                  <p className="text-[10px] text-slate-500 mt-1 flex items-center gap-1"><Clock className="w-3 h-3" />{currentMeeting.timestamp}</p>
                </div>
              </div>

              {/* Timeline Thread View Wrapper */}
              <div className="relative border-l border-white/10 pl-6 ml-4 md:pl-8 md:ml-6 space-y-8 print:border-none print:pl-0 print:ml-0">
                
                {ADVISORS.map((adv, idx) => {
                  const savedResponse = currentMeeting.responses[adv.id];
                  const isCurrentlyThinking = isAnalyzing && activeAdvisorIdx === idx;
                  const isQueued = isAnalyzing && activeAdvisorIdx < idx;

                  if (!savedResponse && !isCurrentlyThinking && !isQueued) return null;

                  return (
                    <div key={adv.id} className="relative text-left print:break-inside-avoid">
                      
                      {/* Timeline dot connector node */}
                      <div className={`absolute -left-[31px] md:-left-[41px] top-1.5 w-4 h-4 rounded-full ring-4 ring-slate-900 border border-white/10 flex items-center justify-center no-print ${
                        savedResponse ? 'bg-emerald-500 shadow shadow-emerald-500/20' :
                        isCurrentlyThinking ? 'bg-brand-cyan animate-pulse' :
                        'bg-slate-800'
                      }`}>
                        {savedResponse && <Check className="w-2.5 h-2.5 text-white" />}
                      </div>

                      {/* Advisor Card content wrapper */}
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={`glass-card rounded-2xl p-5 border relative overflow-hidden ${adv.color}`}
                      >
                        {/* Advisor Header */}
                        <div className="flex items-center justify-between gap-4 mb-4 border-b border-white/5 pb-3">
                          <div className="flex items-center gap-3">
                            <span className="text-xl shrink-0 select-none">{adv.avatar}</span>
                            <div>
                              <h4 className="text-sm font-bold text-white font-display">{adv.name}</h4>
                              <span className={`px-2 py-0.5 text-[9px] font-semibold rounded border ${adv.pillColor}`}>
                                {adv.id === 'ceo' ? 'Strategy' : adv.id === 'marketing' ? 'Growth' : adv.id === 'hiring' ? 'Staffing' : 'Compliance'}
                              </span>
                            </div>
                          </div>

                          {savedResponse && (
                            <button
                              onClick={() => handleCopyText(adv.id, savedResponse.content)}
                              className="p-1 rounded text-slate-500 hover:text-white hover:bg-white/5 transition-colors no-print"
                              title="Copy response to clipboard"
                            >
                              {copiedId === adv.id ? (
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                          )}
                        </div>

                        {/* Thinking states */}
                        {isCurrentlyThinking && (
                          <div className="space-y-2.5 my-3 py-1 font-mono text-xs">
                            <div className="flex items-center gap-2 text-brand-cyan">
                              <span className="w-2.5 h-2.5 border-t border-brand-cyan rounded-full animate-spin shrink-0" />
                              <span>Advisor Brainstorming...</span>
                            </div>
                            
                            <div className="space-y-1.5 pl-4.5 border-l border-white/5">
                              {adv.thinkingLogs.map((log, lIdx) => {
                                const isLogVisible = logIdx >= lIdx;
                                const isLogActive = logIdx === lIdx;
                                if (!isLogVisible) return null;

                                return (
                                  <div 
                                    key={lIdx} 
                                    className={`flex items-center gap-1.5 transition-opacity ${
                                      isLogActive ? 'text-slate-300 animate-pulse font-semibold' : 'text-slate-500'
                                    }`}
                                  >
                                    {isLogActive ? <Sparkles className="w-3 h-3 text-brand-cyan" /> : <Check className="w-3 h-3 text-slate-600" />}
                                    <span>{log}</span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {/* Text answers output */}
                        {savedResponse && (
                          <div className="prose prose-invert max-w-none">
                            {renderMarkdown(savedResponse.content)}
                          </div>
                        )}
                        
                        {savedResponse && (
                          <div className="text-[10px] text-slate-500 font-mono mt-3 text-right">
                            {savedResponse.timestamp}
                          </div>
                        )}
                      </motion.div>
                    </div>
                  );
                })}

                {/* Final Combined Recommendation Section */}
                {currentMeeting.summary && (
                  <div className="relative text-left print:break-inside-avoid">
                    
                    {/* Timeline Node */}
                    <div className="absolute -left-[31px] md:-left-[41px] top-1.5 w-4 h-4 rounded-full bg-gradient-to-tr from-brand-cyan to-brand-indigo ring-4 ring-slate-900 border border-white/10 flex items-center justify-center no-print">
                      <Award className="w-2.5 h-2.5 text-white" />
                    </div>

                    {/* Combined recommendation card */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="rounded-2xl p-5 border border-brand-cyan/40 bg-gradient-to-br from-indigo-950/20 via-slate-900 to-slate-900 shadow-glass-glow"
                    >
                      <div className="flex items-center gap-3.5 mb-4 border-b border-white/5 pb-3">
                        <div className="p-2 rounded-xl bg-gradient-to-tr from-brand-cyan to-brand-indigo text-white shrink-0">
                          <Award className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-white font-display">Combined Recommendation</h4>
                          <span className="text-[9px] text-slate-400 block font-mono">Consolidated startup action plan</span>
                        </div>
                      </div>

                      <div className="prose prose-invert max-w-none">
                        {renderMarkdown(currentMeeting.summary)}
                      </div>
                    </motion.div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
