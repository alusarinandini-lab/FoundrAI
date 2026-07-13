import React, { useState } from 'react';
import { KeyRound, Eye, EyeOff, Save, Trash2, User, Moon, Sun, Laptop, LogOut } from 'lucide-react';

export default function Settings({ geminiKey, setGeminiKey, profile, setProfile }) {
  const [showKey, setShowKey] = useState(false);
  const [tempKey, setTempKey] = useState(geminiKey || '');
  const [name, setName] = useState(profile.name || 'Entrepreneur');
  const [startup, setStartup] = useState(profile.startup || 'My Startup Inc.');
  const [email, setEmail] = useState(profile.email || 'founder@foundrai.com');
  const [isSaved, setIsSaved] = useState(false);
  const [isThemeDark, setIsThemeDark] = useState(true);

  const handleSaveAPIKey = (e) => {
    e.preventDefault();
    setGeminiKey(tempKey);
    localStorage.setItem('foundrai_gemini_key', tempKey);
    triggerSaveToast();
  };

  const handleClearAPIKey = () => {
    setTempKey('');
    setGeminiKey('');
    localStorage.removeItem('foundrai_gemini_key');
    triggerSaveToast();
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const updatedProfile = { name, startup, email };
    setProfile(updatedProfile);
    localStorage.setItem('foundrai_profile', JSON.stringify(updatedProfile));
    triggerSaveToast();
  };

  const triggerSaveToast = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleLogout = () => {
    localStorage.removeItem('foundrai_authenticated');
    window.location.hash = '#/landing';
    window.location.reload();
  };

  const toggleTheme = () => {
    const isDark = !isThemeDark;
    setIsThemeDark(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in pb-12">
      {/* Toast Alert */}
      {isSaved && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl bg-emerald-500 text-white font-medium shadow-glass flex items-center gap-2 animate-bounce">
          <span>Settings saved successfully!</span>
        </div>
      )}

      {/* Profile Configuration */}

      {/* User Profile Form */}
      <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-6">
        <div>
          <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
            <User className="w-5 h-5 text-brand-violet" />
            User Profile
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Customize your credentials. This context helps the AI agents address you and customize prompts.
          </p>
        </div>

        <form onSubmit={handleSaveProfile} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300">Your Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl text-sm glass-input text-slate-100"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300">Startup Name</label>
              <input
                type="text"
                value={startup}
                onChange={(e) => setStartup(e.target.value)}
                className="w-full px-4 py-3 rounded-xl text-sm glass-input text-slate-100"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl text-sm glass-input text-slate-100"
            />
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-brand-indigo to-brand-violet hover:opacity-90 transition-all flex items-center gap-1.5 shadow-md"
            >
              <Save className="w-3.5 h-3.5" />
              Save Profile
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 border border-rose-500/20 transition-all flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              Log Out
            </button>
          </div>
        </form>
      </div>

      {/* Aesthetic Appearance Cards */}
      <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-6">
        <div>
          <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
            <Moon className="w-5 h-5 text-brand-cyan" />
            Appearance
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Toggle color themes to customize interface display properties.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <button 
            onClick={toggleTheme}
            className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-3 transition-all ${
              isThemeDark 
                ? 'bg-white/5 border-brand-cyan text-brand-cyan shadow-sm shadow-cyan-glow/10' 
                : 'border-white/5 bg-transparent text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Moon className="w-6 h-6" />
            <span className="text-xs font-medium">Dark Mode</span>
          </button>

          <button 
            onClick={toggleTheme}
            className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-3 transition-all ${
              !isThemeDark 
                ? 'bg-slate-100 border-indigo-600 text-indigo-600 shadow-sm' 
                : 'border-white/5 bg-transparent text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Sun className="w-6 h-6" />
            <span className="text-xs font-medium">Light Mode</span>
          </button>

          <button 
            className="p-4 rounded-xl border border-white/5 bg-transparent text-slate-400 hover:text-white hover:bg-white/5 flex flex-col items-center justify-center gap-3 transition-all cursor-not-allowed opacity-55"
            disabled
            title="System preference locks are coming soon"
          >
            <Laptop className="w-6 h-6" />
            <span className="text-xs font-medium">System Auto</span>
          </button>
        </div>
      </div>
    </div>
  );
}
