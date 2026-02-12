
import React from 'react';
import { UserRole } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface SignUpProps {
  role: UserRole;
  onBack: () => void;
  onComplete: () => void;
}

const SignUp: React.FC<SignUpProps> = ({ role, onBack, onComplete }) => {
  const { t } = useLanguage();
  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-slate-900">
      <header className="px-4 py-4 flex items-center border-b border-slate-100 dark:border-slate-800">
        <button onClick={onBack} className="p-2 text-primary">
          <span className="material-icons-round">chevron_left</span>
        </button>
        <h1 className="flex-1 text-center font-bold text-lg mr-8">
          {role === UserRole.DOCTOR ? t('medicalLicense') : t('patientId')}
        </h1>
      </header>

      <main className="flex-1 px-8 py-10 overflow-y-auto">
        <div className="mb-10">
          <h2 className="text-3xl font-bold mb-3">{t('createAccount')}</h2>
          <p className="text-sm text-slate-500 leading-relaxed">
            Join our healthcare platform to manage your appointments and clinical records securely.
          </p>
        </div>

        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onComplete(); }}>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">{t('fullName')}</label>
            <div className="relative group">
              <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">person_outline</span>
              <input 
                type="text" 
                placeholder="e.g. John Doe"
                className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl focus:border-primary focus:ring-0 transition-all outline-none"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">
              {role === UserRole.DOCTOR ? t('medicalLicense') : t('patientId')}
            </label>
            <div className="relative">
              <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">badge</span>
              <input 
                type="text" 
                placeholder={role === UserRole.DOCTOR ? "e.g. ML-992012" : "Enter your patient ID"}
                className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl focus:border-primary focus:ring-0 transition-all outline-none"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">{t('dob')}</label>
            <div className="relative">
              <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">calendar_today</span>
              <input 
                type="text" 
                placeholder="DD/MM/YYYY"
                className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl focus:border-primary focus:ring-0 transition-all outline-none"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">{t('phone')}</label>
            <div className="relative">
              <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">phone_iphone</span>
              <input 
                type="tel" 
                placeholder="+1 (555) 000-0000"
                className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl focus:border-primary focus:ring-0 transition-all outline-none"
              />
            </div>
          </div>

          <p className="text-[11px] text-slate-500 text-center px-4 leading-normal mt-10">
            By clicking Create Account, you agree to our <span className="text-primary font-bold cursor-pointer">Terms of Service</span> and <span className="text-primary font-bold cursor-pointer">Privacy Policy</span>.
          </p>

          <button 
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-5 rounded-3xl shadow-xl shadow-primary/30 transition-all active:scale-95 mt-6"
          >
            {t('createAccount')}
          </button>
        </form>
        
        <div className="mt-8 text-center pb-8">
          <p className="text-sm text-slate-500">
            {t('alreadyAccount')}{' '}
            <button 
              onClick={onBack}
              className="text-primary font-bold hover:underline"
            >
              {t('login')}
            </button>
          </p>
        </div>
      </main>
    </div>
  );
};

export default SignUp;
