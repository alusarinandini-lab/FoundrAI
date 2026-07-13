import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Briefcase, 
  TrendingUp, 
  Users, 
  Scale, 
  ArrowRight, 
  Zap, 
  Check, 
  MessageSquare,
  Activity,
  FileText,
  Lightbulb,
  Layers,
  Award,
  RefreshCw
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock responses for the Animated Live Demo
const DEMO_STEPS = [
  {
    role: 'user',
    avatar: 'U',
    name: 'Founder',
    content: 'I want to launch a healthy food delivery startup.',
    color: 'bg-white/5 border-white/10 text-slate-200'
  },
  {
    role: 'ceo',
    avatar: '👨💼',
    name: 'CEO Advisor',
    color: 'from-cyan-500/20 to-blue-500/20 border-cyan-500/30 text-slate-300',
    dotColor: 'bg-cyan-400',
    content: '### CEO Strategic Response:\n*   **Business Model**: Implement a dual-channel subscription (weekly meal prep subscriptions for individuals + B2B healthy corporate lunches).\n*   **Revenue Mapping**: Model pricing at $12-$15 per meal. Target high gross margin (65-70%) by sourcing ingredients through local farm partnerships.\n*   **SWOT Advantage**: High retention via convenience, but check logistics/mile delivery costs closely.'
  },
  {
    role: 'marketing',
    avatar: '📈',
    name: 'Marketing Expert',
    color: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-slate-300',
    dotColor: 'bg-emerald-400',
    content: '### Marketing Strategy Response:\n*   **Target Channels**: Partnership with local fitness hubs/gyms (distribute scan codes offering a 15% discount) and highly visual Instagram/TikTok ad spend.\n*   **SEO Target**: Rank programmatic content targeting "healthy meal plans near me" and "weekly macro prep delivery".\n*   **Campaign Pitch**: "Chef-crafted fitness meals, delivered cold to your fridge."'
  },
  {
    role: 'hiring',
    avatar: '👨💻',
    name: 'Hiring Assistant',
    color: 'from-purple-500/20 to-indigo-500/20 border-purple-500/30 text-slate-300',
    dotColor: 'bg-purple-400',
    content: '### Hiring Roadmap Response:\n*   **Key Hires (Launch)**: 1 Head Chef (commercial kitchen manager) + 2 contract delivery drivers.\n*   **Key Hires (Post-Seed)**: 1 Operations/Logistics Coordinator + 1 Lead Nutritionist.\n*   **Vetting Criteria**: Verify candidate commercial kitchen experience and food safety training logs.'
  },
  {
    role: 'legal',
    avatar: '⚖️',
    name: 'Legal Advisor',
    color: 'from-rose-500/20 to-pink-500/20 border-rose-500/30 text-slate-300',
    dotColor: 'bg-rose-400',
    content: '### Legal & Compliance Response:\n*   **Permits & Approvals**: Establish Commercial Kitchen license, food handler certifications, and Department of Health inspection certificates.\n*   **Liability Protections**: Draft solid delivery terms of service outlining allergen declarations and transport temperature responsibilities.\n*   **Contracts**: Construct standard independent contractor driver agreements.'
  }
];

