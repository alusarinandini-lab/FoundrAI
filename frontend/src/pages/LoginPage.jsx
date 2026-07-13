import React, { useState } from 'react';
import { Sparkles, Mail, Lock, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LoginPage({ setView, setProfile }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [startup, setStartup] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Please fill in email and password credentials.');
      return;
    }

    // Save mock session details
    localStorage.setItem('foundrai_authenticated', 'true');
    
    // Auto-derive a founder name from email if not filled
    const derivedName = name.trim() || email.split('@')[0].replace(/[^a-zA-Z]/g, ' ');
    const formattedName = derivedName.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    
    const userProfile = {
      name: formattedName || 'Founder',
      startup: startup.trim() || 'My Startup Inc.',
      email: email.trim(),
      avatarChar: (formattedName || 'F').charAt(0).toUpperCase()
    };

    setProfile(userProfile);
    localStorage.setItem('foundrai_profile', JSON.stringify(userProfile));
    
    // Redirect to dashboard
    setView('dashboard');
  };

  return (
    <div className="relative min-h-screen grid-bg overflow-x-hidden flex items-center justify-center p-6">
      {/* Glow Blobs */}
      <div className="glow-blob bg-brand-indigo -top-20 -left-20" />
      <div className="glow-blob bg-brand-cyan bottom-10 right-10" />

      {/* Main Login Card */}
      <motion.div 
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md glass-card rounded-2xl p-8 border border-white/5 shadow-glass relative overflow-hidden"
      >
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-brand-cyan to-brand-indigo opacity-5 blur-2xl pointer-events-none" />

        {/* Brand header */}
        <div className="text-center mb-8">
          <div className="inline-flex p-3 rounded-2xl bg-gradient-to-tr from-brand-cyan to-brand-indigo text-white shadow-indigo-glow mb-4">
            <Sparkles className="w-6 h-6 animate-pulse-slow" />
          </div>
          <h2 className="font-display font-extrabold text-2xl text-white tracking-wide">
            Access Your Boardroom
          </h2>
          <p className="text-xs text-slate-400 mt-1.5">
            Sign in with mock credentials to begin dashboard practice.
          </p>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold text-center mb-5 animate-shake">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          {/* Credentials */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-brand-cyan" />
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="founder@foundrai.com"
              className="w-full px-4 py-3 rounded-xl text-sm glass-input text-slate-100 placeholder-slate-600 focus:outline-none"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-brand-cyan" />
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl text-sm glass-input text-slate-100 placeholder-slate-600 focus:outline-none"
              required
            />
          </div>

          {/* Profile details - Optional */}
          <div className="border-t border-white/5 pt-4 space-y-4">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Profile details (Optional)</span>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-slate-400">Founder Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. John Doe"
                  className="w-full px-3.5 py-2.5 rounded-lg text-xs glass-input text-slate-100 placeholder-slate-600 focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-slate-400">Startup Name</label>
                <input
                  type="text"
                  value={startup}
                  onChange={(e) => setStartup(e.target.value)}
                  placeholder="e.g. FitTech AI"
                  className="w-full px-3.5 py-2.5 rounded-lg text-xs glass-input text-slate-100 placeholder-slate-600 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(6, 182, 212, 0.4)' }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-brand-cyan to-brand-indigo shadow-glass-glow flex items-center justify-center gap-1.5 transition-all mt-6"
          >
            Sign In
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
