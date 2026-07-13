import React from 'react';
import { 
  LayoutDashboard, 
  Briefcase, 
  TrendingUp, 
  Users, 
  Scale, 
  BarChart3, 
  Settings, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight,
  LogOut,
  X,
  UsersRound
} from 'lucide-react';

export default function Sidebar({ currentView, setView, sidebarOpen, setSidebarOpen, profile = {} }) {
  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard, category: 'General' },
    { id: 'boardroom', name: 'AI Board Meeting', icon: UsersRound, category: 'General' },
    { id: 'ceo', name: 'CEO Advisor', icon: Briefcase, category: 'AI Agents' },
    { id: 'marketing', name: 'Marketing Expert', icon: TrendingUp, category: 'AI Agents' },
    { id: 'hiring', name: 'Hiring Assistant', icon: Users, category: 'AI Agents' },
    { id: 'legal', name: 'Legal Advisor', icon: Scale, category: 'AI Agents' },
    { id: 'analytics', name: 'Analytics', icon: BarChart3, category: 'General' },
    { id: 'settings', name: 'Settings', icon: Settings, category: 'System' }
  ];

  return (
    <>
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden transition-opacity duration-300"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside 
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col w-72 glass-sidebar transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header / Brand */}
        <div className="flex items-center justify-between h-20 px-6 border-b border-white/5">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView('dashboard')}>
            <div className="p-2.5 rounded-xl bg-gradient-to-tr from-brand-cyan via-brand-indigo to-brand-violet text-white shadow-indigo-glow">
              <Sparkles className="w-5 h-5 animate-pulse-slow" />
            </div>
            <div>
              <h1 className="font-display font-bold text-xl tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                FoundrAI
              </h1>
              <span className="text-[10px] text-brand-cyan tracking-wider font-semibold uppercase">Startup Copilot</span>
            </div>
          </div>
          <button 
            onClick={() => setSidebarOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 lg:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Menu */}
        <div className="flex-1 px-4 py-6 overflow-y-auto space-y-7">
          {['General', 'AI Agents', 'System'].map(category => {
            const categoryItems = menuItems.filter(item => item.category === category);
            if (categoryItems.length === 0) return null;

            return (
              <div key={category} className="space-y-2">
                <span className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest block">
                  {category}
                </span>
                <nav className="space-y-1">
                  {categoryItems.map(item => {
                    const Icon = item.icon;
                    const isActive = currentView === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setView(item.id);
                          setSidebarOpen(false);
                        }}
                        className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 relative group ${
                          isActive 
                            ? 'text-white bg-white/5 border border-white/10 shadow-glass-glow' 
                            : 'text-slate-400 hover:text-slate-100 hover:bg-white/5 border border-transparent'
                        }`}
                      >
                        {/* Glow pill for active state */}
                        {isActive && (
                          <span className="absolute left-0 top-1/4 bottom-1/4 w-1 rounded-r-full bg-gradient-to-b from-brand-cyan to-brand-indigo shadow-cyan-glow" />
                        )}
                        <Icon className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110 ${
                          isActive ? 'text-brand-cyan' : 'text-slate-400 group-hover:text-slate-200'
                        }`} />
                        <span>{item.name}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            );
          })}
        </div>

        {/* User Footer Profile */}
        <div className="p-4 border-t border-white/5 bg-white/[0.01]">
          <div className="flex items-center gap-3 p-2 rounded-xl border border-transparent hover:border-white/5 hover:bg-white/5 transition-all duration-200">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-indigo to-brand-violet flex items-center justify-center text-white font-semibold font-display shadow-md">
              {profile.avatarChar || profile.name?.charAt(0) || 'E'}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-slate-200 truncate">{profile.name || 'Entrepreneur'}</h4>
              <p className="text-xs text-slate-500 truncate">{profile.startup || 'My Startup Inc.'}</p>
            </div>
            <button 
              onClick={() => setView('landing')}
              className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
              title="Logout to Landing"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
