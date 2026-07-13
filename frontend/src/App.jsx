import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import DashboardOverview from './pages/DashboardOverview';
import AgentPage from './pages/AgentPage';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import BoardMeeting from './pages/BoardMeeting';
import LoginPage from './pages/LoginPage';

export default function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [geminiKey, setGeminiKey] = useState('');
  const [profile, setProfile] = useState({
    name: 'Entrepreneur',
    startup: 'My Startup Inc.',
    email: 'founder@foundrai.com',
    avatarChar: 'E'
  });

  // Init local configuration settings
  useEffect(() => {
    // Enable dark theme by default
    document.documentElement.classList.add('dark');

    // Load API Key
    const key = localStorage.getItem('foundrai_gemini_key') || '';
    setGeminiKey(key);

    // Load User Profile
    const savedProfile = localStorage.getItem('foundrai_profile');
    if (savedProfile) {
      try {
        setProfile(JSON.parse(savedProfile));
      } catch (err) {
        console.error("Failed to parse user profile settings:", err);
      }
    }

    // URL Hash Routing Synchronizer
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '');
      const validViews = ['landing', 'login', 'dashboard', 'boardroom', 'ceo', 'marketing', 'hiring', 'legal', 'analytics', 'settings'];
      const auth = localStorage.getItem('foundrai_authenticated') === 'true';

      if (validViews.includes(hash)) {
        if (hash !== 'landing' && hash !== 'login' && !auth) {
          window.location.hash = '#/login';
          setCurrentView('login');
        } else {
          setCurrentView(hash);
        }
      } else {
        window.location.hash = '#/landing';
        setCurrentView('landing');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    // Initial run
    if (window.location.hash) {
      handleHashChange();
    } else {
      window.location.hash = '#/landing';
    }

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const setView = (view) => {
    window.location.hash = `#/${view}`;
    setCurrentView(view);
  };

  // If viewing the Landing Page or Login Page, output full-width view (no dashboard wrapper)
  if (currentView === 'landing') {
    return <LandingPage setView={setView} />;
  }

  if (currentView === 'login') {
    return <LoginPage setView={setView} setProfile={setProfile} />;
  }

  // Otherwise, wrap contents in the Dashboard Shell Layout
  return (
    <div className="min-h-screen bg-dark text-slate-100 flex relative">
      {/* Sidebar navigation */}
      <Sidebar 
        currentView={currentView} 
        setView={setView} 
        sidebarOpen={sidebarOpen} 
        setSidebarOpen={setSidebarOpen} 
        profile={profile}
      />

      {/* Main Workspace Frame */}
      <div className="flex-1 flex flex-col lg:pl-72 min-h-screen">
        {/* Global top navigation */}
        <Navbar 
          currentView={currentView} 
          setSidebarOpen={setSidebarOpen} 
          geminiKey={geminiKey}
          setView={setView}
        />

        {/* Dynamic Inner Page Workspace */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto max-w-7xl w-full mx-auto">
          {currentView === 'dashboard' && (
            <DashboardOverview setView={setView} profile={profile} />
          )}
          {currentView === 'boardroom' && (
            <BoardMeeting />
          )}
          {['ceo', 'marketing', 'hiring', 'legal'].includes(currentView) && (
            <AgentPage agentId={currentView} />
          )}
          {currentView === 'analytics' && (
            <Analytics />
          )}
          {currentView === 'settings' && (
            <Settings 
              geminiKey={geminiKey} 
              setGeminiKey={setGeminiKey}
              profile={profile}
              setProfile={setProfile}
            />
          )}
        </main>
      </div>
    </div>
  );
}
