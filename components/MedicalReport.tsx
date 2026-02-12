
import React from 'react';

interface MedicalReportProps {
  onBack: () => void;
}

const MedicalReport: React.FC<MedicalReportProps> = ({ onBack }) => {
  const downloadReport = () => {
    const reportContent = `
HEALTHFLOW MEDICAL REPORT
Generated: ${new Date().toLocaleDateString()}
------------------------------------------
PATIENT: Johnathan R. Doe
ID: #PX-8821

VITAL SIGNS:
- Blood Pressure: 120/80 mmHg (Optimal)
- Heart Rate: 72 BPM (Normal)
- SpO2: 98% (Good)
- Total Cholesterol: 180 mg/dL (Normal)
- Hemoglobin: 14.5 g/dL (Normal)

DIETARY RECOMMENDATIONS:
RECOMMENDED (EAT):
- Leafy Greens
- Wild Salmon
- Whole Grains

RESTRICTIVE (AVOID):
- Sugary Soda
- Processed Meats
- Deep Fried

OBSERVATIONS:
The patient presented for a routine annual health evaluation. 
Vital signs are within normal clinical limits. 
Cardiovascular examination reveals regular rate and rhythm.
------------------------------------------
    `;
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Medical_Report_John_Doe.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex-1 flex flex-col bg-background-light dark:bg-background-dark font-serif">
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-primary/10 px-4 py-4 flex items-center justify-between font-sans">
        <button onClick={onBack} className="p-2 text-primary">
          <span className="material-icons-round">arrow_back_ios_new</span>
        </button>
        <div className="text-center">
          <h1 className="text-sm font-bold tracking-tight">Health Summary - Oct 2023</h1>
          <p className="text-[10px] uppercase tracking-widest text-primary font-black">Official Document</p>
        </div>
        <div className="flex gap-1">
          <button onClick={downloadReport} className="p-2 text-primary"><span className="material-icons-round">file_download</span></button>
          <button className="p-2 text-primary"><span className="material-icons-round">share</span></button>
        </div>
      </header>

      <main className="p-4 flex flex-col items-center flex-1 overflow-y-auto">
        <div className="w-full bg-white dark:bg-slate-800 rounded-xl shadow-2xl p-6 border border-slate-200 dark:border-slate-700 min-h-[700px] flex flex-col">
          <header className="flex justify-between items-start border-b-2 border-primary/20 pb-6 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-lg text-white">
                <span className="material-icons-round text-2xl">local_hospital</span>
              </div>
              <div>
                <h2 className="text-lg font-bold leading-tight">City General Hospital</h2>
                <p className="text-[10px] text-slate-400 italic font-sans">Internal Medicine • Metro City</p>
              </div>
            </div>
            <div className="text-right font-sans">
              <div className="text-[10px] font-black text-primary uppercase">E-Medical Record</div>
              <div className="text-[9px] text-slate-400 mt-1">#MED-99283-2023</div>
            </div>
          </header>

          <section className="mb-6 bg-primary/5 p-4 rounded-xl grid grid-cols-2 gap-4 font-sans">
            <div>
              <span className="text-[9px] uppercase font-black text-primary/60">Patient</span>
              <p className="text-xs font-bold italic">Johnathan R. Doe</p>
            </div>
            <div>
              <span className="text-[9px] uppercase font-black text-primary/60">DOB</span>
              <p className="text-xs font-bold">12/05/1985</p>
            </div>
          </section>

          <section className="mb-6 space-y-4">
            <h3 className="text-sm font-black border-l-4 border-primary pl-3 uppercase tracking-tight font-sans">Vital Signs</h3>
            <table className="w-full text-left text-xs font-sans">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="p-2">Metric</th>
                  <th className="p-2 text-center">Value</th>
                  <th className="p-2 text-center">Reference</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                <tr><td className="p-2 italic">Blood Pressure</td><td className="p-2 text-center font-bold">120/80</td><td className="p-2 text-center text-slate-400">90-120</td></tr>
                <tr className="bg-slate-50 dark:bg-slate-700/30"><td className="p-2 italic">Heart Rate</td><td className="p-2 text-center font-bold">72</td><td className="p-2 text-center text-slate-400">60-100</td></tr>
                <tr><td className="p-2 italic">SpO2</td><td className="p-2 text-center font-bold">98%</td><td className="p-2 text-center text-slate-400">95-100</td></tr>
                <tr className="bg-slate-50 dark:bg-slate-700/30"><td className="p-2 italic">Cholesterol</td><td className="p-2 text-center font-bold">180</td><td className="p-2 text-center text-slate-400">&lt; 200</td></tr>
                <tr><td className="p-2 italic">Hemoglobin</td><td className="p-2 text-center font-bold">14.5</td><td className="p-2 text-center text-slate-400">13.5-17.5</td></tr>
              </tbody>
            </table>
          </section>

          <section className="mb-6 space-y-4 font-sans">
            <h3 className="text-sm font-black border-l-4 border-green-500 pl-3 uppercase tracking-tight">Dietary Strategy</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                <p className="text-[9px] font-black text-green-600 uppercase mb-2">Recommended</p>
                <ul className="text-[10px] space-y-1 font-bold text-green-800 dark:text-green-400">
                  <li>• Leafy Greens</li>
                  <li>• Wild Salmon</li>
                  <li>• Whole Grains</li>
                </ul>
              </div>
              <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-lg">
                <p className="text-[9px] font-black text-red-600 uppercase mb-2">Restrictive</p>
                <ul className="text-[10px] space-y-1 font-bold text-red-800 dark:text-red-400">
                  <li>• Sugary Soda</li>
                  <li>• Processed Meats</li>
                  <li>• Deep Fried</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-10 font-sans">
            <h3 className="text-sm font-black border-l-4 border-primary pl-3 mb-3 uppercase tracking-tight">Observations</h3>
            <p className="text-[11px] leading-relaxed italic text-slate-600 dark:text-slate-300">
              The patient presented for a routine annual health evaluation. Vital signs are within normal clinical limits. Cardiovascular examination reveals regular rate and rhythm.
            </p>
          </section>

          <footer className="mt-auto pt-8 border-t border-slate-100 flex flex-col items-end font-sans">
            <div className="text-center italic text-xl font-serif text-slate-400 mb-1">Dr. Sarah Smith</div>
            <p className="text-[10px] font-black uppercase">Dr. Sarah Smith, MD</p>
            <p className="text-[8px] text-slate-400">NPI: 9283741029</p>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default MedicalReport;
