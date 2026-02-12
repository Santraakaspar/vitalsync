
import React, { useState } from 'react';
import { AppScreen } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface PatientScheduleProps {
  onNavigate: (screen: AppScreen) => void;
}

const PatientSchedule: React.FC<PatientScheduleProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const [selectedDate, setSelectedDate] = useState('24');
  const [selectedDoctor, setSelectedDoctor] = useState('1');
  const [selectedTime, setSelectedTime] = useState('10:00 AM');

  const days = [
    { day: 'MON', date: '23' },
    { day: 'TUE', date: '24' },
    { day: 'WED', date: '25' },
    { day: 'THU', date: '26' },
    { day: 'FRI', date: '27' },
    { day: 'SAT', date: '28' },
  ];

  const doctors = [
    {
      id: '1',
      name: 'Dr. Sarah Johnson',
      specialty: 'Cardiologist',
      clinic: 'Heart Center',
      rating: '4.9',
      reviews: '124',
      image: 'https://i.pravatar.cc/150?u=sarahj'
    },
    {
      id: '2',
      name: 'Dr. Michael Chen',
      specialty: 'Cardiologist',
      clinic: 'City Clinic',
      rating: '4.7',
      reviews: '98',
      image: 'https://i.pravatar.cc/150?u=michaelc'
    }
  ];

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:30 AM',
    '02:00 PM', '03:30 PM', '05:00 PM'
  ];

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-slate-900 pb-24 overflow-y-auto no-scrollbar">
      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between sticky top-0 bg-white dark:bg-slate-900 z-50">
        <button onClick={() => onNavigate(AppScreen.PATIENT_DASHBOARD)} className="p-2 -ml-2 text-primary">
          <span className="material-icons-round">chevron_left</span>
        </button>
        <h1 className="text-lg font-extrabold text-slate-900 dark:text-white">{t('scheduleAppointment')}</h1>
        <button className="p-2 -mr-2 text-primary">
          <span className="material-icons-round">more_horiz</span>
        </button>
      </header>

      <main className="px-6 space-y-6 flex-1">
        {/* Search */}
        <section className="space-y-2">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('specialist')}</p>
          <div className="relative">
            <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
            <input 
              type="text" 
              placeholder={t('searchSpecialist')}
              className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl focus:ring-1 focus:ring-primary text-sm transition-all"
            />
          </div>
        </section>

        {/* Calendar Horizontal Scroll */}
        <section className="space-y-4">
          <div className="flex justify-between items-center px-1">
            <h2 className="font-extrabold text-slate-900 dark:text-white">{t('october')}</h2>
            <button className="text-primary text-[11px] font-bold">{t('viewCalendar')}</button>
          </div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
            {days.map((d) => (
              <button
                key={d.date}
                onClick={() => setSelectedDate(d.date)}
                className={`flex-shrink-0 w-14 py-4 rounded-2xl flex flex-col items-center justify-center transition-all ${
                  selectedDate === d.date 
                    ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-400'
                }`}
              >
                <span className="text-[10px] font-bold mb-1 uppercase tracking-tighter">{d.day}</span>
                <span className="text-lg font-black">{d.date}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Doctor List */}
        <section className="space-y-4">
          <h2 className="font-extrabold text-slate-900 dark:text-white px-1">{t('selectDoctor')}</h2>
          <div className="space-y-3">
            {doctors.map((doc) => (
              <div
                key={doc.id}
                onClick={() => setSelectedDoctor(doc.id)}
                className={`p-4 rounded-3xl border-2 transition-all cursor-pointer flex items-center gap-4 ${
                  selectedDoctor === doc.id 
                    ? 'border-primary bg-primary/5' 
                    : 'border-slate-50 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50'
                }`}
              >
                <img src={doc.image} className="w-14 h-14 rounded-2xl object-cover grayscale" alt={doc.name} />
                <div className="flex-1">
                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">{doc.name}</h3>
                  <p className="text-[10px] font-bold text-slate-400 mt-0.5">{doc.specialty} • {doc.clinic}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="material-icons-round text-orange-400 text-xs">star</span>
                    <span className="text-[10px] font-black text-slate-900 dark:text-white">{doc.rating}</span>
                    <span className="text-[10px] font-bold text-slate-400">(124 reviews)</span>
                  </div>
                </div>
                {selectedDoctor === doc.id && (
                  <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center text-white">
                    <span className="material-icons-round text-sm">check</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Time Slots */}
        <section className="space-y-4">
          <h2 className="font-extrabold text-slate-900 dark:text-white px-1">{t('availableSlots')}</h2>
          <div className="grid grid-cols-3 gap-3">
            {timeSlots.map((time) => (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                className={`py-3.5 rounded-2xl text-[11px] font-black transition-all border-2 ${
                  selectedTime === time 
                    ? 'border-primary text-primary bg-primary/5' 
                    : 'border-slate-50 dark:border-slate-800 text-slate-400 dark:text-slate-500'
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </section>

        {/* Fee Card */}
        <section className="bg-primary/5 dark:bg-primary/10 rounded-3xl p-6 flex justify-between items-center border border-primary/10">
          <div>
            <p className="text-[10px] font-black text-primary uppercase tracking-[0.15em] mb-1">{t('consultationFee')}</p>
            <p className="text-2xl font-black text-slate-900 dark:text-white">$120.00</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] mb-1">{t('duration')}</p>
            <p className="text-sm font-black text-slate-600 dark:text-slate-300">45 Minutes</p>
          </div>
        </section>

        {/* Action Button */}
        <section className="pt-4 pb-12">
          <button 
            className="w-full bg-primary text-white py-5 rounded-3xl font-black text-sm shadow-xl shadow-primary/30 active:scale-[0.98] transition-all uppercase tracking-widest"
            onClick={() => alert('Appointment Confirmed!')}
          >
            {t('confirmAppointment')}
          </button>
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
            <span className="material-icons-round text-2xl">calendar_month</span>
            <span className="text-[9px] font-black uppercase tracking-widest">{t('schedule')}</span>
          </button>
          <button onClick={() => onNavigate(AppScreen.PATIENT_HISTORY)} className="flex flex-col items-center gap-1.5 text-slate-400">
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

export default PatientSchedule;
