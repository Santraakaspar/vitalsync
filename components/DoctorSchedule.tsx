
import React, { useState, useEffect, useMemo } from 'react';
import { AppScreen } from '../types';

interface DoctorScheduleProps {
  onNavigate: (screen: AppScreen) => void;
}

const DoctorSchedule: React.FC<DoctorScheduleProps> = ({ onNavigate }) => {
  const [selectedDay, setSelectedDay] = useState(14);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update time every minute for the real-time indicator
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const days = [
    { label: 'MON', date: 12 },
    { label: 'TUE', date: 13 },
    { label: 'WED', date: 14 },
    { label: 'THU', date: 15 },
    { label: 'FRI', date: 16 },
    { label: 'SAT', date: 17 },
  ];

  const appointments = [
    {
      id: 1,
      name: 'Sarah Jenkins',
      startTime: '09:00',
      endTime: '09:30',
      type: 'Post-Op Check-up',
      icon: 'medical_services',
      imageUrl: 'https://i.pravatar.cc/150?u=sarahj',
      avatarColor: 'bg-teal-400'
    },
    {
      id: 2,
      name: 'Robert Wilson',
      startTime: '10:15',
      endTime: '11:00',
      type: 'General Consultation',
      icon: 'stethoscope',
      imageUrl: 'https://i.pravatar.cc/150?u=robertw',
      avatarColor: 'bg-emerald-500'
    },
    {
      id: 3,
      name: 'Maria Garcia',
      startTime: '11:00',
      endTime: '11:30',
      type: 'Follow-up Visit',
      icon: 'history',
      imageUrl: 'https://i.pravatar.cc/150?u=mariag',
      avatarColor: 'bg-slate-800'
    },
    {
      id: 4,
      name: 'Kevin Wu',
      startTime: '13:30',
      endTime: '14:00',
      type: 'Cardiology Review',
      icon: 'favorite',
      imageUrl: 'https://i.pravatar.cc/150?u=kevinw',
      avatarColor: 'bg-teal-700'
    }
  ];

  // Logic to calculate position based on time
  // Timeline starts at 08:00 (480 mins) and each hour is roughly 100px
  const getVerticalPosition = (timeStr: string) => {
    const [hours, minutes] = timeStr.split(':').map(Number);
    const totalMinutes = hours * 60 + minutes;
    const startMinutes = 8 * 60; // Timeline starts at 8 AM
    return (totalMinutes - startMinutes) * (100 / 60); // 100px per hour
  };

  const timeIndicatorPos = useMemo(() => {
    const h = currentTime.getHours();
    const m = currentTime.getMinutes();
    const timeStr = `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
    return getVerticalPosition(timeStr);
  }, [currentTime]);

  const formattedCurrentTime = currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-slate-900 pb-24 overflow-hidden">
      {/* Header */}
      <header className="px-6 pt-6 pb-4">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white">Schedule</h1>
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-500 shadow-sm border border-slate-100 dark:border-slate-700">
              <span className="material-icons-round">search</span>
            </button>
            <button className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-500 shadow-sm border border-slate-100 dark:border-slate-700">
              <span className="material-icons-round">calendar_today</span>
            </button>
          </div>
        </div>

        {/* Date Selector */}
        <div className="bg-slate-50/50 dark:bg-slate-800/50 rounded-3xl p-4 flex justify-between items-center">
          {days.map((day) => (
            <button 
              key={day.date}
              onClick={() => setSelectedDay(day.date)}
              className="flex flex-col items-center gap-2 px-2"
            >
              <span className={`text-[10px] font-bold ${selectedDay === day.date ? 'text-primary' : 'text-slate-400'}`}>
                {day.label}
              </span>
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all ${
                selectedDay === day.date 
                ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                : 'text-slate-900 dark:text-slate-200'
              }`}>
                <span className="text-sm font-black">{day.date}</span>
              </div>
            </button>
          ))}
        </div>
      </header>

      {/* Timeline Scroll Area */}
      <main className="flex-1 overflow-y-auto no-scrollbar relative px-6">
        <div className="relative pt-4 pb-20" style={{ height: '1100px' }}>
          
          {/* Vertical Time Line Background */}
          <div className="absolute left-[65px] top-0 bottom-0 w-px bg-slate-100 dark:bg-slate-800"></div>

          {/* Time Labels */}
          {[8, 9, 10, 11, 12, 1, 2, 3, 4, 5].map((hour, idx) => {
            const displayHour = hour < 10 && hour > 5 ? `0${hour}` : hour.toString().padStart(2, '0');
            const pos = idx * 100;
            return (
              <div key={idx} className="absolute left-0 flex items-center gap-4 text-slate-400 text-[10px] font-bold" style={{ top: `${pos}px` }}>
                <span className="w-10 text-right">{displayHour}:00</span>
              </div>
            );
          })}

          {/* Real-time Indicator Line */}
          <div 
            className="absolute left-0 right-0 z-10 flex items-center transition-all duration-1000"
            style={{ top: `${timeIndicatorPos}px` }}
          >
            <span className="w-10 text-right text-red-500 text-[10px] font-black mr-4">{formattedCurrentTime}</span>
            <div className="w-3 h-3 rounded-full bg-red-500 border-2 border-white dark:border-slate-900 shadow-sm relative -ml-1.5"></div>
            <div className="flex-1 h-px bg-red-400"></div>
          </div>

          {/* Appointments Grid */}
          {appointments.map((appt) => {
            const top = getVerticalPosition(appt.startTime);
            return (
              <div 
                key={appt.id}
                className="absolute left-[85px] right-0 bg-white dark:bg-slate-800 rounded-3xl p-5 shadow-sm border border-slate-50 dark:border-slate-700 flex justify-between items-center group active:scale-[0.98] transition-all cursor-pointer"
                style={{ top: `${top}px`, width: 'calc(100% - 85px)' }}
              >
                <div>
                  <p className="text-primary text-[10px] font-black uppercase tracking-widest mb-1">
                    {appt.startTime} AM - {appt.endTime} AM
                  </p>
                  <h3 className="text-base font-extrabold text-slate-800 dark:text-white mb-1">{appt.name}</h3>
                  <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-bold">
                    <span className="material-icons-round text-xs">{appt.icon}</span>
                    {appt.type}
                  </div>
                </div>
                <div className={`w-12 h-12 rounded-2xl ${appt.avatarColor} flex items-center justify-center p-0.5 overflow-hidden shadow-sm`}>
                  <img src={appt.imageUrl} className="w-full h-full object-cover rounded-xl" alt={appt.name} />
                </div>
              </div>
            );
          })}

          {/* Lunch Break Marker */}
          <div 
            className="absolute left-[85px] right-0 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-3xl h-16 flex items-center justify-center"
            style={{ top: `${getVerticalPosition('12:00')}px` }}
          >
            <span className="text-[10px] font-black text-slate-300 dark:text-slate-600 uppercase tracking-[0.3em]">Lunch Break</span>
          </div>

        </div>
      </main>

      {/* Floating Action Button */}
      <button className="fixed right-6 bottom-32 w-14 h-14 bg-primary text-white rounded-full shadow-2xl shadow-primary/40 flex items-center justify-center group active:scale-90 transition-all z-50">
        <span className="material-icons-round text-3xl">add</span>
      </button>

      {/* Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl border-t border-slate-100 dark:border-slate-800 px-8 pt-4 pb-8 z-50">
        <div className="max-w-md mx-auto flex justify-between items-center">
          <button onClick={() => onNavigate(AppScreen.DOCTOR_DASHBOARD)} className="flex flex-col items-center gap-1.5 text-slate-400">
            <span className="material-icons-round text-2xl text-slate-300">grid_view</span>
            <span className="text-[9px] font-black uppercase tracking-widest">Dash</span>
          </button>
          <button className="flex flex-col items-center gap-1.5 text-primary">
            <span className="material-icons-round text-2xl">calendar_month</span>
            <span className="text-[9px] font-black uppercase tracking-widest">Schedule</span>
          </button>
          <button className="flex flex-col items-center gap-1.5 text-slate-400">
            <span className="material-icons-round text-2xl text-slate-300">folder_open</span>
            <span className="text-[9px] font-black uppercase tracking-widest">Records</span>
          </button>
          <button onClick={() => onNavigate(AppScreen.AI_CHAT)} className="flex flex-col items-center gap-1.5 text-slate-400">
            <span className="material-icons-round text-2xl text-slate-300">chat_bubble_outline</span>
            <span className="text-[9px] font-black uppercase tracking-widest">Chats</span>
          </button>
          <button onClick={() => onNavigate(AppScreen.SETTINGS)} className="flex flex-col items-center gap-1.5 text-slate-400">
            <span className="material-icons-round text-2xl text-slate-300">settings</span>
            <span className="text-[9px] font-black uppercase tracking-widest">Settings</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default DoctorSchedule;