export default function LandingPage({ setView }) {
  // Demo States
  const [demoVisibleIndex, setDemoVisibleIndex] = useState(0);
  const [demoTypingIndex, setDemoTypingIndex] = useState(-1);
  const [typedInputText, setTypedInputText] = useState('');
  const [isDemoRunning, setIsDemoRunning] = useState(true);

  // Typewriter effect for user prompt input
  useEffect(() => {
    if (!isDemoRunning) return;

    if (demoVisibleIndex === 0) {
      const fullText = DEMO_STEPS[0].content;
      let curChar = 0;
      setTypedInputText('');
      
      const interval = setInterval(() => {
        setTypedInputText((prev) => prev + fullText.charAt(curChar));
        curChar++;
        if (curChar >= fullText.length) {
          clearInterval(interval);
          // Wait 800ms, then show the user's message bubble and start first agent
          setTimeout(() => {
            setDemoVisibleIndex(1);
            setDemoTypingIndex(1); // CEO typing
          }, 800);
        }
      }, 50);

      return () => clearInterval(interval);
    }
  }, [demoVisibleIndex, isDemoRunning]);

  // Handle agent responses appearing sequentially
  useEffect(() => {
    if (!isDemoRunning) return;

    if (demoTypingIndex > 0 && demoTypingIndex < DEMO_STEPS.length) {
      const typingTimer = setTimeout(() => {
        // Stop typing animation, reveal full text message, start typing next agent
        setDemoVisibleIndex(demoTypingIndex + 1);
        if (demoTypingIndex < DEMO_STEPS.length - 1) {
          setDemoTypingIndex(demoTypingIndex + 1);
        } else {
          setDemoTypingIndex(-1); // Finished all agents
        }
      }, 3000); // Simulate typing delay for each agent

      return () => clearTimeout(typingTimer);
    }
  }, [demoTypingIndex, isDemoRunning]);

  const handleRestartDemo = () => {
    setIsDemoRunning(false);
    setDemoVisibleIndex(0);
    setDemoTypingIndex(-1);
    setTypedInputText('');
    setTimeout(() => {
      setIsDemoRunning(true);
    }, 100);
  };

  const featureCards = [
    {
      title: "AI Board Meeting",
      desc: "Get simultaneous, collaborative feedback on any business strategy from four angles in real-time.",
      icon: MessageSquare,
      color: "from-cyan-500 to-blue-500"
    },
    {
      title: "Startup Validation",
      desc: "Audit target market viability, customer pain points, and profit margins before wasting months.",
      icon: Lightbulb,
      color: "from-emerald-500 to-teal-500"
    },
    {
      title: "Marketing Strategy",
      desc: "Establish high-performance SEO keyphrases, structured growth campaigns, and copy templates.",
      icon: TrendingUp,
      color: "from-purple-500 to-indigo-500"
    },
    {
      title: "Hiring Guidance",
      desc: "Produce precise candidate descriptions, scorecards, and timeline milestones to build the team.",
      icon: Users,
      color: "from-indigo-500 to-violet-500"
    },
    {
      title: "Legal Compliance",
      desc: "Draft baseline NDAs, privacy outlines, terms of services, and regulatory risk checklists.",
      icon: Scale,
      color: "from-rose-500 to-pink-500"
    },
    {
      title: "Business Planning",
      desc: "Map out clear 6-month launch schedules, revenue flow predictions, and key metrics benchmarks.",
      icon: Layers,
      color: "from-amber-500 to-orange-500"
    }
  ];

  const steps = [
    {
      step: "01",
      title: "Describe your startup",
      desc: "Input your business idea or problem into the dashboard in one clear prompt."
    },
    {
      step: "02",
      title: "AI experts analyze it",
      desc: "Our specialized CEO, Marketing, Hiring, and Legal agents critique the concept."
    },
    {
      step: "03",
      title: "Receive recommendations",
      desc: "Review detailed SWOT tables, target marketing assets, and legal documents."
    },
    {
      step: "04",
      title: "Launch with confidence",
      desc: "Implement structured plans with your board's expert guidelines at your back."
    }
  ];

  // Helper to render basic markdown inside the demo responses
  const renderMarkdown = (text) => {
    return text.split('\n').map((line, idx) => {
      if (line.startsWith('### ')) {
        return <h4 key={idx} className="text-xs font-bold text-white mt-1 mb-1 font-display uppercase tracking-wider">{line.replace('### ', '')}</h4>;
      }
      if (line.startsWith('*   **')) {
        const cleaned = line.replace('*   **', '').split('**: ');
        return (
          <p key={idx} className="text-xs text-slate-300 ml-2 my-0.5 leading-relaxed">
            • <strong className="text-white">{cleaned[0]}:</strong> {cleaned[1]}
          </p>
        );
      }
      return <p key={idx} className="text-xs text-slate-400 my-0.5 leading-relaxed">{line}</p>;
    });
  };

  return (
    <div className="relative min-h-screen grid-bg overflow-x-hidden">
      {/* Decorative Glow Blobs */}
      <div className="glow-blob bg-brand-indigo -top-20 -left-20" />
      <div className="glow-blob bg-brand-cyan top-1/3 -right-20" />
      <div className="glow-blob bg-brand-violet bottom-10 left-1/4" />

      {/* Header */}
      <nav className="h-20 max-w-7xl mx-auto px-6 flex items-center justify-between border-b border-white/5 relative z-20">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-brand-cyan to-brand-indigo text-white shadow-indigo-glow">
            <Sparkles className="w-5 h-5 animate-pulse-slow" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-white">FoundrAI</span>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setView('dashboard')}
            className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            Dashboard
          </button>
          <motion.button 
            onClick={() => setView('dashboard')}
            whileHover={{ scale: 1.03, boxShadow: '0 0 20px rgba(6, 182, 212, 0.4)' }}
            whileTap={{ scale: 0.98 }}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-brand-cyan via-brand-indigo to-brand-violet shadow-glass-glow transition-all"
          >
            Launch Cockpit
          </motion.button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-20 text-center relative z-10 flex flex-col items-center">
        {/* Glow badge */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-brand-cyan tracking-wide uppercase mb-8 shadow-sm"
        >
          <Zap className="w-3.5 h-3.5 fill-current animate-bounce" />
          <span>Interactive AI Startup Boardroom</span>
        </motion.div>

        {/* Heading */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-4xl font-display font-extrabold text-5xl md:text-7xl leading-tight tracking-tight text-white mb-6"
        >
          One Prompt. Four AI Experts.<br />
          <span className="bg-gradient-to-r from-brand-cyan via-brand-indigo to-brand-violet bg-clip-text text-transparent">
            Better Startup Decisions.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl text-slate-400 text-base md:text-lg leading-relaxed mb-10"
        >
          FoundrAI helps entrepreneurs validate ideas, create marketing strategies, hire smarter teams, and understand legal requirements through four specialized AI advisors.
        </motion.p>

        {/* CTAs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-16"
        >
          <motion.button 
            onClick={() => setView('dashboard')}
            whileHover={{ scale: 1.04, boxShadow: '0 0 25px rgba(99, 102, 241, 0.4)' }}
            whileTap={{ scale: 0.96 }}
            className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-bold text-white bg-gradient-to-r from-brand-cyan via-brand-indigo to-brand-violet shadow-indigo-glow transition-all flex items-center justify-center gap-2 group"
          >
            Get Started Free
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
          <motion.a 
            href="#why-founders"
            whileHover={{ scale: 1.02 }}
            className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-semibold text-slate-300 hover:text-white glass-button flex items-center justify-center gap-2"
          >
            Explore AI Board
          </motion.a>
        </motion.div>

        {/* Typewriter Live Demo Preview */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full max-w-4xl rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-md shadow-glass p-3 relative group text-left"
        >
          <div className="absolute -inset-0.5 bg-gradient-to-r from-brand-cyan to-brand-violet rounded-2xl opacity-10 group-hover:opacity-15 blur-xl transition-all duration-700 pointer-events-none" />
          <div className="rounded-xl overflow-hidden bg-dark border border-white/5 relative flex flex-col h-[500px]">
            {/* Header window control */}
            <div className="h-11 bg-slate-950/60 border-b border-white/5 flex items-center justify-between px-4 shrink-0">
              <div className="flex gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <div className="text-[11px] text-slate-500 font-mono tracking-wider flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />
                foundrai-demo-simulation.sh
              </div>
              <button 
                onClick={handleRestartDemo}
                className="p-1 rounded text-slate-500 hover:text-white hover:bg-white/5 transition-colors"
                title="Restart Live Simulation"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>
            
            {/* Terminal Sandbox Screen */}
            <div className="flex-1 p-5 overflow-y-auto font-sans space-y-4 bg-dark/40 min-h-0">
              
              {/* Typewriter Prompt Mock */}
              <div className="flex gap-2.5">
                <div className="w-6.5 h-6.5 rounded bg-white/5 border border-white/10 flex items-center justify-center font-bold text-xs text-slate-400 p-1 shrink-0">
                  F
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm max-w-[85%] text-slate-200">
                  <span className="font-mono text-brand-cyan font-bold block text-[10px] uppercase tracking-wider mb-0.5">Entrepreneur Prompt</span>
                  {typedInputText}
                  {demoVisibleIndex === 0 && <span className="inline-block w-1.5 h-4 bg-brand-cyan ml-0.5 animate-pulse" />}
                </div>
              </div>

              {/* Sequential Agent Replies */}
              <AnimatePresence>
                {DEMO_STEPS.slice(1).map((step, idx) => {
                  const stepIndex = idx + 1;
                  const isVisible = demoVisibleIndex >= stepIndex;
                  const isCurrentlyTyping = demoTypingIndex === stepIndex;

                  if (!isVisible && !isCurrentlyTyping) return null;

                  return (
                    <motion.div 
                      key={step.role}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex gap-2.5"
                    >
                      <div className="w-6.5 h-6.5 rounded bg-slate-800 flex items-center justify-center text-sm shrink-0 shadow-sm border border-white/5">
                        {step.avatar}
                      </div>
                      
                      {isCurrentlyTyping ? (
                        /* Pulsing Typing dots indicator */
                        <div className="bg-slate-900/60 border border-white/5 rounded-xl px-4 py-3 flex items-center gap-1.5">
                          <span className="text-[10px] text-slate-500 font-mono mr-1">{step.name} writing</span>
                          <span className={`w-1.5 h-1.5 rounded-full ${step.dotColor} typing-dot`} />
                          <span className={`w-1.5 h-1.5 rounded-full ${step.dotColor} typing-dot`} />
                          <span className={`w-1.5 h-1.5 rounded-full ${step.dotColor} typing-dot`} />
                        </div>
                      ) : (
                        /* Agent Response block */
                        <div className={`rounded-xl px-4 py-3 bg-gradient-to-br border text-slate-300 max-w-[90%] md:max-w-[80%] ${step.color} shadow-sm`}>
                          <span className="font-mono text-brand-cyan font-bold block text-[10px] uppercase tracking-wider mb-1.5">{step.name} directive</span>
                          {renderMarkdown(step.content)}
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
            
            {/* Simulation prompt footer */}
            <div className="h-9 border-t border-white/5 bg-slate-950/60 flex items-center justify-between px-5 text-[10px] text-slate-500 select-none shrink-0">
              <span className="flex items-center gap-1">
                <Activity className="w-3 h-3 text-brand-cyan animate-pulse" />
                Live Demo Active
              </span>
              <span>Cycles completed automatically</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Why Founders Love FoundrAI */}
      <section id="why-founders" className="max-w-7xl mx-auto px-6 py-24 border-t border-white/5 relative z-10">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display font-bold text-3xl md:text-5xl text-white mb-4">
              Why Founders Love FoundrAI
            </h2>
            <p className="max-w-xl mx-auto text-slate-400 text-sm md:text-base">
              A comprehensive virtual board of experts designed to bypass traditional startup blindspots.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featureCards.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className="glass-card rounded-2xl p-6 relative flex flex-col justify-between group overflow-hidden border border-white/5 cursor-default"
              >
                {/* Subtle hover gradient background */}
                <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${feat.color} opacity-0 blur-2xl group-hover:opacity-10 transition-opacity duration-300`} />
                <div>
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-tr ${feat.color} text-white flex items-center justify-center mb-5 shadow-md`}>
                    <Icon className="w-5.5 h-5.5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-white mb-2 group-hover:text-brand-cyan transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 border-t border-white/5 relative z-10">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display font-bold text-3xl md:text-5xl text-white mb-4">
              How It Works
            </h2>
            <p className="max-w-xl mx-auto text-slate-400 text-sm md:text-base">
              Scale your concept from ideation to launch in four simple, guided steps.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {steps.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass-card rounded-2xl p-6 border border-white/5 flex flex-col justify-between relative group"
            >
              {/* Connector line for large screens */}
              {i < 3 && (
                <div className="hidden lg:block absolute top-12 left-[105%] w-[40%] h-[1px] bg-gradient-to-r from-brand-indigo/35 to-transparent z-0 pointer-events-none" />
              )}
              
              <div>
                <span className="font-display font-extrabold text-3xl text-brand-indigo group-hover:text-brand-cyan transition-colors block mb-4">
                  {item.step}
                </span>
                <h3 className="font-display font-bold text-sm text-white mb-2">{item.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 relative z-10 bg-slate-950/40">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-gradient-to-tr from-brand-cyan to-brand-indigo text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="font-display font-bold text-sm tracking-tight text-white">FoundrAI</span>
          </div>
          <p className="text-xs text-slate-500 font-sans">
            © {new Date().getFullYear()} FoundrAI Inc. All rights reserved. Powered by Framer Motion.
          </p>
          <div className="flex gap-4 text-xs text-slate-400 font-medium">
            <a href="#why-founders" className="hover:text-white transition-colors">Features</a>
            <span className="text-slate-600">|</span>
            <span className="text-slate-500">FastAPI & Gemini Platform</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
