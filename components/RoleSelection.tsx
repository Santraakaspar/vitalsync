
import React, { useState } from 'react';
import { UserRole } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface RoleSelectionProps {
  onSelect: (role: UserRole) => void;
}

const RoleSelection: React.FC<RoleSelectionProps> = ({ onSelect }) => {
  const [selected, setSelected] = useState<UserRole | null>(null);
  const { t } = useLanguage();

  return (
    <div className="flex-1 px-8 pt-12 flex flex-col">
      <div className="flex justify-center mb-10">
        <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center shadow-xl shadow-primary/20">
          <span className="material-icons-round text-white text-3xl">medical_services</span>
        </div>
      </div>

      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight mb-3">{t('getStarted')}</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm px-4">
          Please select your profile type to customize your healthcare experience.
        </p>
      </div>

      <div className="space-y-4 flex-1">
        <button 
          onClick={() => setSelected(UserRole.DOCTOR)}
          className={`w-full text-left p-6 rounded-3xl border-2 transition-all duration-300 flex items-center gap-5 ${
            selected === UserRole.DOCTOR 
              ? 'border-primary bg-primary/5 shadow-lg' 
              : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-800 shadow-sm'
          }`}
        >
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors ${
            selected === UserRole.DOCTOR ? 'bg-primary text-white' : 'bg-primary/10 text-primary'
          }`}>
            <span className="material-icons-round text-3xl">medical_information</span>
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-lg">{t('imDoctor')}</h3>
            <p className="text-xs text-slate-500 mt-0.5">{t('doctorDesc')}</p>
          </div>
          {selected === UserRole.DOCTOR && (
            <span className="material-icons-round text-primary">check_circle</span>
          )}
        </button>

        <button 
          onClick={() => setSelected(UserRole.PATIENT)}
          className={`w-full text-left p-6 rounded-3xl border-2 transition-all duration-300 flex items-center gap-5 ${
            selected === UserRole.PATIENT 
              ? 'border-primary bg-primary/5 shadow-lg' 
              : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-800 shadow-sm'
          }`}
        >
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors ${
            selected === UserRole.PATIENT ? 'bg-primary text-white' : 'bg-primary/10 text-primary'
          }`}>
            <span className="material-icons-round text-3xl">person</span>
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-lg">{t('imPatient')}</h3>
            <p className="text-xs text-slate-500 mt-0.5">{t('patientDesc')}</p>
          </div>
          {selected === UserRole.PATIENT && (
            <span className="material-icons-round text-primary">check_circle</span>
          )}
        </button>
      </div>

      <div className="mt-auto pb-6">
        <button 
          disabled={!selected}
          onClick={() => selected && onSelect(selected)}
          className="w-full bg-primary disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/90 text-white font-bold py-5 rounded-3xl shadow-xl shadow-primary/30 transition-all active:scale-95"
        >
          {t('continue')}
        </button>
        <p className="text-center text-[10px] text-slate-400 mt-6 uppercase tracking-widest font-black">
          HealthFlow Secure Access Platform
        </p>
      </div>
    </div>
  );
};

export default RoleSelection;
