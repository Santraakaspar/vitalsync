
import React from 'react';
import { AppScreen, Patient } from '../types';
import { useLanguage } from '../context/LanguageContext';

const MOCK_PATIENTS: Patient[] = [
  {
    id: '1',
    name: 'Eleanor Shellstrop',
    pxId: '#MED-8821',
    time: '09:30 AM',
    status: 'ALERT',
    temp: '101.4°F',
    bp: '142/95',
    diagnosis: 'Hypertension',
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    cholesterol: '210 mg/dL',
    hemoglobin: '11.2 g/dL',
    age: 64,
    gender: 'Female',
    bmi: '24.5',
    heartRate: '72',
    bloodType: 'O+'
  },
  {
    id: '2',
    name: 'Robert Wilson',
    pxId: '#PX-4412',
    time: '10:15 AM',
    status: 'NORMAL',
    temp: '98.6°F',
    bp: '120/80',
    diagnosis: 'Annual Checkup',
    imageUrl: 'https://picsum.photos/seed/robert/100/100',
    cholesterol: '185 mg/dL',
    hemoglobin: '14.8 g/dL',
    age: 45,
    gender: 'Male',
    bmi: '26.2',
    heartRate: '68',
    bloodType: 'A-'
  },
  {
    id: '3',
    name: 'Sarah Jenkins',
    pxId: '#PX-9920',
    time: '11:00 AM',
    status: 'NORMAL',
    temp: '99.1°F',
    bp: '115/75',
    diagnosis: 'Follow-up',
    imageUrl: 'https://picsum.photos/seed/sarah/100/100',
    cholesterol: '190 mg/dL',
    hemoglobin: '13.5 g/dL',
    age: 29,
    gender: 'Female',
    bmi: '21.5',
    heartRate: '75',
    bloodType: 'B+'
  }
];

interface DoctorDashboardProps {
  onNavigate: (screen: AppScreen, data?: any) => void;
}

const DoctorDashboard: React.FC<DoctorDashboardProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  return (
    <div className="flex-1 flex flex-col bg-background-light dark:bg-background-dark pb-24">
      <header className="px-6 pt-6 pb-2">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-lg font-bold text-slate-400">{t('goodMorning')}</h1>
            <p className="text-primary text-xl font-extrabold">Dr. Jonathan Miller</p>
          </div>
          <div className="relative cursor-pointer" onClick={() => onNavigate(AppScreen.SETTINGS)}>
            <img src="https://picsum.photos/seed/doctor/100/100" className="w-12 h-12 rounded-full border-2 border-white shadow-sm" alt="Doc" />
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
          </div>
        </div>

        <div className="relative group">
          <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">search</span>
          <input 
            className="w-full bg-white dark:bg-slate-800 border-none rounded-2xl py-4 pl-12 pr-12 shadow-sm text-sm"
            placeholder={t('searchSpecialist')}
          />
          <span className="material-icons-round absolute right-4 top-1/2 -translate-y-1/2 text-primary">qr_code_scanner</span>
        </div>
      </header>

      <section className="px-6 py-4 grid grid-cols-3 gap-3">
        <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl shadow-sm border border-slate-50 dark:border-slate-700">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t('today')}</p>
          <p className="text-xl font-extrabold mt-1">12</p>
          <p className="text-[10px] text-slate-400 mt-1">{t('patients')}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl shadow-sm border border-slate-50 dark:border-slate-700">
          <p className="text-[10px] font-bold text-red-500 uppercase tracking-widest">{t('alerts')}</p>
          <p className="text-xl font-extrabold mt-1 text-red-500">02</p>
          <p className="text-[10px] text-slate-400 mt-1">Critical</p>
        </div>
        <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl shadow-sm border border-slate-50 dark:border-slate-700">
          <p className="text-[10px] font-bold text-primary uppercase tracking-widest">{t('review')}</p>
          <p className="text-xl font-extrabold mt-1">05</p>
          <p className="text-[10px] text-slate-400 mt-1">{t('pending')}</p>
        </div>
      </section>

      <section className="px-6 mt-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-extrabold flex items-center gap-2">
            {t('todayPatients')}
            <span className="bg-primary/10 text-primary text-[10px] px-2 py-0.5 rounded-full font-bold uppercase">8 LEFT</span>
          </h2>
          <button className="text-primary text-sm font-bold">View All</button>
        </div>

        <div className="space-y-4">
          {MOCK_PATIENTS.map(patient => (
            <div 
              key={patient.id} 
              onClick={() => onNavigate(AppScreen.PATIENT_PROFILE, patient)}
              className={`bg-white dark:bg-slate-800 rounded-3xl p-5 shadow-sm border-l-4 ${patient.status === 'ALERT' ? 'border-red-500' : 'border-green-500'} active:scale-98 transition-all cursor-pointer`}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex gap-4">
                  <img src={patient.imageUrl} className="w-12 h-12 rounded-xl object-cover" alt={patient.name} />
                  <div>
                    <h3 className="font-bold text-lg">{patient.name}</h3>
                    <p className="text-xs text-slate-400 font-bold">ID: {patient.pxId}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-bold text-slate-400 block">{patient.time}</span>
                  <span className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-bold uppercase mt-1 ${
                    patient.status === 'ALERT' ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-500'
                  }`}>
                    {patient.status}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-6 pt-4 border-t border-slate-50 dark:border-slate-700">
                <div className="flex items-center gap-1.5">
                  <span className="material-icons-round text-slate-300 text-sm">thermostat</span>
                  <span className={`text-xs font-bold ${patient.status === 'ALERT' ? 'text-red-500' : 'text-slate-600 dark:text-slate-300'}`}>{patient.temp}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="material-icons-round text-slate-300 text-sm">favorite</span>
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300">{patient.bp}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="material-icons-round text-slate-300 text-sm">history</span>
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300">{patient.diagnosis}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-t border-slate-100 dark:border-slate-800 px-8 pt-4 pb-8 z-50">
        <div className="max-w-md mx-auto flex justify-between items-center">
          <button className="flex flex-col items-center gap-1 text-primary">
            <span className="material-icons-round">grid_view</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">{t('dash')}</span>
          </button>
          <button onClick={() => onNavigate(AppScreen.DOCTOR_SCHEDULE)} className="flex flex-col items-center gap-1 text-slate-400">
            <span className="material-icons-round">calendar_today</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">{t('schedule')}</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-slate-400">
            <span className="material-icons-round">folder_open</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">{t('records')}</span>
          </button>
          <button onClick={() => onNavigate(AppScreen.AI_CHAT)} className="flex flex-col items-center gap-1 text-slate-400">
            <span className="material-icons-round">chat_bubble_outline</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">{t('chat')}</span>
          </button>
          <button onClick={() => onNavigate(AppScreen.SETTINGS)} className="flex flex-col items-center gap-1 text-slate-400">
            <span className="material-icons-round">settings</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">{t('settings')}</span>
          </button>
        </div>
      </nav>
      
      {/* Floating Emergency Button */}
      <button className="fixed right-6 bottom-32 w-14 h-14 bg-red-500 text-white rounded-full shadow-2xl flex items-center justify-center animate-bounce z-40">
        <span className="material-icons-round text-3xl">emergency</span>
      </button>
    </div>
  );
};

export default DoctorDashboard;
