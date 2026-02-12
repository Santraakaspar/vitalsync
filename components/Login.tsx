
import React from 'react';
import { UserRole, AppScreen } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface LoginProps {
  role: UserRole;
  onBack: () => void;
  onLogin: () => void;
  onGoToSignUp: () => void;
}

const Login: React.FC<LoginProps> = ({ role, onBack, onLogin, onGoToSignUp }) => {
  const { t } = useLanguage();
  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-slate-900">
      <header className="px-4 py-4 flex items-center border-b border-slate-100 dark:border-slate-800">
        <button onClick={onBack} className="p-2 text-primary">
          <span className="material-icons-round">chevron_left</span>
        </button>
        <h1 className="flex-1 text-center font-bold text-lg mr-8">
          {role === UserRole.DOCTOR ? 'Doctor Login' : 'Patient Login'}
        </h1>
      </header>

      <main className="flex-1 px-8 py-10 overflow-y-auto">
        <div className="mb-10 text-center">
          <div className="w-20 h-20 bg-primary/10 text-primary rounded-3xl flex items-center justify-center mx-auto mb-6">
            <span className="material-icons-round text-4xl">
              {role === UserRole.DOCTOR ? 'medical_information' : 'person'}
            </span>
          </div>
          <h2 className="text-3xl font-bold mb-3">{t('welcomeBack')}</h2>
          <p className="text-sm text-slate-500 leading-relaxed px-4">
            {t('loginSubtitle')}
          </p>
        </div>

        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">
              {role === UserRole.DOCTOR ? t('medicalId') : t('patientId')}
            </label>
            <div className="relative">
              <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">alternate_email</span>
              <input 
                type="text" 
                placeholder={role === UserRole.DOCTOR ? "doctor@hospital.com" : "Enter Patient ID"}
                className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl focus:border-primary focus:ring-0 transition-all outline-none"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center ml-1">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">{t('password')}</label>
              <button type="button" className="text-primary text-[11px] font-bold hover:underline">{t('forgot')}</button>
            </div>
            <div className="relative">
              <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">lock_outline</span>
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full pl-12 pr-12 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl focus:border-primary focus:ring-0 transition-all outline-none"
              />
              <span className="material-icons-round absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 cursor-pointer">visibility_off</span>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-5 rounded-3xl shadow-xl shadow-primary/30 transition-all active:scale-95 mt-6"
          >
            {t('login')}
          </button>
        </form>

        <div className="mt-12 text-center">
          <p className="text-sm text-slate-500">
            {t('noAccount')}{' '}
            <button 
              onClick={onGoToSignUp}
              className="text-primary font-bold hover:underline"
            >
              {t('signUp')}
            </button>
          </p>
        </div>
      </main>
    </div>
  );
};

export default Login;
