import React from 'react';
import { 
  Briefcase, 
  TrendingUp, 
  Users, 
  Scale, 
  ArrowRight, 
  Sparkles, 
  MessageSquare, 
  Clock, 
  Zap, 
  TrendingDown,
  ChevronRight,
  UsersRound
} from 'lucide-react';

export default function DashboardOverview({ setView, profile = {} }) {
  const stats = [
    { name: 'Total Queries Run', value: '142', change: '+24% this week', type: 'up' },
    { name: 'Active Consultants', value: '4 / 4', change: 'All online', type: 'neutral' },
    { name: 'Hours Saved (Est)', value: '38.5 hrs', change: '+$1,925 value equivalent', type: 'up' },
    { name: 'Credits Remaining', value: '88%', change: 'Resets in 18 days', type: 'neutral' }
  ];

  const agents = [
    {
      id: 'ceo',
      title: 'CEO Advisor',
      desc: 'Formulate strategy, validate markets, plan revenue models, and audit risk.',
      icon: Briefcase,
      color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20 hover:border-cyan-500/40',
      activePrompt: 'Run SWOT analysis on a micro-SaaS pricing structure'
    },
    {
      id: 'marketing',
      title: 'Marketing Expert',
      desc: 'Design launch campaigns, compile SEO outlines, write posts, and audit position.',
      icon: TrendingUp,
      color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20 hover:border-emerald-500/40',
      activePrompt: 'Outline a viral marketing plan for a product launch'
    },
    {
      id: 'hiring',
      title: 'Hiring Assistant',
      desc: 'Draft descriptions, generate interview logs, evaluate talent, and schedule boards.',
      icon: Users,
      color: 'text-purple-400 bg-purple-500/10 border-purple-500/20 hover:border-purple-500/40',
      activePrompt: 'Generate a Senior React Developer JD with React 19 rules'
    },
    {
      id: 'legal',
      title: 'Legal Advisor',
      desc: 'Create non-disclosure documents, examine privacy rules, and prepare startup forms.',
      icon: Scale,
      color: 'text-rose-400 bg-rose-500/10 border-rose-500/20 hover:border-rose-500/40',
      activePrompt: 'Draft a standard mutual Non-Disclosure Agreement (NDA)'
    }
  ];

  const recentChats = [
    { agent: 'CEO Advisor', topic: 'SWOT Analysis for Web3 App', date: '2 hours ago', queries: 4 },
    { agent: 'Marketing Expert', topic: 'LinkedIn Launch Calendar', date: 'Yesterday', queries: 7 },
    { agent: 'Legal Advisor', topic: 'Consultant NDA review', date: '3 days ago', queries: 2 },
    { agent: 'Hiring Assistant', topic: 'Product Manager Job Specs', date: '5 days ago', queries: 3 }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Banner Greeting */}
      <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-r from-slate-900 via-indigo-950/20 to-slate-900 p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute top-0 right-0 w-80 h-full bg-gradient-to-l from-brand-indigo/10 to-transparent blur-3xl pointer-events-none" />
        <div className="max-w-2xl relative z-10">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-xs text-indigo-300 font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5 fill-current animate-pulse-slow" />
            <span>AI Cockpit Active</span>
          </div>
          <h2 className="font-display font-extrabold text-2xl md:text-3xl text-white tracking-wide mb-2">
            Accelerate your roadmap, {profile.name || 'Founder'}.
          </h2>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed">
            Your virtual board is primed. Initiate a unified board meeting to run simultaneous analyses across strategy, marketing, recruitment, and legal compliance.
          </p>
        </div>
        <button
          onClick={() => setView('boardroom')}
          className="relative z-10 px-6 py-3 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-brand-cyan to-brand-indigo hover:opacity-90 active:scale-95 shadow-glass-glow flex items-center gap-2 transition-all whitespace-nowrap"
        >
          <UsersRound className="w-4 h-4" />
          Launch Board Meeting
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="glass-card rounded-2xl p-5 border border-white/5 relative overflow-hidden">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-2">{stat.name}</span>
            <div className="flex items-baseline gap-2">
              <span className="font-display font-bold text-2xl md:text-3xl text-white">{stat.value}</span>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                stat.type === 'up' 
                  ? 'bg-emerald-500/10 text-emerald-400' 
                  : 'bg-slate-800 text-slate-400'
              }`}>
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Grid: Launch Agents & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Launch Agents Grid */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-lg text-white">Consult your AI Advisors</h3>
            <span className="text-xs text-slate-500">Pick an agent to start chatting</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
            {agents.map(agent => {
              const Icon = agent.icon;
              return (
                <div 
                  key={agent.id}
                  onClick={() => setView(agent.id)}
                  className={`glass-card rounded-2xl p-5 border cursor-pointer group flex flex-col justify-between h-48 transition-all duration-300 ${agent.color}`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 transition-transform duration-300 group-hover:scale-110">
                        <Icon className="w-5 h-5" />
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
                    </div>
                    <h4 className="font-display font-bold text-white text-base mb-1.5">{agent.title}</h4>
                    <p className="text-slate-400 text-xs leading-relaxed line-clamp-2">{agent.desc}</p>
                  </div>
                  
                  <div className="text-[10px] text-slate-500 truncate border-t border-white/5 pt-3 group-hover:text-slate-300 flex items-center gap-1.5">
                    <Zap className="w-3 h-3 text-brand-cyan" />
                    <span>Try: &quot;{agent.activePrompt}&quot;</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Activity Panel */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-lg text-white">Recent Advisor Logs</h3>
            <button 
              onClick={() => setView('analytics')} 
              className="text-xs text-brand-cyan hover:underline font-semibold flex items-center gap-0.5"
            >
              Analytics
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="glass-card rounded-2xl border border-white/5 divide-y divide-white/5 overflow-hidden">
            {recentChats.map((chat, i) => (
              <div 
                key={i} 
                className="p-4 hover:bg-white/[0.02] cursor-pointer transition-colors flex items-center justify-between gap-4"
                onClick={() => setView(chat.agent.toLowerCase().split(' ')[0])}
              >
                <div className="min-w-0">
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full inline-block mb-1.5 ${
                    chat.agent === 'CEO Advisor' ? 'bg-cyan-500/10 text-cyan-400' :
                    chat.agent === 'Marketing Expert' ? 'bg-emerald-500/10 text-emerald-400' :
                    chat.agent === 'Legal Advisor' ? 'bg-rose-500/10 text-rose-400' :
                    'bg-purple-500/10 text-purple-400'
                  }`}>
                    {chat.agent}
                  </span>
                  <h4 className="text-sm font-medium text-slate-200 truncate">{chat.topic}</h4>
                  <div className="flex items-center gap-3 mt-1 text-[11px] text-slate-500">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{chat.date}</span>
                    <span className="flex items-center gap-1"><MessageSquare className="w-3.5 h-3.5" />{chat.queries} messages</span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-600 shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Boardroom Suggestion Card */}
      <div className="glass-card rounded-2xl p-5 border border-white/5 flex flex-col md:flex-row items-center gap-5 justify-between">
        <div className="flex items-center gap-4 text-center md:text-left flex-col md:flex-row">
          <div className="w-12 h-12 rounded-full bg-brand-cyan/15 flex items-center justify-center text-brand-cyan shrink-0 border border-brand-cyan/20">
            <UsersRound className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white">Initiate Unified AI Board Meeting</h4>
            <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
              Pitch your concept to all advisors simultaneously. Walk away with structured business, marketing, recruitment, and legal directives inside a unified roadmap.
            </p>
          </div>
        </div>
        <button 
          onClick={() => setView('boardroom')}
          className="px-5 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-brand-cyan to-brand-indigo hover:opacity-95 rounded-xl flex items-center gap-1.5 shrink-0 transition-colors shadow-glass-glow"
        >
          Run Board Meeting
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
