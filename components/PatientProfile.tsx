
import React, { useState } from 'react';
import { Patient } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface PatientProfileProps {
  patient: Patient | null;
  onBack: () => void;
}

const PatientProfile: React.FC<PatientProfileProps> = ({ patient, onBack }) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('Overview');

  if (!patient) return null;

  const historyEvents = [
    {
      id: 'h1',
      type: 'INPATIENT VISIT',
      title: 'St. Jude Medical Center',
      date: 'Oct 24, 2023',
      description: 'Admitted for observation following acute hypertensive episode. Stabilized with IV medication.',
      tags: ['Dr. Miller', 'Cardiology'],
      icon: 'add_box',
      iconColor: 'text-blue-500',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-500'
    },
    {
      id: 'h2',
      type: 'LAB TEST',
      title: 'Comprehensive Metabolic Panel',
      date: 'Sep 12, 2023',
      description: 'HbA1c: 6.8% (Elevated), Serum Creatinine: 0.9 mg/dL (Normal).',
      link: 'VIEW FULL REPORT',
      icon: 'science',
      iconColor: 'text-green-500',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-500'
    },
    {
      id: 'h3',
      type: 'SURGERY',
      title: 'Laparoscopic Cholecystectomy',
      date: 'May 15, 2023',
      description: 'Successful gallbladder removal. No post-operative complications reported during 2-week follow-up.',
      location: 'General Hospital East',
      icon: 'medical_services',
      iconColor: 'text-orange-500',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-500'
    },
    {
      id: 'h4',
      type: 'VACCINATION',
      title: 'Annual Influenza Vaccine',
      date: 'Mar 02, 2023',
      description: 'Fluzone High-Dose Quadrivalent administered. Lot #AF9921.',
      icon: 'medication',
      iconColor: 'text-indigo-400',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-400'
    }
  ];

  const activeMeds = [
    { name: 'Metformin', dose: '500mg', freq: 'Twice Daily', doctor: 'Dr. Sarah Miller' },
    { name: 'Lisinopril', dose: '10mg', freq: 'Once Daily (Morning)', doctor: 'Dr. Robert Chen' },
    { name: 'Atorvastatin', dose: '20mg', freq: 'Once Daily (Evening)', doctor: 'Dr. Sarah Miller' }
  ];

  const pastMeds = [
    { name: 'Amoxicillin', dose: '500mg', freq: '3x Daily (7 Days)', doctor: 'Dr. Miller', endDate: 'Oct 12, 2023' },
    { name: 'Ibuprofen', dose: '400mg', freq: 'As needed for pain', doctor: 'Dr. Chen', endDate: 'Sep 05, 2023' }
  ];

  const reports = {
    laboratory: [
      { name: 'Blood Work - Oct 2023', date: 'Oct 12, 2023', size: '2.4 MB', icon: 'science', color: 'bg-blue-50 text-blue-500' },
      { name: 'Lipid Profile', date: 'Aug 05, 2023', size: '1.1 MB', icon: 'science', color: 'bg-blue-50 text-blue-500' }
    ],
    imaging: [
      { name: 'Chest X-Ray (PA View)', date: 'Sep 18, 2023', size: '14.8 MB', icon: 'grid_view', color: 'bg-indigo-50 text-indigo-500' }
    ],
    others: [
      { name: 'ECG Results', date: 'Sep 20, 2023', size: '0.8 MB', icon: 'monitor_heart', color: 'bg-green-50 text-green-500' }
    ]
  };

  const renderOverview = () => (
    <>
      {/* Clinical Summary */}
      <section className="px-6 mb-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-black tracking-tight text-slate-800 dark:text-white">{t('clinicalSummary')}</h3>
          <button className="text-primary flex items-center gap-1">
            <span className="material-icons-round text-sm">edit</span>
            <span className="text-[11px] font-bold uppercase tracking-widest">{t('edit')}</span>
          </button>
        </div>
        <div className="bg-blue-50/40 dark:bg-slate-800/50 rounded-3xl p-6 border-l-4 border-primary">
          <p className="text-xs font-bold leading-relaxed text-slate-600 dark:text-slate-300">
            Patient reports occasional chest tightness and fatigue. Blood pressure has been trending higher over the last 3 weeks. Recommend starting low-dose ACE inhibitors and scheduling a follow-up ECG.
          </p>
          <p className="text-[9px] font-black text-primary uppercase mt-4 tracking-widest">
            Last updated: 2 hours ago by Dr. Miller
          </p>
        </div>
      </section>

      {/* Active Conditions */}
      <section className="px-6 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
        <h3 className="text-lg font-black tracking-tight text-slate-800 dark:text-white mb-4">{t('activeConditions')}</h3>
        <div className="space-y-3">
          {[
            { name: 'Hypertension (Stage 2)', date: 'Dec 2022', icon: 'monitor_heart', color: 'bg-red-50 text-red-500' },
            { name: 'Type 2 Diabetes', date: 'Mar 2021', icon: 'water_drop', color: 'bg-orange-50 text-orange-500' },
            { name: 'Mild Asthma', date: 'Childhood', icon: 'air', color: 'bg-blue-50 text-blue-500' }
          ].map((cond, idx) => (
            <div key={idx} className="flex items-center gap-4 p-4 rounded-3xl bg-white dark:bg-slate-800 border border-slate-50 dark:border-slate-700 shadow-sm transition-all active:scale-[0.98]">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${cond.color}`}>
                <span className="material-icons-round text-2xl">{cond.icon}</span>
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-black text-slate-800 dark:text-white">{cond.name}</h4>
                <p className="text-[10px] font-bold text-slate-400 mt-0.5">{t('diagnosed')} {cond.date}</p>
              </div>
              <span className="material-icons-round text-slate-200">chevron_right</span>
            </div>
          ))}
        </div>
      </section>

      {/* Allergies Alert */}
      <section className="px-6 mb-12 animate-in fade-in slide-in-from-bottom-6 duration-300">
        <div className="bg-red-50 dark:bg-red-900/10 p-5 rounded-[2rem] flex items-center gap-4 border border-red-100 dark:border-red-900/20">
          <div className="w-12 h-12 bg-red-500 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-red-500/20">
            <span className="material-icons-round text-2xl">warning</span>
          </div>
          <div>
            <h4 className="text-sm font-black text-red-600 tracking-tight">{t('allergiesDetected')}</h4>
            <p className="text-[10px] font-bold text-red-400 leading-tight mt-0.5">Penicillin, Peanuts, Latex</p>
          </div>
        </div>
      </section>
    </>
  );

  const renderHistory = () => (
    <section className="px-6 pb-20 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-black tracking-tight text-slate-800 dark:text-white">{t('medicalHistory')}</h3>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-primary text-xs font-black rounded-xl uppercase tracking-widest">
          <span className="material-icons-round text-sm">filter_list</span>
          {t('filter')}
        </button>
      </div>

      <div className="relative">
        <div className="absolute left-[23px] top-6 bottom-0 w-0.5 bg-slate-100 dark:bg-slate-800"></div>

        <div className="space-y-12">
          {historyEvents.map((event, idx) => (
            <div key={event.id} className="relative pl-14">
              <div className={`absolute left-0 top-1 w-12 h-12 rounded-full border-2 border-white dark:border-slate-900 z-10 flex items-center justify-center ${event.bgColor} shadow-sm border-${event.borderColor}`}>
                <span className={`material-icons-round ${event.iconColor}`}>{event.icon}</span>
              </div>

              <div className="flex justify-between items-start mb-1">
                <span className={`px-2 py-0.5 rounded-md text-[8px] font-black tracking-widest uppercase ${event.bgColor} ${event.iconColor}`}>
                  {t(event.type.toLowerCase().replace(' ', '') as any) || event.type}
                </span>
                <span className="text-[10px] font-bold text-slate-400">{event.date}</span>
              </div>

              <h4 className="text-sm font-black text-slate-800 dark:text-white mb-3">{event.title}</h4>

              <div className="bg-slate-50/50 dark:bg-slate-800/50 p-5 rounded-3xl border border-slate-100 dark:border-slate-700/50">
                <p className="text-xs font-bold leading-relaxed text-slate-500 dark:text-slate-400 mb-4">
                  {event.description}
                </p>
                {event.tags && (
                  <div className="flex flex-wrap gap-2">
                    {event.tags.map(tag => (
                      <span key={tag} className="px-3 py-1.5 bg-slate-200/50 dark:bg-slate-700 rounded-lg text-[9px] font-black text-slate-500 dark:text-slate-300 uppercase tracking-widest">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                {event.link && (
                  <button className="flex items-center gap-1.5 text-primary text-[10px] font-black uppercase tracking-widest hover:underline transition-all">
                    {t('viewFullReport')}
                    <span className="material-icons-round text-sm">arrow_forward</span>
                  </button>
                )}
                {event.location && (
                  <div className="flex items-center gap-1.5 text-slate-400 text-[10px] font-bold italic">
                    <span className="material-icons-round text-xs">place</span>
                    {event.location}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const renderMeds = () => (
    <section className="px-6 pb-20 animate-in fade-in slide-in-from-bottom-2 duration-300 space-y-8">
      <div>
        <div className="flex items-center gap-3 mb-6">
          <h3 className="text-xl font-black tracking-tight text-slate-800 dark:text-white">{t('activeMedications')}</h3>
          <span className="bg-blue-50 text-primary text-[10px] px-2.5 py-1 rounded-full font-black">{activeMeds.length}</span>
        </div>
        
        <div className="space-y-4">
          {activeMeds.map((med, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-800 rounded-3xl p-5 shadow-sm border border-slate-50 dark:border-slate-700 border-l-4 border-l-primary flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <h4 className="text-lg font-black text-slate-800 dark:text-white">{med.name}</h4>
                  <span className="bg-blue-50 text-primary text-[8px] font-black px-2 py-0.5 rounded-md uppercase tracking-widest">{t('ongoing')}</span>
                </div>
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">{med.dose} • {med.freq}</p>
                <div className="flex items-center gap-1.5 pt-3">
                  <span className="material-icons-round text-slate-300 text-sm">person</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{med.doctor}</span>
                </div>
              </div>
              <button className="text-primary p-2">
                <span className="material-icons-round">info</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-black tracking-tight text-slate-800 dark:text-white mb-6">{t('pastMedications')}</h3>
        <div className="space-y-4">
          {pastMeds.map((med, idx) => (
            <div key={idx} className="bg-slate-50/50 dark:bg-slate-800/50 rounded-3xl p-5 border border-slate-100 dark:border-slate-700 flex items-center justify-between opacity-80">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <h4 className="text-base font-black text-slate-600 dark:text-slate-300">{med.name}</h4>
                  <span className="bg-slate-200 text-slate-500 text-[8px] font-black px-2 py-0.5 rounded-md uppercase tracking-widest">{t('completed')}</span>
                </div>
                <p className="text-xs font-bold text-slate-400">{med.dose} • {med.freq}</p>
                <p className="text-[9px] font-bold text-slate-400 uppercase mt-2 italic tracking-wide">
                  {t('endedOn')} {med.endDate} • {t('prescribedBy')} {med.doctor}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button className="w-full bg-primary text-white py-5 rounded-3xl font-black text-sm shadow-xl shadow-primary/30 active:scale-[0.98] transition-all flex items-center justify-center gap-3 uppercase tracking-widest">
        <span className="material-icons-round">add_circle</span>
        {t('addNewPrescription')}
      </button>
    </section>
  );

  const renderReports = () => (
    <section className="px-6 pb-20 animate-in fade-in slide-in-from-bottom-2 duration-300 space-y-10">
      {Object.entries(reports).map(([category, items]) => (
        <div key={category}>
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">{t(category as any) || category}</h3>
            <span className="bg-slate-100 dark:bg-slate-800 text-[9px] font-black px-2.5 py-1 rounded-full text-slate-500 dark:text-slate-400 uppercase">
              {items.length} {t('reportsLabel')}
            </span>
          </div>
          <div className="space-y-3">
            {items.map((report, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-50 dark:border-slate-700 shadow-sm flex items-center justify-between group active:scale-[0.99] transition-all">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${report.color}`}>
                    <span className="material-icons-round text-2xl">{report.icon}</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-slate-800 dark:text-white leading-tight">{report.name}</h4>
                    <p className="text-[10px] font-bold text-slate-400 mt-0.5">{report.date} • {report.size}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button className="p-2 text-primary hover:bg-primary/5 rounded-xl transition-colors">
                    <span className="material-icons-round text-xl">visibility</span>
                  </button>
                  <button className="p-2 text-slate-300 hover:text-primary transition-colors">
                    <span className="material-icons-round text-xl">file_download</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* FAB inside the tab area but fixed relative to the screen */}
      <button className="fixed right-6 bottom-32 w-14 h-14 bg-primary text-white rounded-full shadow-2xl shadow-primary/40 flex items-center justify-center group active:scale-90 transition-all z-[60] animate-in zoom-in duration-300">
        <span className="material-icons-round text-3xl">upload_file</span>
      </button>
    </section>
  );

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-slate-900 h-full relative">
      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between border-b border-slate-50 dark:border-slate-800 sticky top-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-[55]">
        <button onClick={onBack} className="p-2 -ml-2 text-primary">
          <span className="material-icons-round">chevron_left</span>
        </button>
        <h1 className="text-sm font-black uppercase tracking-widest text-slate-400">{t('patientProfile')}</h1>
        <button className="p-2 -mr-2 text-primary">
          <span className="material-icons-round">more_horiz</span>
        </button>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar">
        {/* Profile Card */}
        <section className="flex flex-col items-center pt-8 pb-6">
          <div className="relative mb-4">
            <img 
              src={patient.imageUrl} 
              className="w-28 h-28 rounded-full border-4 border-white shadow-xl object-cover" 
              alt={patient.name} 
            />
            <div className="absolute bottom-1 right-1 w-10 h-10 bg-primary text-white text-[11px] font-black rounded-full border-4 border-white flex items-center justify-center shadow-lg">
              {patient.bloodType}
            </div>
          </div>
          <h2 className="text-2xl font-black text-slate-800 dark:text-white">{patient.name}</h2>
          <div className="flex items-center gap-3 mt-1.5">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">{patient.age} {t('years')}</span>
            <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">{patient.gender === 'Female' ? t('female') : t('male')}</span>
            <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">ID: {patient.pxId}</span>
          </div>
        </section>

        {/* Vital Cards Grid */}
        <section className="px-6 grid grid-cols-3 gap-3 mb-8">
          <div className="bg-blue-50/50 dark:bg-slate-800 p-4 rounded-3xl border border-blue-100/50 dark:border-slate-700 shadow-sm">
            <p className="text-[9px] font-black text-primary uppercase tracking-widest mb-1.5">{t('bmi')}</p>
            <p className="text-xl font-black text-slate-900 dark:text-white">{patient.bmi}</p>
            <p className="text-[9px] font-bold text-green-500 uppercase mt-1 tracking-tight">{t('normal')}</p>
          </div>
          <div className="bg-red-50/50 dark:bg-slate-800 p-4 rounded-3xl border border-red-100/50 dark:border-slate-700 shadow-sm">
            <p className="text-[9px] font-black text-red-400 uppercase tracking-widest mb-1.5">{t('bp')}</p>
            <p className="text-xl font-black text-red-500">{patient.bp}</p>
            <p className="text-[9px] font-bold text-red-500 uppercase mt-1 tracking-tight">{t('high')}</p>
          </div>
          <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1.5">{t('heartRate')}</p>
            <p className="text-xl font-black text-slate-900 dark:text-white">{patient.heartRate} <span className="text-[9px] font-bold text-slate-400 lowercase">bpm</span></p>
            <p className="text-[9px] font-bold text-green-500 uppercase mt-1 tracking-tight">{t('stable')}</p>
          </div>
        </section>

        {/* Tab Switcher */}
        <section className="px-6 mb-8">
          <div className="bg-slate-50 dark:bg-slate-800 p-1.5 rounded-2xl flex justify-between gap-1 shadow-sm border border-slate-100 dark:border-slate-700/50">
            {['Overview', 'History', 'Meds', 'Reports'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all ${
                  activeTab === tab 
                    ? 'bg-white dark:bg-slate-700 text-primary shadow-sm' 
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {t(tab.toLowerCase() as any) || tab}
              </button>
            ))}
          </div>
        </section>

        {activeTab === 'Overview' && renderOverview()}
        {activeTab === 'History' && renderHistory()}
        {activeTab === 'Meds' && renderMeds()}
        {activeTab === 'Reports' && renderReports()}
      </main>

      {/* Floating Action Button (FAB) - only in History tab (since Reports has its own specialized FAB in renderReports) */}
      {activeTab === 'History' && (
        <button className="fixed right-6 bottom-32 w-14 h-14 bg-primary text-white rounded-full shadow-2xl shadow-primary/40 flex items-center justify-center group active:scale-90 transition-all z-[60] animate-in zoom-in duration-300">
          <span className="material-icons-round text-3xl">add</span>
        </button>
      )}

      {/* Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl border-t border-slate-100 dark:border-slate-800 px-8 pt-4 pb-8 z-50">
        <div className="max-w-md mx-auto flex justify-between items-center">
          <button onClick={onBack} className="flex flex-col items-center gap-1.5 text-primary">
            <span className="material-icons-round text-2xl">person</span>
            <span className="text-[9px] font-black uppercase tracking-widest">Patient</span>
          </button>
          <button className="flex flex-col items-center gap-1.5 text-slate-400">
            <span className="material-icons-round text-2xl">calendar_month</span>
            <span className="text-[9px] font-black uppercase tracking-widest">Schedule</span>
          </button>
          <button className="flex flex-col items-center gap-1.5 text-slate-400">
            <span className="material-icons-round text-2xl">forum</span>
            <span className="text-[9px] font-black uppercase tracking-widest">Chat</span>
          </button>
          <button className="flex flex-col items-center gap-1.5 text-slate-400">
            <span className="material-icons-round text-2xl">settings</span>
            <span className="text-[9px] font-black uppercase tracking-widest">Tools</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default PatientProfile;
