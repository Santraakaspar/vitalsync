
import React, { useMemo } from 'react';
import { AppScreen } from '../types';
import { jsPDF } from 'jspdf';
import { useLanguage } from '../context/LanguageContext';

interface PatientDashboardProps {
  onNavigate: (screen: AppScreen) => void;
}

const PatientDashboard: React.FC<PatientDashboardProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  // Current patient profile and vitals
  const patientProfile = {
    age: 38,
    weight: "78kg",
    height: "182cm"
  };

  const vitals = {
    sugar: 110, // mg/dL - Elevated
    bp: "120/80", // mmHg - Optimal
    hr: 88, // BPM - Elevated
    spo2: 98, // % - Good
    chol: 180, // mg/dL - Elevated for this profile
    hemo: 14.5 // g/dL - Normal
  };

  // Deep Rule-based AI Logic for Dietary Ingredient Targeting & Physiological Impact
  const dietaryLogic = useMemo(() => {
    const recommended = [];
    const avoid = [];

    // --- BLOOD SUGAR LOGIC (Targeting Glucose 110 mg/dL) ---
    if (vitals.sugar > 100) {
      recommended.push({ 
        name: 'Insulin Mimetic Agents', 
        reason: 'Enhance cellular glucose uptake', 
        outcome: 'Lowering your fasting glucose by increasing insulin receptor sensitivity and slowing gastric emptying.',
        ingredients: ['Ceylon Cinnamon', 'Chromium Picolinate', 'Fenugreek Seed Extract', 'Berberine HCl', 'Alpha-Lipoic Acid'],
        img: 'https://images.unsplash.com/photo-1581600140682-d4e68c8cde32?auto=format&fit=crop&q=80&w=200' 
      });
      avoid.push({ 
        name: 'Rapid Glycemic Polymers', 
        reason: 'Prevents acute insulin resistance', 
        consequence: 'Triggers a massive insulin surge which leads to rapid fat storage and systemic vascular inflammation.',
        ingredients: ['Maltodextrin', 'Dextrose', 'Modified Tapioca Starch', 'High Fructose Corn Syrup', 'Invert Sugar'],
        img: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=200' 
      });
    }

    // --- HEART RATE LOGIC (Targeting HR 88 BPM) ---
    if (vitals.hr > 80) {
      recommended.push({ 
        name: 'Electrolyte Stabilizers', 
        reason: 'Regulation of cardiac rhythm', 
        outcome: 'Stabilizes the sinoatrial node and relaxes smooth muscle tissue to reduce resting heart rate.',
        ingredients: ['Magnesium Bisglycinate', 'Potassium Citrate', 'L-Theanine', 'Taurine (Pharmaceutical Grade)', 'CoQ10'],
        img: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&q=80&w=200' 
      });
      avoid.push({
        name: 'Neuro-Cardio Stimulants',
        reason: 'Triggers Sympathetic Dominance',
        consequence: 'Artificially elevates heart rate and cortisol levels, causing arterial constriction and heart fatigue.',
        ingredients: ['Synthetic Caffeine Anhydrous', 'Guarana Seed', 'Bitter Orange (Synephrine)', 'Yohimbe Bark', 'Aspartame'],
        img: 'https://images.unsplash.com/photo-1622543925917-763c34d1538c?auto=format&fit=crop&q=80&w=200'
      });
    }

    // --- CHOLESTEROL LOGIC (Targeting Chol 180 mg/dL) ---
    if (vitals.chol > 150) {
      recommended.push({ 
        name: 'Lipid Scavengers', 
        reason: 'Reduces biliary reabsorption', 
        outcome: 'Binds to dietary cholesterol in the gut, preventing its entry into the bloodstream and lowering LDL levels.',
        ingredients: ['Plant Sterols', 'Oat Beta-Glucans', 'Allicin (Bio-available)', 'Lycopene', 'Glucomannan', 'Solsoluble Fiber'],
        img: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&q=80&w=200' 
      });
      avoid.push({ 
        name: 'Atherogenic Lipids', 
        reason: 'Prevents arterial plaque formation', 
        consequence: 'Promotes the oxidation of LDL particles, which directly leads to plaque buildup in the coronary arteries.',
        ingredients: ['Partially Hydrogenated Soybean Oil', 'Palm Kernel Stearin', 'Interesterified Fats', 'Lard', 'Chicken Fat (Rendered)'],
        img: 'https://images.unsplash.com/photo-1524388676161-41d683796d11?auto=format&fit=crop&q=80&w=200' 
      });
    }

    // --- GENERAL SYSTEMIC HEALTH ---
    avoid.push({ 
      name: 'Gut-Barrier Disruptors', 
      reason: 'Prevents systemic inflammation', 
      consequence: 'Degrades the intestinal lining, allowing toxins to enter the blood and causing widespread autoimmune stress.',
      ingredients: ['Carrageenan (Stabilizer)', 'Polysorbate 80', 'Carboxymethylcellulose', 'Sodium Nitrite', 'Titanium Dioxide'],
      img: 'https://images.unsplash.com/photo-1567620905732-2d1ec7bb7445?auto=format&fit=crop&q=80&w=200' 
    });

    return { recommended, avoid };
  }, [vitals]);

  const downloadReport = () => {
    const doc = new jsPDF();
    const margin = 20;
    let y = 20;

    // Header
    doc.setFontSize(22);
    doc.setTextColor(28, 116, 233); // Primary color
    doc.text("HEALTHFLOW CLINICAL REPORT", margin, y);
    y += 10;
    
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Generated: ${new Date().toLocaleString()}`, margin, y);
    y += 5;
    doc.text(`Patient: Johnathan R. Doe | Age: ${patientProfile.age} | Weight: ${patientProfile.weight} | Height: ${patientProfile.height}`, margin, y);
    y += 15;

    // Vitals Section
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text("BIOMETRIC STATUS", margin, y);
    y += 7;
    doc.setFontSize(10);
    doc.text(`• Sugar: ${vitals.sugar} mg/dL (ELEVATED)`, margin + 5, y); y += 5;
    doc.text(`• Blood Pressure: ${vitals.bp} mmHg (OPTIMAL)`, margin + 5, y); y += 5;
    doc.text(`• Heart Rate: ${vitals.hr} BPM (WARNING)`, margin + 5, y); y += 5;
    doc.text(`• Cholesterol: ${vitals.chol} mg/dL (BORDERLINE)`, margin + 5, y); y += 5;
    doc.text(`• Hemoglobin: ${vitals.hemo} g/dL (NORMAL)`, margin + 5, y); y += 15;

    // Recommendations Section
    doc.setFontSize(14);
    doc.setTextColor(34, 197, 94); // Green
    doc.text("[+] TARGETED INGREDIENTS TO INTAKE", margin, y);
    y += 10;

    dietaryLogic.recommended.forEach(item => {
      doc.setFontSize(11);
      doc.setTextColor(0);
      doc.text(item.name.toUpperCase(), margin, y);
      y += 5;
      doc.setFontSize(9);
      doc.setTextColor(80);
      const outcomeLines = doc.splitTextToSize(`Bio-Outcome: ${item.outcome}`, 170);
      doc.text(outcomeLines, margin, y);
      y += (outcomeLines.length * 4) + 2;
      doc.setTextColor(0);
      doc.text(`Required Ingredients: ${item.ingredients.join(", ")}`, margin, y);
      y += 10;

      if (y > 270) { doc.addPage(); y = 20; }
    });

    y += 5;
    // Restrictions Section
    doc.setFontSize(14);
    doc.setTextColor(239, 68, 68); // Red
    doc.text("[-] CRITICAL INGREDIENTS TO AVOID", margin, y);
    y += 10;

    dietaryLogic.avoid.forEach(item => {
      doc.setFontSize(11);
      doc.setTextColor(0);
      doc.text(item.name.toUpperCase(), margin, y);
      y += 5;
      doc.setFontSize(9);
      doc.setTextColor(80);
      const consequenceLines = doc.splitTextToSize(`Clinical Consequence: ${item.consequence}`, 170);
      doc.text(consequenceLines, margin, y);
      y += (consequenceLines.length * 4) + 2;
      doc.setTextColor(200, 0, 0);
      doc.text(`FORBIDDEN: ${item.ingredients.join(", ")}`, margin, y);
      y += 10;

      if (y > 270) { doc.addPage(); y = 20; }
    });

    // Footer
    y = 280;
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text("This protocol is dynamically generated based on metabolic markers. Consult a physician before implementation.", 105, y, { align: "center" });

    doc.save(`Clinical_Health_Report_Doe.pdf`);
  };

  return (
    <div className="flex-1 flex flex-col bg-background-light dark:bg-background-dark pb-24 h-full">
      <header className="px-6 py-6 flex justify-between items-center">
        <div>
          <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">{t('biometricHub')}</p>
          <h1 className="text-3xl font-extrabold tracking-tight">John Doe</h1>
          <div className="flex items-center gap-3 mt-1 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
            <span>Age: {patientProfile.age}</span>
            <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
            <span>Weight: {patientProfile.weight}</span>
            <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
            <span>Height: {patientProfile.height}</span>
          </div>
        </div>
        <div className="relative cursor-pointer" onClick={() => onNavigate(AppScreen.SETTINGS)}>
          <img src="https://picsum.photos/seed/patient/100/100" className="w-12 h-12 rounded-full border-2 border-white shadow-sm" alt="Me" />
          <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 border-2 border-white rounded-full"></span>
        </div>
      </header>

      <main className="px-6 space-y-10 overflow-y-auto no-scrollbar pb-10">
        <section>
          <div className="flex justify-between items-end mb-4">
            <h2 className="text-xl font-extrabold tracking-tight">{t('clinicalVitals')}</h2>
            <span className="text-[10px] font-bold text-primary border-b-2 border-primary pb-0.5 uppercase tracking-widest">{t('aiActive')}</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {/* Sugar (formerly Glucose) */}
            <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700">
              <div className="flex justify-between items-start mb-3">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  <span className="material-icons-round">water_drop</span>
                </div>
                <span className="bg-orange-50 text-orange-600 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter">{t('highRisk')}</span>
              </div>
              <p className="text-xs font-bold text-slate-400">{t('sugar')}</p>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-2xl font-black">{vitals.sugar}</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase">mg/dL</span>
              </div>
            </div>
            
            {/* Heart Rate */}
            <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700">
              <div className="flex justify-between items-start mb-3">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  <span className="material-icons-round">favorite</span>
                </div>
                <span className="bg-red-50 text-red-500 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter">{t('tachycardia')}</span>
              </div>
              <p className="text-xs font-bold text-slate-400">{t('heartRate')}</p>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-2xl font-black">{vitals.hr}</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase">BPM</span>
              </div>
            </div>

            {/* Blood Pressure */}
            <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700">
              <div className="flex justify-between items-start mb-3">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  <span className="material-icons-round">monitor_heart</span>
                </div>
                <span className="bg-green-50 text-green-600 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter">{t('optimal')}</span>
              </div>
              <p className="text-xs font-bold text-slate-400">{t('bloodPressure')}</p>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-2xl font-black">{vitals.bp}</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase">mmHg</span>
              </div>
            </div>

            {/* Cholesterol */}
            <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700">
              <div className="flex justify-between items-start mb-3">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  <span className="material-icons-round">science</span>
                </div>
                <span className="bg-yellow-50 text-yellow-600 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter">{t('borderline')}</span>
              </div>
              <p className="text-xs font-bold text-slate-400">{t('cholesterol')}</p>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-2xl font-black">{vitals.chol}</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase">mg/dL</span>
              </div>
            </div>

            {/* Hemoglobin */}
            <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 col-span-2">
              <div className="flex justify-between items-start mb-3">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  <span className="material-icons-round">bloodtype</span>
                </div>
                <span className="bg-green-50 text-green-500 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter">{t('normalRange')}</span>
              </div>
              <p className="text-xs font-bold text-slate-400">{t('hemoglobin')}</p>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-2xl font-black">{vitals.hemo}</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase">g/dL</span>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="flex flex-col mb-8">
            <h2 className="text-2xl font-black uppercase tracking-tight text-slate-800 dark:text-white">{t('ingredientProtocol')}</h2>
            <p className="text-[11px] text-primary font-bold uppercase tracking-widest mt-1">{t('precisionNutrition')}</p>
          </div>
          
          <div className="space-y-12">
            {/* Recommended Section */}
            <div>
              <div className="flex items-center gap-2 mb-6 border-l-4 border-green-500 pl-4">
                <span className="text-xs font-black text-green-600 uppercase tracking-[0.2em]">{t('targetedIntake')}</span>
              </div>
              <div className="flex gap-6 overflow-x-auto no-scrollbar pb-4 scroll-smooth">
                {dietaryLogic.recommended.map((item, idx) => (
                  <div key={idx} className="flex-shrink-0 w-64 bg-white dark:bg-slate-800 rounded-[2.5rem] overflow-hidden shadow-xl border border-slate-100 dark:border-slate-700 flex flex-col">
                    <img src={item.img} className="h-40 w-full object-cover" alt={item.name} />
                    <div className="p-6 flex flex-col flex-1">
                      <p className="text-sm font-black uppercase text-slate-900 dark:text-white mb-2">{item.name}</p>
                      
                      <div className="bg-green-50/50 dark:bg-green-900/10 p-3 rounded-2xl mb-4 border border-green-100/50">
                        <p className="text-[8px] font-black text-green-600 uppercase mb-1 flex items-center gap-1">
                          <span className="material-icons-round text-[10px]">auto_awesome</span>
                          {t('bioOutcome')}
                        </p>
                        <p className="text-[10px] text-slate-600 dark:text-slate-300 font-bold leading-normal italic">{item.outcome}</p>
                      </div>

                      <div className="mt-auto">
                        <p className="text-[8px] font-black text-slate-400 uppercase mb-2 tracking-widest">Ingredients:</p>
                        <div className="flex flex-wrap gap-1.5">
                          {item.ingredients.map((ing, i) => (
                            <span key={i} className="text-[7px] bg-slate-900 text-white px-2 py-1 rounded-full font-black uppercase tracking-tighter">{ing}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Restrictive Section */}
            <div>
              <div className="flex items-center gap-2 mb-6 border-l-4 border-red-500 pl-4">
                <span className="text-xs font-black text-red-600 uppercase tracking-[0.2em]">{t('criticalRestrictions')}</span>
              </div>
              <div className="flex gap-6 overflow-x-auto no-scrollbar pb-4">
                {dietaryLogic.avoid.map((item, idx) => (
                  <div key={idx} className="flex-shrink-0 w-64 bg-white dark:bg-slate-800 rounded-[2.5rem] overflow-hidden shadow-xl border border-slate-100 dark:border-slate-700 flex flex-col">
                    <div className="relative h-40">
                      <img src={item.img} className="h-full w-full object-cover opacity-40 grayscale" alt={item.name} />
                      <div className="absolute inset-0 flex items-center justify-center bg-red-900/10 backdrop-blur-[1px]">
                        <span className="material-icons-round text-red-600 text-7xl opacity-40">do_not_disturb</span>
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <p className="text-sm font-black uppercase text-slate-400 mb-2">{item.name}</p>
                      
                      <div className="bg-red-50/50 dark:bg-red-900/10 p-3 rounded-2xl mb-4 border border-green-100/50">
                        <p className="text-[8px] font-black text-red-600 uppercase mb-1 flex items-center gap-1">
                          <span className="material-icons-round text-[10px]">warning</span>
                          {t('consequence')}
                        </p>
                        <p className="text-[10px] text-red-900 dark:text-red-300 font-bold leading-normal italic">{item.consequence}</p>
                      </div>

                      <div className="mt-auto">
                        <p className="text-[8px] font-black text-red-400 uppercase mb-2 tracking-widest">Forbidden Ingredients:</p>
                        <div className="flex flex-wrap gap-1.5">
                          {item.ingredients.map((ing, i) => (
                            <span key={i} className="text-[7px] bg-red-500 text-white px-2 py-1 rounded-full font-black uppercase tracking-tighter">{ing}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="pt-6 pb-12">
          <button 
            onClick={downloadReport}
            className="w-full bg-slate-900 dark:bg-primary text-white py-6 rounded-3xl font-black text-sm flex items-center justify-center gap-4 shadow-2xl transition-all active:scale-95 border-2 border-white/20 uppercase tracking-[0.1em]"
          >
            <span className="material-icons-round text-2xl text-primary dark:text-white">file_download</span>
            {t('downloadReport')}
          </button>
          <div className="text-center mt-8 space-y-2">
            <p className="text-[10px] text-slate-500 leading-relaxed font-black uppercase tracking-[0.15em] px-8">
              This protocol is dynamically adjusted to your metabolic markers.
            </p>
            <p className="text-[9px] text-slate-400 font-bold italic tracking-wide">
              {t('vitalsSource')} (Oct 24, 2023)
            </p>
          </div>
        </section>
      </main>

      {/* Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl border-t border-slate-100 dark:border-slate-800 px-8 pt-4 pb-8 z-50">
        <div className="max-w-md mx-auto flex justify-between items-center">
          <button className="flex flex-col items-center gap-1.5 text-primary">
            <span className="material-icons-round text-2xl">insights</span>
            <span className="text-[9px] font-black uppercase tracking-widest">{t('protocol')}</span>
          </button>
          <button onClick={() => onNavigate(AppScreen.PATIENT_SCHEDULE)} className="flex flex-col items-center gap-1.5 text-slate-400">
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

export default PatientDashboard;
