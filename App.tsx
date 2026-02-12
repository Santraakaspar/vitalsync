
import React, { useState } from 'react';
import { AppScreen, UserRole, Patient } from './types';
import RoleSelection from './components/RoleSelection';
import Login from './components/Login';
import SignUp from './components/SignUp';
import DoctorDashboard from './components/DoctorDashboard';
import DoctorSchedule from './components/DoctorSchedule';
import PatientDashboard from './components/PatientDashboard';
import PatientHistory from './components/PatientHistory';
import PatientSchedule from './components/PatientSchedule';
import ChatInterface from './components/ChatInterface';
import MedicalReport from './components/MedicalReport';
import Settings from './components/Settings';
import PatientProfile from './components/PatientProfile';
import { LanguageProvider } from './context/LanguageContext';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>(AppScreen.ROLE_SELECTION);
  const [role, setRole] = useState<UserRole | null>(null);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  // Simple state-based router
  const navigateTo = (screen: AppScreen, data?: any) => {
    if (screen === AppScreen.PATIENT_PROFILE && data) {
      setSelectedPatient(data);
    }
    setCurrentScreen(screen);
    window.scrollTo(0, 0);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case AppScreen.ROLE_SELECTION:
        return <RoleSelection onSelect={(selectedRole) => {
          setRole(selectedRole);
          navigateTo(AppScreen.LOGIN);
        }} />;
      case AppScreen.LOGIN:
        return <Login 
          role={role!} 
          onBack={() => navigateTo(AppScreen.ROLE_SELECTION)}
          onLogin={() => navigateTo(role === UserRole.DOCTOR ? AppScreen.DOCTOR_DASHBOARD : AppScreen.PATIENT_DASHBOARD)}
          onGoToSignUp={() => navigateTo(AppScreen.SIGN_UP)}
        />;
      case AppScreen.SIGN_UP:
        return <SignUp 
          role={role!} 
          onBack={() => navigateTo(AppScreen.LOGIN)}
          onComplete={() => navigateTo(role === UserRole.DOCTOR ? AppScreen.DOCTOR_DASHBOARD : AppScreen.PATIENT_DASHBOARD)} 
        />;
      case AppScreen.DOCTOR_DASHBOARD:
        return <DoctorDashboard onNavigate={navigateTo} />;
      case AppScreen.DOCTOR_SCHEDULE:
        return <DoctorSchedule onNavigate={navigateTo} />;
      case AppScreen.PATIENT_DASHBOARD:
        return <PatientDashboard onNavigate={navigateTo} />;
      case AppScreen.PATIENT_HISTORY:
        return <PatientHistory onNavigate={navigateTo} />;
      case AppScreen.PATIENT_SCHEDULE:
        return <PatientSchedule onNavigate={navigateTo} />;
      case AppScreen.AI_CHAT:
        return <ChatInterface onBack={() => navigateTo(role === UserRole.DOCTOR ? AppScreen.DOCTOR_DASHBOARD : AppScreen.PATIENT_DASHBOARD)} />;
      case AppScreen.MEDICAL_REPORT:
        return <MedicalReport onBack={() => navigateTo(AppScreen.PATIENT_DASHBOARD)} />;
      case AppScreen.SETTINGS:
        return <Settings onNavigate={navigateTo} currentRole={role} />;
      case AppScreen.PATIENT_PROFILE:
        return <PatientProfile patient={selectedPatient} onBack={() => navigateTo(AppScreen.DOCTOR_DASHBOARD)} />;
      default:
        return <RoleSelection onSelect={setRole} />;
    }
  };

  return (
    <LanguageProvider>
      <div className="max-w-md mx-auto bg-white dark:bg-slate-900 min-h-screen relative shadow-2xl overflow-x-hidden flex flex-col">
        {/* iOS Status Bar Placeholder */}
        <div className="h-10 w-full bg-white dark:bg-slate-900 sticky top-0 z-[60] flex justify-between items-center px-6">
          <span className="text-sm font-bold">9:41</span>
          <div className="flex gap-1.5 items-center">
            <span className="material-icons-round text-xs text-slate-400">signal_cellular_alt</span>
            <span className="material-icons-round text-xs text-slate-400">wifi</span>
            <span className="material-icons-round text-xs text-slate-400">battery_full</span>
          </div>
        </div>
        
        {renderScreen()}

        {/* iOS Indicator Bar */}
        <div className="h-6 w-full bg-white dark:bg-slate-900 flex items-end justify-center pb-2">
          <div className="w-32 h-1 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
        </div>
      </div>
    </LanguageProvider>
  );
};

export default App;
