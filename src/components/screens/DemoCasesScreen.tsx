/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Beaker, 
  ArrowRight, 
  Activity, 
  Heart, 
  Brain, 
  CheckCircle, 
  ChevronRight,
  Sparkles,
  ClipboardList
} from 'lucide-react';
import { ClinicalTrial, PatientRecord, MatchResult } from '../../types';

interface DemoCasesScreenProps {
  trials: ClinicalTrial[];
  patients: PatientRecord[];
  matches: MatchResult[];
  setActiveTab: (tab: string) => void;
  setSelectedMatchId: (id: string) => void;
}

export default function DemoCasesScreen({
  trials,
  patients,
  matches,
  setActiveTab,
  setSelectedMatchId
}: DemoCasesScreenProps) {
  
  const scenarios = [
    {
      id: 'case-oncology',
      title: 'Path 1: Oncology Immunotherapy Match',
      discipline: 'Oncology',
      icon: Brain,
      trialId: 'trial-001',
      patientId: 'patient-101',
      matchId: 'match-001',
      description: 'Test patient Sarah Jenkins with Stage IV untreated adenocarcinoma against a Nivolumab + Ipilimumab combination study. Demonstrates perfect eligibility with strong PD-L1 expression.',
      biomarkers: 'PD-L1 Expression (45%), EGFR Wild-type, ALK negative',
      outcome: '98% Match (Eligible)'
    },
    {
      id: 'case-cardiology',
      title: 'Path 2: Heart Failure Preserved Ejection Fraction (HFpEF)',
      discipline: 'Cardiology',
      icon: Heart,
      trialId: 'trial-002',
      patientId: 'patient-102',
      matchId: 'match-003',
      description: 'Evaluate patient Arthur Pendelton on SGLT2 Inhibitor Empagliflozin protocol. Satisfies critical NYHA classification, elevated NT-proBNP biomarker, and ventricular hypertrophy criteria.',
      biomarkers: 'LVEF (48%), NT-proBNP (850 pg/mL), Septal Wall (1.3cm)',
      outcome: '96% Match (Eligible)'
    },
    {
      id: 'case-diabetes',
      title: 'Path 3: Endocrine CKD Renal Exclusion Failure',
      discipline: 'Endocrinology',
      icon: Activity,
      trialId: 'trial-003',
      patientId: 'patient-103',
      matchId: 'match-004',
      description: 'Evaluate patient Eleanor Vance on Semaglutide Type 2 Diabetes & Chronic Kidney Disease protocol. Patient HbA1c matches, but severe kidney function decline (eGFR 18) violates protocol minimum.',
      biomarkers: 'HbA1c (8.2%), eGFR (18 mL/min/1.73m2), BMI (28.5)',
      outcome: '40% Match (Ineligible)'
    }
  ];

  const handleActivateCase = (matchId: string) => {
    setSelectedMatchId(matchId);
    setActiveTab('explainable');
  };

  return (
    <div className="space-y-6 pb-12" id="demo-cases-root">
      
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-slate-800">Pre-Configured Demo Cases</h1>
        <p className="text-xs text-slate-500 font-semibold mt-1">
          Select from realistic medical screening tracks to explore the AI matcher’s decision matrices instantly
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {scenarios.map((scen) => {
          const IconComponent = scen.icon;
          const matchedItem = matches.find(m => m.id === scen.matchId);
          
          return (
            <div
              key={scen.id}
              className="rounded-xl bg-white border border-slate-100 shadow-sm p-6 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold ${
                    scen.discipline === 'Oncology'
                      ? 'bg-purple-50 text-purple-700 border border-purple-100'
                      : scen.discipline === 'Cardiology'
                        ? 'bg-rose-50 text-rose-700 border border-rose-100'
                        : 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                  }`}>
                    {scen.discipline}
                  </span>
                  
                  <div className="h-8 w-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-600">
                    <IconComponent className="h-4.5 w-4.5" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-xs font-bold text-slate-800 leading-snug">{scen.title}</h3>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">{scen.description}</p>
                </div>

                {/* Key Bio Markers */}
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200/50 space-y-1">
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Key Case Biomarkers</span>
                  <p className="text-[10px] text-slate-600 font-semibold">{scen.biomarkers}</p>
                </div>

                {/* Simulated Outcome Badge */}
                <div className="flex justify-between items-center py-2 border-y border-slate-100 text-[11px] font-bold text-slate-500">
                  <span>Match Verdict Outcome</span>
                  <span className={
                    scen.outcome.includes('Eligible') && !scen.outcome.includes('Ineligible')
                      ? 'text-emerald-600'
                      : 'text-rose-600'
                  }>
                    {scen.outcome}
                  </span>
                </div>
              </div>

              {/* Action Trigger */}
              <div className="mt-6">
                <button
                  onClick={() => handleActivateCase(scen.matchId)}
                  className="w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold tracking-wide transition flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <span>Explore Citations & Evidence</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* Methodology Section */}
      <div className="rounded-xl bg-slate-50 border border-slate-200/50 p-6 space-y-3">
        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
          <Sparkles className="h-4.5 w-4.5 text-blue-600" />
          <span>Demo Case Methodology and Verification</span>
        </h3>
        <p className="text-xs text-slate-600 leading-relaxed font-semibold">
          Each clinical case pathway simulates a real-life clinical trial candidate assessment. When you click "Explore Citations & Evidence," the application switches to the **Explainable AI** module, presenting actual patient symptoms side-by-side with official FDA trial protocols. This matches the exact workflow of executive-level pharmaceutical screenings.
        </p>
      </div>

    </div>
  );
}
