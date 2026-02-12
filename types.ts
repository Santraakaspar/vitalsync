
export enum AppScreen {
  ROLE_SELECTION = 'ROLE_SELECTION',
  LOGIN = 'LOGIN',
  SIGN_UP = 'SIGN_UP',
  DOCTOR_DASHBOARD = 'DOCTOR_DASHBOARD',
  DOCTOR_SCHEDULE = 'DOCTOR_SCHEDULE',
  PATIENT_DASHBOARD = 'PATIENT_DASHBOARD',
  PATIENT_HISTORY = 'PATIENT_HISTORY',
  PATIENT_SCHEDULE = 'PATIENT_SCHEDULE',
  AI_CHAT = 'AI_CHAT',
  MEDICAL_REPORT = 'MEDICAL_REPORT',
  SETTINGS = 'SETTINGS',
  PATIENT_PROFILE = 'PATIENT_PROFILE'
}

export enum UserRole {
  DOCTOR = 'DOCTOR',
  PATIENT = 'PATIENT'
}

export interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  recipe?: Recipe;
}

export interface Recipe {
  name: string;
  calories: string;
  description: string;
  prepTime: string;
  gi: string;
  imageUrl: string;
}

export interface Patient {
  id: string;
  name: string;
  pxId: string;
  time?: string;
  status?: 'ALERT' | 'NORMAL';
  temp?: string;
  bp: string;
  diagnosis?: string;
  imageUrl: string;
  cholesterol?: string;
  hemoglobin?: string;
  age: number;
  gender: string;
  bmi: string;
  heartRate: string;
  bloodType: string;
}
