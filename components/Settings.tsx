
import React, { useState } from 'react';
import { AppScreen, UserRole } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../translations';

interface SettingsProps {
  onNavigate: (screen: AppScreen) => void;
  currentRole: UserRole | null;
}

const Settings: React.FC<SettingsProps> = ({ onNavigate, currentRole }) => {
  const [darkMode, setDarkMode] = useState(false);
  const [showLangSelector, setShowLangSelector] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const languages: { code: Language; name: string; nativeName: string; flag: string }[] = [
    { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
    { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳' },
    { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', flag: '🇮🇳' },
    { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳' },
    { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', flag: '🇮🇳' },
  ];

  const currentLang = languages.find(l => l.code === language);

  return (
    <div className="flex-1 flex flex-col bg-background-light dark:bg-background-dark h-full">
      <header className="px-6 py-8">
        <h1 className="text-4xl font-extrabold">{t('settings')}</h1>
      </header>

      <main className="px-6 space-y-8 flex-1 overflow-y-auto pb-32 no-scrollbar">
        <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 flex items-center gap-5">
          <img src={`https://picsum.photos/seed/${currentRole === UserRole.DOCTOR ? 'doc' : 'patient'}/100/100`} className="w-16 h-16 rounded-3xl border-2 border-white" alt="Avatar" />
          <div className="flex-1">
            <h3 className="font-extrabold text-lg">{currentRole === UserRole.DOCTOR ? 'Dr. Jonathan Miller' : 'John Doe'}</h3>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{currentRole === UserRole.DOCTOR ? 'Cardiologist • #MED-2940' : 'Patient ID • #PX-8821'}</p>
          </div>
          <button className="px-4 py-2 bg-primary/10 text-primary text-[10px] font-black rounded-xl uppercase tracking-widest">{t('edit')}</button>
        </div>

        <div>
          <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2 mb-4">{t('account')}</h2>
          <div className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-700 divide-y divide-slate-50 dark:divide-slate-700">
            {[
              { label: 'Profile Information', icon: 'person', color: 'bg-blue-50 text-blue-500' },
              { label: 'Security & Password', icon: 'lock', color: 'bg-purple-50 text-purple-500' },
              { label: 'Billing & Subscription', icon: 'credit_card', color: 'bg-orange-50 text-orange-500' }
            ].map((item, idx) => (
              <button key={idx} className="w-full px-5 py-4 flex items-center justify-between group active:bg-slate-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.color}`}>
                    <span className="material-icons-round">{item.icon}</span>
                  </div>
                  <span className="text-sm font-bold">{item.label}</span>
                </div>
                <span className="material-icons-round text-slate-200 group-hover:text-primary transition-colors">chevron_right</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2 mb-4">{t('appSettings')}</h2>
          <div className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-700 divide-y divide-slate-50 dark:divide-slate-700">
            <div className="px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-red-500 flex items-center justify-center">
                  <span className="material-icons-round">notifications</span>
                </div>
                <span className="text-sm font-bold">Notifications</span>
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase">Enabled</span>
            </div>
            
            <div className="px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center">
                  <span className="material-icons-round">dark_mode</span>
                </div>
                <span className="text-sm font-bold">{t('darkMode')}</span>
              </div>
              <button 
                onClick={toggleDarkMode}
                className={`w-12 h-6 rounded-full relative transition-all duration-300 ${darkMode ? 'bg-primary' : 'bg-slate-200'}`}
              >
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-all duration-300 ${darkMode ? 'left-7' : 'left-1'}`}></div>
              </button>
            </div>

            <button 
              onClick={() => setShowLangSelector(!showLangSelector)}
              className="w-full px-5 py-4 flex items-center justify-between active:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center">
                  <span className="material-icons-round">language</span>
                </div>
                <div className="text-left">
                  <span className="text-sm font-bold">{t('language')}</span>
                  <p className="text-[9px] font-bold text-slate-400 uppercase">{currentLang?.nativeName}</p>
                </div>
              </div>
              <span className="material-icons-round text-slate-200">expand_more</span>
            </button>
          </div>
        </div>

        {showLangSelector && (
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-3 shadow-xl border border-primary/10 animate-in slide-in-from-top-2 duration-300 space-y-1">
            {languages.map((lang) => (
              <button 
                key={lang.code}
                onClick={() => {
                  setLanguage(lang.code);
                  setShowLangSelector(false);
                }}
                className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all ${
                  language === lang.code ? 'bg-primary text-white' : 'hover:bg-slate-50 dark:hover:bg-slate-700'
                }`}
              >
                <span className="text-xl">{lang.flag}</span>
                <div className="flex flex-col items-start">
                  <span className="text-sm font-bold">{lang.nativeName}</span>
                  <span className={`text-[10px] uppercase font-bold ${language === lang.code ? 'text-white/70' : 'text-slate-400'}`}>{lang.name}</span>
                </div>
                {language === lang.code && <span className="material-icons-round ml-auto text-sm">check</span>}
              </button>
            ))}
          </div>
        )}

        <button 
          onClick={() => window.location.reload()}
          className="w-full bg-slate-50 dark:bg-slate-800 text-red-500 py-5 rounded-3xl font-extrabold transition-all active:scale-95 border border-slate-100 dark:border-slate-700"
        >
          {t('signOut')}
        </button>

        <p className="text-center text-[9px] font-bold text-slate-300 uppercase tracking-widest pb-10">
          Version 2.4.0 (Build 429)
        </p>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-t border-slate-100 dark:border-slate-800 px-8 pt-4 pb-8 z-50">
        <div className="max-w-md mx-auto flex justify-between items-center">
          <button onClick={() => onNavigate(currentRole === UserRole.DOCTOR ? AppScreen.DOCTOR_DASHBOARD : AppScreen.PATIENT_DASHBOARD)} className="flex flex-col items-center gap-1 text-slate-400">
            <span className="material-icons-round">grid_view</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">{t('dash')}</span>
          </button>
          <button onClick={() => currentRole === UserRole.PATIENT && onNavigate(AppScreen.PATIENT_SCHEDULE)} className="flex flex-col items-center gap-1 text-slate-400">
            <span className="material-icons-round">calendar_today</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">{t('schedule')}</span>
          </button>
          <button onClick={() => currentRole === UserRole.PATIENT && onNavigate(AppScreen.PATIENT_HISTORY)} className="flex flex-col items-center gap-1 text-slate-400">
            <span className="material-icons-round">folder_open</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">{t('records')}</span>
          </button>
          <button onClick={() => onNavigate(AppScreen.AI_CHAT)} className="flex flex-col items-center gap-1 text-slate-400">
            <span className="material-icons-round">chat_bubble_outline</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">{t('chat')}</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-primary">
            <span className="material-icons-round">settings</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">{t('settings')}</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Settings;
