import React from 'react';
import { Menu, Activity, ShieldAlert, KeyRound, Sparkles, User } from 'lucide-react';

export default function Navbar({ currentView, setSidebarOpen, geminiKey, setView }) {
  const getHeaderTitle = () => {
    switch (currentView) {
      case 'dashboard': return 'Dashboard Overview';
      case 'boardroom': return 'AI Board Meeting';
      case 'ceo': return 'CEO Strategy Advisor';
      case 'marketing': return 'Marketing & Growth Expert';
      case 'hiring': return 'Hiring & Team Planner';
      case 'legal': return 'Compliance & Legal Advisor';
      case 'analytics': return 'Performance & Analytics';
      case 'settings': return 'Configuration Settings';
      default: return 'FoundrAI Workspace';
    }
  };

  return (
    <header className="sticky top-0 right-0 left-0 h-20 px-6 lg:px-8 border-b border-white/5 glass-navbar flex items-center justify-between z-30">
      {/* Left side: Mobile Toggle & Page Title */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-2 -ml-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 lg:hidden transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h2 className="font-display font-bold text-lg lg:text-xl text-white tracking-wide">
            {getHeaderTitle()}
          </h2>
          <p className="hidden sm:block text-xs text-slate-400 mt-0.5">
            Welcome back to your startup cockpit.
          </p>
        </div>
      </div>

      {/* Right side: App status and key indicator */}
      <div className="flex items-center gap-3 md:gap-5">
        {/* API Key Status Pill */}
        <button
          onClick={() => setView('settings')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
            geminiKey 
              ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400 shadow-sm'
              : 'bg-amber-500/10 border-amber-500/25 text-amber-400 hover:bg-amber-500/15'
          }`}
          title={geminiKey ? 'Gemini API Key active' : 'Click to add Gemini API Key'}
        >
          <KeyRound className="w-3.5 h-3.5" />
          <span className="hidden md:inline">{geminiKey ? 'API Key Configured' : 'Missing API Key'}</span>
          <span className="md:hidden">{geminiKey ? 'Active' : 'Add Key'}</span>
        </button>

        {/* System Health Indicator */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/5 text-xs text-slate-300">
          <Activity className="w-3.5 h-3.5 text-brand-cyan animate-pulse" />
          <span>Systems Active</span>
        </div>

        {/* Quick User Avatar */}
        <button 
          onClick={() => setView('settings')}
          className="w-10 h-10 rounded-xl border border-white/10 hover:border-brand-cyan bg-white/5 flex items-center justify-center text-slate-300 hover:text-white transition-all shadow-glass"
        >
          <User className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
