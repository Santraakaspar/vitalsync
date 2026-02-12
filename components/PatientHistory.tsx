
import React from 'react';
import { AppScreen } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface PatientHistoryProps {
  onNavigate: (screen: AppScreen) => void;
}

const PatientHistory: React.FC<PatientHistoryProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  // Mock historical data showing improving trends
  const historyData = [
    { date: 'Today', sugar: 110, hr: 88, chol: 180, bp: '120/80', status: 'Improving' },
    { date: 'Oct 15, 2023', sugar: 128, hr: 92, chol: 195, bp: '135/85', status: 'Stable' },
    { date: 'Sep 28, 2023', sugar: 145, hr: 98, chol: 210, bp: '142/90', status: 'Warning' },
    { date: 'Sep 05, 2023', sugar: 162, hr: 105, chol: 235, bp: '150/95', status: 'Critical' },
  ];

  // Helper to generate a simple trend line for SVGs
  const generateTrendLine = (data: number[], height: number, width: number) => {
    const maxVal = Math.max(...data) * 1.2;
    const minVal = Math.min(...data) * 0.8;
    const range = maxVal - minVal;
    
    return data.map((val, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - ((val - minVal) / range) * height;
      return `${x},${y}`;
    }).join(' ');
  };

  const sugarTrend = historyData.map(d => d.sugar).reverse();
  const hrTrend = historyData.map(d => d.hr).reverse();

  return (
    <div className="flex-1 flex flex-col bg-background-light dark:bg-background-dark pb-24">
      <header className="px-6 py-8 flex flex-col">
        <div className="flex items-center gap-2 mb-2">
          <button onClick={() => onNavigate(AppScreen.PATIENT_DASHBOARD)} className="text-primary -ml-2 p-1">
            <span className="material-icons-round text-2xl">chevron_left</span>
          </button>
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{t('patientRecords')}</span>
        </div>
        <h1 className="text-3xl font-black tracking-tight">{t('vitalsHistory')}</h1>
        <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">{t('progressTimeline')}</p>
      </header>

      <main className="px-6 space-y-8 flex-1 overflow-y-auto no-scrollbar">
        {/* Progress Score / Overall Trend */}
        <section className="bg-slate-900 rounded-[2rem] p-6 text-white shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">{t('healthRecoveryIndex')}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black">82%</span>
                  <span className="text-green-400 text-xs font-bold uppercase tracking-tighter flex items-center gap-1">
                    <span className="material-icons-round text-sm">trending_up</span>
                    +12% this month
                  </span>
                </div>
              </div>
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md">
                <span className="material-icons-round text-primary">analytics</span>
              </div>
            </div>
            <p className="mt-6 text-[11px] font-bold text-slate-300 leading-relaxed uppercase tracking-wide">
              Your biometric markers are showing consistent improvement since September. Your metabolism is stabilizing.
            </p>
          </div>
          {/* Abstract background flare */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -mr-10 -mt-10"></div>
        </section>

        {/* Trend Flow Charts */}
        <section className="space-y-4">
          <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">{t('progressCharts')}</h2>
          
          <div className="grid grid-cols-1 gap-4">
            {/* Sugar Trend Chart */}
            <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('sugar')}</p>
                  <p className="text-lg font-black text-slate-800 dark:text-white">110 mg/dL <span className="text-green-500 text-[10px] font-black ml-1 uppercase">{t('optimal')}</span></p>
                </div>
                <div className="w-8 h-8 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-center text-blue-500">
                  <span className="material-icons-round text-sm">water_drop</span>
                </div>
              </div>
              <div className="h-20 w-full mt-4">
                <svg className="w-full h-full" viewBox="0 0 100 40">
                  <polyline
                    fill="none"
                    stroke="#1c74e9"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={generateTrendLine(sugarTrend, 40, 100)}
                  />
                  <circle cx="100" cy={40 - ((sugarTrend[3] - 100) / (162 - 100) * 40)} r="2" fill="#1c74e9" />
                </svg>
              </div>
              <div className="flex justify-between mt-2 text-[8px] font-black text-slate-400 uppercase tracking-widest">
                <span>30 Days ago</span>
                <span>Today</span>
              </div>
            </div>

            {/* Heart Rate Trend Chart */}
            <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('heartRate')}</p>
                  <p className="text-lg font-black text-slate-800 dark:text-white">88 BPM <span className="text-green-500 text-[10px] font-black ml-1 uppercase">{t('optimal')}</span></p>
                </div>
                <div className="w-8 h-8 bg-red-50 dark:bg-red-900/20 rounded-lg flex items-center justify-center text-red-500">
                  <span className="material-icons-round text-sm">favorite</span>
                </div>
              </div>
              <div className="h-20 w-full mt-4">
                <svg className="w-full h-full" viewBox="0 0 100 40">
                  <polyline
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={generateTrendLine(hrTrend, 40, 100)}
                  />
                  <circle cx="100" cy={40 - ((hrTrend[3] - 80) / (105 - 80) * 40)} r="2" fill="#ef4444" />
                </svg>
              </div>
              <div className="flex justify-between mt-2 text-[8px] font-black text-slate-400 uppercase tracking-widest">
                <span>30 Days ago</span>
                <span>Today</span>
              </div>
            </div>
          </div>
        </section>

        {/* Historical List */}
        <section className="space-y-4 pb-12">
          <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">{t('clinicalTimeline')}</h2>
          <div className="space-y-4">
            {historyData.map((item, idx) => (
              <div key={idx} className="relative pl-8 group">
                {/* Timeline connector */}
                {idx !== historyData.length - 1 && (
                  <div className="absolute left-[7px] top-6 bottom-[-16px] w-0.5 bg-slate-200 dark:bg-slate-700 group-last:hidden"></div>
                )}
                <div className={`absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 border-white dark:border-slate-900 z-10 ${
                  item.status === 'Improving' ? 'bg-green-500' : 
                  item.status === 'Stable' ? 'bg-blue-500' :
                  item.status === 'Warning' ? 'bg-orange-500' : 'bg-red-500'
                }`}></div>
                
                <div className="bg-white dark:bg-slate-800 p-5 rounded-[1.5rem] border border-slate-100 dark:border-slate-700 shadow-sm active:scale-95 transition-all">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] mb-1">{item.date}</p>
                      <h4 className="font-bold text-slate-800 dark:text-white uppercase text-[11px] tracking-widest">{item.status} Status</h4>
                    </div>
                    <span className="material-icons-round text-slate-300">chevron_right</span>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-slate-50 dark:bg-slate-900/40 p-2 rounded-xl text-center">
                      <p className="text-[8px] font-black text-slate-400 uppercase">{t('sugar')}</p>
                      <p className="text-xs font-black">{item.sugar}</p>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-900/40 p-2 rounded-xl text-center">
                      <p className="text-[8px] font-black text-slate-400 uppercase">{t('heartRate')}</p>
                      <p className="text-xs font-black">{item.hr}</p>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-900/40 p-2 rounded-xl text-center">
                      <p className="text-[8px] font-black text-slate-400 uppercase">{t('cholesterol')}</p>
                      <p className="text-xs font-black">{item.chol}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl border-t border-slate-100 dark:border-slate-800 px-8 pt-4 pb-8 z-50">
        <div className="max-w-md mx-auto flex justify-between items-center">
          <button onClick={() => onNavigate(AppScreen.PATIENT_DASHBOARD)} className="flex flex-col items-center gap-1.5 text-slate-400">
            <span className="material-icons-round text-2xl">insights</span>
            <span className="text-[9px] font-black uppercase tracking-widest">{t('protocol')}</span>
          </button>
          <button className="flex flex-col items-center gap-1.5 text-primary">
            <span className="material-icons-round text-2xl">assignment</span>
            <span className="text-[9px] font-black uppercase tracking-widest">{t('history')}</span>
          </button>
          <button onClick={() => onNavigate(AppScreen.AI_CHAT)} className="flex flex-col items-center gap-1.5 text-slate-400">
            <span className="material-icons-round text-2xl">forum</span>
            <span className="text-[9px] font-black uppercase tracking-widest">{t('consult')}</span>
          </button>
          <button onClick={() => onNavigate(AppScreen.SETTINGS)} className="flex flex-col items-center gap-1.5 text-slate-400">
            <span className="material-icons-round text-2xl">account_circle</span>
            <span className="text-[9px] font-black uppercase tracking-widest">{t('profile')}</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default PatientHistory;
