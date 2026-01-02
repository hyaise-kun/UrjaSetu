import React, { useState, useEffect } from 'react';
import { CloudOff, Cloud, UserCircle, Home, BookOpen, Moon, Sun } from 'lucide-react';
import useLocalStorage from './hooks/useLocalStorage';
import Onboarding from './components/Onboarding';
import CalendarLogger from './components/CalendarLogger';
import Profile from './components/Profile';
import GuideView from './components/GuideView';
import { APPLIANCES } from './utils/constants';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';

const AppContent = () => {
  const [userAppliances, setUserAppliances] = useLocalStorage('urjasetu_appliances', null);
  const [userSettings, setUserSettings] = useLocalStorage('urjasetu_settings', { costPerUnit: 7 });
  const [logs, setLogs] = useLocalStorage('urjasetu_logs', {});
  const [theme, setTheme] = useLocalStorage('urjasetu_theme', 'dark');
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [currentView, setCurrentView] = useState('dashboard');

  const { t, toggleLanguage, language } = useLanguage();

  useEffect(() => {
    const handleStatusChange = () => setIsOnline(navigator.onLine);
    window.addEventListener('online', handleStatusChange);
    window.addEventListener('offline', handleStatusChange);
    return () => {
      window.removeEventListener('online', handleStatusChange);
      window.removeEventListener('offline', handleStatusChange);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const handleOnboardingComplete = (selectedAppliances) => {
    setUserAppliances(selectedAppliances);
  };

  useEffect(() => {
    if (userAppliances && userAppliances.length > 0 && typeof userAppliances[0] === 'string') {
      const migrated = userAppliances.map(id => ({
        id: id + '_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
        type: id,
        name: APPLIANCES[id]?.name || id
      }));
      setUserAppliances(migrated);
    }
  }, [userAppliances, setUserAppliances]);

  if (!userAppliances) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 pb-20 font-sans transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#0f172a]/90 backdrop-blur-sm border-b border-white/5 px-4 py-3 shadow-sm transition-colors duration-300">
        <div className="max-w-md mx-auto relative flex items-center justify-between">

          <div className="flex items-center space-x-2">
            <button onClick={toggleLanguage} className="p-2 rounded-full hover:bg-white/10 text-slate-300 font-bold transition-colors">
              {language === 'en' ? 'अ' : 'A'}
            </button>
            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-white/10 text-slate-300 transition-colors">
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
          </div>

          <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            {t('app.title')}
          </h1>

          <div className="flex items-center">
            <span className={"flex items-center transition-colors " + (isOnline ? 'text-green-500' : 'text-gray-400')}>
              {isOnline ? <Cloud size={20} /> : <CloudOff size={20} />}
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto p-4">
        {currentView === 'dashboard' && <CalendarLogger userAppliances={userAppliances} userSettings={userSettings} logs={logs} setLogs={setLogs} />}
        {currentView === 'guide' && <GuideView logs={logs} />}
        {currentView === 'profile' && <Profile userAppliances={userAppliances} setUserAppliances={setUserAppliances} userSettings={userSettings} setUserSettings={setUserSettings} logs={logs} />}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-[#0f172a]/90 backdrop-blur-lg border-t border-white/5 z-50 pb-safe shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.3)]">
        <div className="max-w-md mx-auto flex justify-around items-center">
          {['dashboard', 'guide', 'profile'].map((view) => (
            <button
              key={view}
              onClick={() => setCurrentView(view)}
              className={`flex flex-col items-center justify-center w-full py-3 space-y-1 transition-colors ${currentView === view
                  ? 'text-cyan-400'
                  : 'text-slate-500 hover:text-slate-300'
                }`}
            >
              {view === 'dashboard' && <Home size={24} />}
              {view === 'guide' && <BookOpen size={24} />}
              {view === 'profile' && <UserCircle size={24} />}
              <span className="text-[10px] font-medium tracking-wide uppercase">{t(`nav.${view}`)}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
};

const App = () => (
  <LanguageProvider>
    <AppContent />
  </LanguageProvider>
);

export default App;
