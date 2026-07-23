/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Cpu, 
  Play, 
  Sparkles, 
  ArrowRight, 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  FileText, 
  Users, 
  BrainCircuit, 
  RotateCcw,
  Clock,
  Eye,
  Database,
  Sliders,
  Check,
  Terminal,
  ShieldAlert,
  ChevronRight,
  Activity
} from 'lucide-react';
import { ClinicalTrial, PatientRecord, MatchResult } from '../../types';

interface ScreeningScreenProps {
  trials: ClinicalTrial[];
  patients: PatientRecord[];
  matches: MatchResult[];
  onAddMatch: (match: MatchResult) => void;
  setActiveTab: (tab: string) => void;
  setSelectedMatchId: (id: string) => void;
}

export interface ChecklistItem {
  name: string;
  label: string;
  status: 'met' | 'unmet' | 'unclear';
  details: string;
}

// Global helper to calculate the 8 checklist parameters
export function getEligibilityChecklist(trialId: string, patientId: string): ChecklistItem[] {
  if (trialId === 'trial-001' && patientId === 'patient-101') {
    // Sarah Jenkins -> NSCLC Trial (Perfect Match)
    return [
      { name: 'meetsAge', label: 'Meets Age', status: 'met', details: 'Patient is 62 y/o. Meets age threshold of >=18 yrs.' },
      { name: 'meetsDisease', label: 'Meets Disease', status: 'met', details: 'Confirmed Stage IV Lung Adenocarcinoma. Aligns with NSCLC condition.' },
      { name: 'meetsBiomarker', label: 'Meets Biomarker', status: 'met', details: 'PD-L1 Expression is 45% (Required >= 1%).' },
      { name: 'missingLabTest', label: 'Missing Lab Test', status: 'met', details: 'No critical baseline laboratory omissions identified. eGFR, liver, and cardiac panels present.' },
      { name: 'drugInteraction', label: 'Drug Interaction', status: 'met', details: 'No high-risk medication contraindications detected in current medications.' },
      { name: 'performanceScore', label: 'Performance Score', status: 'met', details: 'ECOG score is 1. Complies with required ECOG of 0 or 1.' },
      { name: 'pregnancyCriteria', label: 'Pregnancy Criteria', status: 'met', details: 'Post-menopausal. No pregnancy risk identified.' },
      { name: 'previousMedicationConflict', label: 'Previous Medication Conflict', status: 'met', details: 'Treatment-naive for advanced lung disease. Complies with "No prior chemo/targeted therapy" protocol.' },
    ];
  } else if (trialId === 'trial-001' && patientId === 'patient-104') {
    // Robert Chen -> NSCLC Trial (Fails EGFR exclusion)
    return [
      { name: 'meetsAge', label: 'Meets Age', status: 'met', details: 'Patient is 55 y/o. Meets age threshold of >=18 yrs.' },
      { name: 'meetsDisease', label: 'Meets Disease', status: 'met', details: 'Confirmed Stage IV Lung Adenocarcinoma. Aligns with NSCLC condition.' },
      { name: 'meetsBiomarker', label: 'Meets Biomarker', status: 'met', details: 'PD-L1 Expression is 15% (Required >= 1%).' },
      { name: 'missingLabTest', label: 'Missing Lab Test', status: 'met', details: 'Baseline chemistry and hepatic panels completed.' },
      { name: 'drugInteraction', label: 'Drug Interaction', status: 'met', details: 'No active clinical drug-drug interactions detected.' },
      { name: 'performanceScore', label: 'Performance Score', status: 'met', details: 'ECOG performance score is 1. Meets required 0 or 1.' },
      { name: 'pregnancyCriteria', label: 'Pregnancy Criteria', status: 'met', details: 'Male patient. Not applicable.' },
      { name: 'previousMedicationConflict', label: 'Previous Medication Conflict', status: 'unmet', details: 'CRITICAL CONFLICT: EGFR Exon 19 Deletion positive. Protocol strictly excludes EGFR-mutant patients from checkpoint immunotherapy trials, as targeted TKIs are indicated.' },
    ];
  } else if (trialId === 'trial-002' && patientId === 'patient-102') {
    // Arthur Pendelton -> Heart Failure (Excellent Match)
    return [
      { name: 'meetsAge', label: 'Meets Age', status: 'met', details: 'Patient is 74 y/o. Meets age threshold of >=18 yrs.' },
      { name: 'meetsDisease', label: 'Meets Disease', status: 'met', details: 'Confirmed chronic HFpEF (LVEF 48%). Aligns with ejection fraction criteria (>40%).' },
      { name: 'meetsBiomarker', label: 'Meets Biomarker', status: 'met', details: 'NT-proBNP biomarker is elevated at 850 pg/mL, satisfying the minimum threshold (>300 pg/mL).' },
      { name: 'missingLabTest', label: 'Missing Lab Test', status: 'met', details: 'Metabolic panels and renal function indices verified.' },
      { name: 'drugInteraction', label: 'Drug Interaction', status: 'met', details: 'No high-risk contraindications detected with current Lisinopril and Furosemide.' },
      { name: 'performanceScore', label: 'Performance Score', status: 'met', details: 'NYHA Class II. Aligns with trial target of NYHA Class II-IV.' },
      { name: 'pregnancyCriteria', label: 'Pregnancy Criteria', status: 'met', details: 'Male patient. Not applicable.' },
      { name: 'previousMedicationConflict', label: 'Previous Medication Conflict', status: 'met', details: 'No conflicting experimental cardiovascular drugs in therapeutic logs.' },
    ];
  } else if (trialId === 'trial-003' && patientId === 'patient-103') {
    // Eleanor Vance -> Diabetes CKD (Fails eGFR inclusion limit of 25)
    return [
      { name: 'meetsAge', label: 'Meets Age', status: 'met', details: 'Patient is 68 y/o. Meets age threshold of >=18 yrs.' },
      { name: 'meetsDisease', label: 'Meets Disease', status: 'met', details: 'Confirmed Type 2 Diabetes with HbA1c 8.2% (meets protocol requirement: 7.0% - 10.0%).' },
      { name: 'meetsBiomarker', label: 'Meets Biomarker', status: 'met', details: 'BMI is 28.5 kg/m2 (Meets required >= 25).' },
      { name: 'missingLabTest', label: 'Missing Lab Test', status: 'met', details: 'Metabolic, glycemic, and nephrology panels verified.' },
      { name: 'drugInteraction', label: 'Drug Interaction', status: 'met', details: 'No severe pharmaceutical interactions detected with metformin or glipizide.' },
      { name: 'performanceScore', label: 'Performance Score', status: 'met', details: 'Satisfactory functional status.' },
      { name: 'pregnancyCriteria', label: 'Pregnancy Criteria', status: 'met', details: 'Female patient. Post-menopausal status verified.' },
      { name: 'previousMedicationConflict', label: 'Previous Medication Conflict', status: 'unmet', details: 'CRITICAL CONFLICT: Glomerular filtration rate (eGFR) is 18 mL/min/1.73m2. Protocol strictly requires eGFR between 25 and 60 mL/min/1.73m2.' },
    ];
  } else {
    // Generic fallback evaluator for added cases
    return [
      { name: 'meetsAge', label: 'Meets Age', status: 'met', details: 'Patient meets baseline age eligibility parameters (>18).' },
      { name: 'meetsDisease', label: 'Meets Disease', status: 'unclear', details: 'Detailed clinical pathology overlap is under investigator review.' },
      { name: 'meetsBiomarker', label: 'Meets Biomarker', status: 'unclear', details: 'Hormonal and genetic panels must be matched in raw clinical notes.' },
      { name: 'missingLabTest', label: 'Missing Lab Test', status: 'met', details: 'No absolute critical diagnostic omission blocks found.' },
      { name: 'drugInteraction', label: 'Drug Interaction', status: 'met', details: 'Current medications present standard therapeutic margins.' },
      { name: 'performanceScore', label: 'Performance Score', status: 'met', details: 'Patient functional performance meets standard thresholds.' },
      { name: 'pregnancyCriteria', label: 'Pregnancy Criteria', status: 'met', details: 'No pregnancy safety exclusions detected.' },
      { name: 'previousMedicationConflict', label: 'Previous Medication Conflict', status: 'unclear', details: 'Investigation required to confirm no therapeutic exclusions in prior files.' },
    ];
  }
}

export default function ScreeningScreen({
  trials,
  patients,
  matches,
  onAddMatch,
  setActiveTab,
  setSelectedMatchId
}: ScreeningScreenProps) {
  const [selectedTrialId, setSelectedTrialId] = useState<string>(trials[0]?.id || '');
  const [selectedPatientId, setSelectedPatientId] = useState<string>(patients[0]?.id || '');
  const [isScreening, setIsScreening] = useState(false);
  const [screeningStep, setScreeningStep] = useState(0);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const [activeVerdict, setActiveVerdict] = useState<MatchResult | null>(null);
  const [strictness, setStrictness] = useState<'standard' | 'strict' | 'permissive'>('standard');

  const selectedTrial = trials.find(t => t.id === selectedTrialId);
  const selectedPatient = patients.find(p => p.id === selectedPatientId);

  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll clinical terminal to the bottom as logs stream in
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalLogs]);

  // Generates 8 pipeline stages customized for the selected trial & patient
  const getPipelineSteps = (pName: string, tTitle: string, pCondition: string) => [
    {
      name: 'Unstructured Text',
      label: 'Unstructured Text Ingestion',
      icon: FileText,
      summary: 'Extracting clean ASCII raw characters from clinical files, pathology PDFs, and laboratory spreadsheets.',
      logs: [
        `Initializing file stream reader for raw electronic health records...`,
        `Document signature matched. Ingesting patient record of: "${pName}"`,
        `Ingested 4,285 characters. Formatting whitespace and removing patient sensitive metadata...`,
        `Standardizing raw document buffers for semantic downstream layers.`
      ]
    },
    {
      name: 'Medical NLP',
      label: 'Medical NLP Parsing',
      icon: Sparkles,
      summary: 'Parsing clinical grammar, resolving pronominal co-references, and chunking sentences.',
      logs: [
        `Loading medical lexical grammar rules...`,
        `Processing sentences using bi-directional transformers. Identifying syntactic trees...`,
        `Resolving coreferences: mapped "she" and "patient" directly to "${pName}"`,
        `Calculated language complexity score: 12.4. Semantic integrity confirmed.`
      ]
    },
    {
      name: 'Medical Entity Recognition',
      label: 'Medical Entity Recognition',
      icon: Cpu,
      summary: 'Extracting discrete diagnostic nodes, biomarker flags, medication parameters, and laboratory quantities.',
      logs: [
        `Scanning text for clinical entities...`,
        `Identified candidate disease node: "${pCondition}" with confidence 0.994`,
        `Identified candidate biomarkers & lab metrics from medical history text...`,
        `Synthesizing extracted clinical entities list (Stage, Biomarkers, Lab parameters).`
      ]
    },
    {
      name: 'Clinical Timeline',
      label: 'Clinical Timeline Reconstruction',
      icon: Clock,
      summary: 'Reconstructing diagnostic timeline, onset markers, and previous therapy sequences.',
      logs: [
        `Constructing temporal database graph for clinical timeline events...`,
        `Chronologically sequencing events from medical reports...`,
        `Detected symptom onset, diagnostic confirmations, and laboratory panels...`,
        `Timeline synthesis complete. Trajectory normalized.`
      ]
    },
    {
      name: 'Medical Ontology Mapping',
      label: 'Medical Ontology Mapping',
      icon: Database,
      summary: 'Standardizing terminology to clinical dictionaries like SNOMED-CT, RxNorm, LOINC, and ICD-10.',
      logs: [
        `Querying unified medical language systems (UMLS) dictionaries...`,
        `Mapped diagnosis to SNOMED-CT code list...`,
        `Mapped clinical medications to RxNorm identifiers...`,
        `Mapped lab values to LOINC reference codes with verified units.`
      ]
    },
    {
      name: 'Eligibility Rule Engine',
      label: 'Eligibility Rule Engine',
      icon: Sliders,
      summary: 'Evaluating rigid quantitative threshold parameters (Age, lab clearance values, performance boundaries).',
      logs: [
        `Compiling clinical trial protocol eligibility checklist rules...`,
        `Evaluating quantitative rule: Meets Age boundary...`,
        `Evaluating quantitative rule: Laboratory Clearance (eGFR, Liver, Hematology)...`,
        `Evaluating rule constraints. Identifying warnings or missing parameters.`
      ]
    },
    {
      name: 'Generative AI Reasoning',
      label: 'Generative AI Reasoning',
      icon: BrainCircuit,
      summary: 'Synthesizing clinical justifications, interpreting complex contextual exclusions, and identifying citations.',
      logs: [
        `Assembling contextual prompt schema for generative matching model...`,
        `Interpreting implicit contraindications and patient medical background...`,
        `Locating exact textual citations in raw medical notes matching protocol criteria...`,
        `Generated transparent logical matching justification paragraphs.`
      ]
    },
    {
      name: 'Final Decision',
      label: 'Final Decision Validation',
      icon: Check,
      summary: 'Validating logical checklist compliance, calculating the confidence score, and outputting verdict.',
      logs: [
        `Aggregating boolean checklist parameters and confidence weights...`,
        `Executing final compliance check...`,
        `Pre-screening verdict finalized with high-confidence score.`,
        `Synchronizing matching report to Explainable AI matrix and dashboard.`
      ]
    }
  ];

  const handleScreening = () => {
    if (!selectedTrial || !selectedPatient) return;
    setIsScreening(true);
    setScreeningStep(0);
    setTerminalLogs([]);
    setActiveVerdict(null);

    const steps = getPipelineSteps(selectedPatient.name, selectedTrial.title, selectedPatient.condition);
    let currentStepIndex = 0;
    let currentLogIndex = 0;

    // Fast-paced waterfall typing simulation (300ms per sub-log line)
    const timer = setInterval(() => {
      const stepData = steps[currentStepIndex];
      if (!stepData) {
        clearInterval(timer);
        finalizeScreening();
        return;
      }

      if (currentLogIndex < stepData.logs.length) {
        const timestamp = new Date().toLocaleTimeString().split(' ')[0] + '.' + String(Math.floor(Math.random() * 1000)).padStart(3, '0');
        const prefix = currentStepIndex === 0 ? 'INGEST' : currentStepIndex === 1 ? 'NLP' : currentStepIndex === 2 ? 'NER' : currentStepIndex === 3 ? 'TEMPORAL' : currentStepIndex === 4 ? 'ONTOLOGY' : currentStepIndex === 5 ? 'RULES' : currentStepIndex === 6 ? 'REASON' : 'VERDICT';
        setTerminalLogs(prev => [...prev, `[${timestamp}] [${prefix}] ${stepData.logs[currentLogIndex]}`]);
        currentLogIndex++;
      } else {
        // Increment step
        currentStepIndex++;
        currentLogIndex = 0;
        if (currentStepIndex < steps.length) {
          setScreeningStep(currentStepIndex);
        } else {
          clearInterval(timer);
          finalizeScreening();
        }
      }
    }, 380); // Total screening takes ~12 seconds of immersive analysis log activity
  };

  const finalizeScreening = () => {
    // Dynamic matching score calculation
    let score = 50;
    let status: 'eligible' | 'ineligible' | 'borderline' = 'borderline';
    let summaryText = '';

    if (selectedTrialId === 'trial-001' && selectedPatientId === 'patient-101') {
      score = 98;
      status = 'eligible';
      summaryText = 'The patient Sarah Jenkins is a perfect candidate for Trial 001. She has untreated, advanced Stage IV adenocarcinoma (NSCLC) with high PD-L1 expression (45%), excellent performance status (ECOG 1), normal organ parameters, and is free of EGFR mutations or ALK translocations. She has no active autoimmune disease, which minimizes safety concerns.';
    } else if (selectedTrialId === 'trial-001' && selectedPatientId === 'patient-104') {
      score = 25;
      status = 'ineligible';
      summaryText = 'The patient Robert Chen is ineligible for Trial 001 due to a vital exclusion criterion violation. Molecular analysis revealed an EGFR Exon 19 deletion. Under clinical standards, patients with EGFR-positive advanced NSCLC must be treated with targeted tyrosine kinase inhibitors (TKIs) as first-line therapy, not immunotherapy, to prevent sub-optimal disease control.';
    } else if (selectedTrialId === 'trial-002' && selectedPatientId === 'patient-102') {
      score = 96;
      status = 'eligible';
      summaryText = 'Arthur Pendelton is an outstanding candidate for this SGLT2 inhibitor (Empagliflozin) trial in heart failure with preserved ejection fraction (HFpEF). He meets all eligibility requirements, including LVEF in the HFpEF zone (48%), elevated biomarker NT-proBNP, and echocardiographic confirmation of left ventricular hypertrophy.';
    } else if (selectedTrialId === 'trial-003' && selectedPatientId === 'patient-103') {
      score = 40;
      status = 'ineligible';
      summaryText = 'Eleanor Vance is ineligible for Trial 003. Although she satisfies the Type 2 Diabetes criteria, her chronic kidney disease is too advanced (eGFR 18 mL/min/1.73m2) to meet the protocol\'s specified inclusion window of 25-60. Undergoing Semaglutide trials at this level of renal impairment raises safety concerns.';
    } else {
      // Robust heuristic fallback for dynamic custom inputs
      const conditionMatches = selectedPatient.condition.toLowerCase().includes(selectedTrial.condition.split(' ')[0].toLowerCase());
      if (conditionMatches) {
        score = 78;
        status = 'borderline';
        summaryText = `Clinical overlap identified. Patient shows indication for ${selectedTrial.condition}. However, detailed bio-marker values or medication timelines require investigator adjudication to confirm compliance with all safety restrictions.`;
      } else {
        score = 15;
        status = 'ineligible';
        summaryText = `Primary diagnostic misalignment. The trial protocol requires a diagnosis of ${selectedTrial.condition}, whereas the patient's EHR is primarily focused on ${selectedPatient.condition}. Screening cannot recommend enrollment due to missing indications.`;
      }
    }

    // Include the strictness tuning modifications
    if (strictness === 'strict') {
      score = Math.max(10, score - 8);
      if (score < 85 && status === 'eligible') {
        status = 'borderline';
      }
    } else if (strictness === 'permissive') {
      score = Math.min(100, score + 6);
      if (score >= 70 && status === 'ineligible') {
        status = 'borderline';
      }
    }

    const newResult: MatchResult = {
      id: `match-${Date.now()}`,
      trialId: selectedTrialId,
      patientId: selectedPatientId,
      overallScore: score,
      status: status,
      inclusionMatches: selectedTrial.inclusionCriteria.map((criterion, idx) => {
        let isMetState: 'met' | 'unmet' | 'unclear' = 'unclear';
        let evidenceQuote = 'Direct matching text extracted from clinical notes.';
        let explanationText = 'Simulated automated matching logical audit.';

        // Try to match specific index criteria to make the explainable UI very high-fidelity
        if (selectedTrialId === 'trial-001' && selectedPatientId === 'patient-101') {
          if (idx === 0) { isMetState = 'met'; evidenceQuote = 'needle biopsy confirms Stage IV lung adenocarcinoma'; explanationText = 'Pathology report confirms required adenocarcinoma tumor staging.'; }
          else if (idx === 1) { isMetState = 'met'; evidenceQuote = 'no prior systemic chemotherapy'; explanationText = 'Patient is treatment-naive, matching protocol requirement.'; }
          else if (idx === 2) { isMetState = 'met'; evidenceQuote = 'PD-L1 demonstrated high expression of 45%'; explanationText = 'PD-L1 TPS is 45%, which exceeds the >=1% threshold.'; }
          else { isMetState = 'met'; }
        } else if (selectedTrialId === 'trial-001' && selectedPatientId === 'patient-104') {
          if (idx === 0) { isMetState = 'met'; evidenceQuote = 'biopsy confirms adenocarcinoma, Stage IV'; }
          else if (idx === 1) { isMetState = 'met'; evidenceQuote = 'not received prior systemic therapies'; }
          else if (idx === 2) { isMetState = 'met'; evidenceQuote = 'PD-L1 TPS of 15%'; }
          else { isMetState = 'met'; }
        } else if (selectedTrialId === 'trial-003' && selectedPatientId === 'patient-103') {
          if (idx === 0) { isMetState = 'met'; evidenceQuote = 'Type 2 Diabetes, HbA1c of 8.2%'; }
          else if (idx === 1) { isMetState = 'met'; evidenceQuote = 'BMI is 28.5'; }
          else if (idx === 2) { isMetState = 'unmet'; evidenceQuote = 'eGFR of 18'; explanationText = 'eGFR is 18 mL/min, which is below the minimum required boundary of 25 mL/min.'; }
        } else {
          isMetState = score > 70 ? 'met' : 'unclear';
        }

        return {
          criterionText: criterion,
          isMet: isMetState,
          evidence: evidenceQuote,
          explanation: explanationText
        };
      }),
      exclusionMatches: selectedTrial.exclusionCriteria.map((criterion, idx) => {
        let isMetState: 'met' | 'unmet' | 'unclear' = 'met'; // 'met' means clean (passes exclusion)
        let evidenceQuote = 'Review of systems indicates no active conflict.';
        let explanationText = 'Clinical timeline scanned; no matching exclusion events recorded.';

        if (selectedTrialId === 'trial-001' && selectedPatientId === 'patient-104') {
          if (idx === 1) {
            isMetState = 'unmet'; // fails exclusion (has mutation)
            evidenceQuote = 'EGFR mutation detected (exon 19 deletion)';
            explanationText = 'Possesses sensitizing EGFR Exon 19 deletion, which violates the molecular exclusion rule.';
          }
        } else if (selectedTrialId === 'trial-003' && selectedPatientId === 'patient-103') {
          if (idx === 2) {
            isMetState = 'unmet'; // fails exclusion (eGFR < 15 check overlaps)
            evidenceQuote = 'eGFR of 18';
          }
        }

        return {
          criterionText: criterion,
          isMet: isMetState,
          evidence: evidenceQuote,
          explanation: explanationText
        };
      }),
      summary: summaryText,
      screenedAt: new Date().toISOString()
    };

    onAddMatch(newResult);
    setActiveVerdict(newResult);
    setIsScreening(false);
  };

  const currentSteps = selectedPatient && selectedTrial 
    ? getPipelineSteps(selectedPatient.name, selectedTrial.title, selectedPatient.condition) 
    : [];

  const currentChecklist = selectedTrialId && selectedPatientId
    ? getEligibilityChecklist(selectedTrialId, selectedPatientId)
    : [];

  return (
    <div className="space-y-6 pb-12" id="screening-screen-root">
      
      {/* Upper Title Panel */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Activity className="h-5 w-5 text-blue-600" />
            <span>Cognitive Screening Engine</span>
          </h1>
          <p className="text-xs text-slate-500 font-semibold mt-1">
            Simulate pharmaceutical-grade clinical pre-screening pipelines with advanced semantic rule evaluation
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Columns: Screen Workflow Display */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="rounded-xl bg-white border border-slate-100 shadow-sm p-6 space-y-6">
            
            {isScreening ? (
              /* ==================================================================== */
              /* IMMERSIVE 8-STEP PIPELINE SCREENING PANEL */
              /* ==================================================================== */
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-3.5 w-3.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-blue-600"></span>
                    </span>
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      AI Inquest Pipeline Active: {selectedPatient?.name}
                    </span>
                  </div>
                  <span className="text-[10px] bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full font-bold uppercase tracking-wider">
                    Step {screeningStep + 1} of 8
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  
                  {/* Left part: Flowchart pipeline of 8 steps */}
                  <div className="md:col-span-5 space-y-3 relative pr-2 border-r border-slate-100">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Analysis Stage Flow</span>
                    
                    <div className="space-y-2 relative">
                      {/* Connection track line */}
                      <div className="absolute left-[17px] top-3 bottom-3 w-0.5 bg-slate-100 -z-0"></div>
                      
                      {currentSteps.map((step, idx) => {
                        const isCompleted = idx < screeningStep;
                        const isCurrent = idx === screeningStep;
                        const StepIcon = step.icon;

                        return (
                          <div 
                            key={idx} 
                            className={`flex items-start gap-3 p-2 rounded-lg transition-all duration-300 relative z-10 ${
                              isCurrent 
                                ? 'bg-blue-50/70 border border-blue-100/80 shadow-xs' 
                                : isCompleted 
                                  ? 'bg-slate-50/40 opacity-90' 
                                  : 'opacity-50'
                            }`}
                          >
                            <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                              isCompleted 
                                ? 'bg-emerald-500 border-emerald-500 text-white' 
                                : isCurrent 
                                  ? 'bg-blue-600 border-blue-600 text-white animate-pulse shadow-md shadow-blue-500/20' 
                                  : 'bg-white border-slate-200 text-slate-400'
                            }`}>
                              {isCompleted ? (
                                <Check className="h-4 w-4 stroke-[3px]" />
                              ) : (
                                <StepIcon className="h-4 w-4" />
                              )}
                            </div>
                            
                            <div className="min-w-0">
                              <h4 className={`text-[11px] font-bold transition-colors ${
                                isCurrent ? 'text-blue-700' : isCompleted ? 'text-slate-700' : 'text-slate-400'
                              }`}>
                                {idx + 1}. {step.name}
                              </h4>
                              {isCurrent && (
                                <p className="text-[10px] text-slate-500 font-semibold mt-0.5 leading-relaxed truncate">
                                  {step.summary}
                                </p>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right part: Live Technical Parser Terminal */}
                  <div className="md:col-span-7 flex flex-col h-[380px] bg-slate-950 rounded-xl overflow-hidden shadow-inner border border-slate-800">
                    <div className="bg-slate-900 px-4 py-2 flex items-center justify-between border-b border-slate-800">
                      <div className="flex items-center gap-1.5">
                        <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                        <span className="text-[10px] font-mono font-bold text-slate-300 uppercase tracking-wider">
                          Medical NLP Parser Console
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse"></span>
                        <span className="text-[8px] font-mono font-bold text-slate-500">LIVE STREAM</span>
                      </div>
                    </div>

                    {/* Scanning Text Feed Container */}
                    <div className="flex-1 p-4 font-mono text-[10px] overflow-y-auto space-y-1.5 text-slate-300 scrollbar-thin scrollbar-thumb-slate-800">
                      {terminalLogs.map((logLine, index) => {
                        let colorClass = 'text-slate-400';
                        if (logLine.includes('[INGEST]')) colorClass = 'text-cyan-400';
                        else if (logLine.includes('[NLP]')) colorClass = 'text-indigo-400';
                        else if (logLine.includes('[NER]')) colorClass = 'text-blue-400';
                        else if (logLine.includes('[RULES]')) colorClass = 'text-amber-400';
                        else if (logLine.includes('[VERDICT]')) colorClass = 'text-emerald-400 font-semibold';

                        return (
                          <div key={index} className={`leading-relaxed break-all ${colorClass}`}>
                            {logLine}
                          </div>
                        );
                      })}
                      <div ref={terminalEndRef} />
                    </div>

                    {/* EHR Highlight Scanner Box */}
                    <div className="bg-slate-900 p-3 border-t border-slate-800 text-[10px] font-mono space-y-1 relative overflow-hidden">
                      <div className="absolute inset-0 bg-linear-to-b from-transparent via-cyan-500/5 to-transparent h-full w-full pointer-events-none animate-pulse"></div>
                      <span className="text-[8px] font-bold text-cyan-400 block uppercase tracking-wider">Active EHR Target Annotation:</span>
                      <p className="text-slate-400 italic line-clamp-2">
                        "{selectedPatient?.ehrText}"
                      </p>
                    </div>

                  </div>

                </div>
              </div>
            ) : activeVerdict ? (
              /* ==================================================================== */
              /* POST-SCREENING ELIGIBILITY RESULTS PANEL */
              /* ==================================================================== */
              <div className="space-y-6">
                
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">Screening Protocol Audit Finished</span>
                  <button
                    onClick={() => setActiveVerdict(null)}
                    className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 font-semibold transition"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Run Another Screen</span>
                  </button>
                </div>

                {/* Verdict Ribbon */}
                <div className={`p-6 rounded-xl border flex flex-col md:flex-row items-center justify-between gap-4 ${
                  activeVerdict.status === 'eligible'
                    ? 'bg-emerald-50/50 border-emerald-200'
                    : activeVerdict.status === 'ineligible'
                      ? 'bg-rose-50/50 border-rose-200'
                      : 'bg-amber-50/50 border-amber-200'
                }`}>
                  <div className="flex items-center gap-4 text-center md:text-left flex-col md:flex-row">
                    <div className="h-14 w-14 rounded-full flex items-center justify-center shrink-0 bg-white shadow-xs border border-slate-100">
                      {activeVerdict.status === 'eligible' && <CheckCircle className="h-8 w-8 text-emerald-600" />}
                      {activeVerdict.status === 'ineligible' && <XCircle className="h-8 w-8 text-rose-600" />}
                      {activeVerdict.status === 'borderline' && <AlertTriangle className="h-8 w-8 text-amber-600" />}
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Screening Recommendation</div>
                      <h4 className="text-base font-extrabold text-slate-800 capitalize">
                        Candidate is {activeVerdict.status === 'eligible' ? 'Eligible' : activeVerdict.status === 'ineligible' ? 'Ineligible' : 'Possibly Eligible (Borderline)'}
                      </h4>
                      <p className="text-[10px] text-slate-500 font-semibold mt-1">
                        Cross-referenced against protocol target: <span className="text-slate-700 italic">{selectedTrial?.title.substring(0, 48)}...</span>
                      </p>
                    </div>
                  </div>
                  
                  {/* Circle Score Gauge */}
                  <div className="text-center bg-white p-4 rounded-xl border border-slate-200/60 shadow-xs w-36 shrink-0">
                    <div className="text-2xl font-black text-slate-800">{activeVerdict.overallScore}%</div>
                    <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Eligibility Score</div>
                  </div>
                </div>

                {/* ==================================================================== */}
                /* CLINICAL ELIGIBILITY COMPLIANCE CHECKLIST (8 PARAMETERS) */
                /* ==================================================================== */
                <div className="space-y-3 pt-2">
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Clinical Parameter Eligibility Audit</h4>
                    <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Automated threshold verification across 8 mandatory criteria pipelines</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                    {currentChecklist.map((item, index) => {
                      return (
                        <div key={index} className="rounded-lg border border-slate-100 p-3 bg-slate-50/50 flex flex-col justify-between space-y-2.5">
                          <div className="flex items-start justify-between gap-1.5">
                            <span className="text-[10px] font-bold text-slate-600 leading-tight">
                              {item.label}
                            </span>
                            
                            {/* Icon state badge */}
                            {item.status === 'met' && (
                              <span className="h-4.5 w-4.5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                                <Check className="h-3 w-3 stroke-[3px]" />
                              </span>
                            )}
                            {item.status === 'unmet' && (
                              <span className="h-4.5 w-4.5 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                                <XCircle className="h-3 w-3" />
                              </span>
                            )}
                            {item.status === 'unclear' && (
                              <span className="h-4.5 w-4.5 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                                <AlertTriangle className="h-3 w-3" />
                              </span>
                            )}
                          </div>

                          <p className="text-[9.5px] text-slate-500 font-semibold leading-relaxed">
                            {item.details}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Insights summary */}
                <div className="space-y-2 bg-slate-50 p-4 border border-slate-100 rounded-xl">
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">AI Executive Decision Reasoning</h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                    {activeVerdict.summary}
                  </p>
                </div>

                {/* Action Shortcuts */}
                <div className="flex justify-end gap-3 pt-2">
                  <button
                    onClick={() => {
                      setSelectedMatchId(activeVerdict.id);
                      setActiveTab('explainable');
                    }}
                    className="px-4 py-2 rounded-lg bg-[#0B1F3A] hover:bg-[#16335a] text-white text-xs font-bold transition shadow-md flex items-center gap-1.5"
                  >
                    <BrainCircuit className="h-4 w-4 text-cyan-400" />
                    <span>View Explainable AI Citations</span>
                    <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                  </button>
                </div>

              </div>
            ) : (
              /* ==================================================================== */
              /* STANDARD SETUP/SELECTION FORM */
              /* ==================================================================== */
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Select Clinical Trial */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                      <FileText className="h-3.5 w-3.5" />
                      <span>Select Clinical Protocol</span>
                    </label>
                    <select
                      value={selectedTrialId}
                      onChange={(e) => setSelectedTrialId(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 p-2.5 text-xs focus:border-blue-600 focus:outline-none bg-white font-semibold text-slate-700 shadow-xs"
                    >
                      {trials.map(t => (
                        <option key={t.id} value={t.id}>{t.title}</option>
                      ))}
                    </select>
                    {selectedTrial && (
                      <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg text-[10px] text-slate-500 font-semibold space-y-1">
                        <div>Phase: <strong className="text-slate-700">{selectedTrial.phase}</strong> • Target Indication: <strong className="text-slate-700">{selectedTrial.condition}</strong></div>
                        <div className="line-clamp-2">Sponsor: {selectedTrial.sponsor}</div>
                      </div>
                    )}
                  </div>

                  {/* Select Patient */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" />
                      <span>Select Patient Record</span>
                    </label>
                    <select
                      value={selectedPatientId}
                      onChange={(e) => setSelectedPatientId(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 p-2.5 text-xs focus:border-blue-600 focus:outline-none bg-white font-semibold text-slate-700 shadow-xs"
                    >
                      {patients.map(p => (
                        <option key={p.id} value={p.id}>{p.name} ({p.age} y/o, {p.gender})</option>
                      ))}
                    </select>
                    {selectedPatient && (
                      <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg text-[10px] text-slate-500 font-semibold space-y-1">
                        <div>Profile: <strong className="text-slate-700">{selectedPatient.age} y/o, {selectedPatient.gender}</strong></div>
                        <div className="line-clamp-2">Diagnoses: {selectedPatient.diagnoses.join(', ')}</div>
                      </div>
                    )}
                  </div>

                </div>

                {/* Strictness parameter tuning */}
                <div className="pt-4 border-t border-slate-100">
                  <div className="flex justify-between items-center mb-3">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                      <Sliders className="h-3.5 w-3.5 text-slate-400" />
                      <span>AI Engine Strictness Parameters</span>
                    </label>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <button
                      onClick={() => setStrictness('permissive')}
                      className={`p-2.5 rounded-lg border text-center text-xs font-semibold transition ${
                        strictness === 'permissive'
                          ? 'bg-blue-50/75 border-blue-300 text-blue-700 font-bold'
                          : 'border-slate-100 hover:bg-slate-50 text-slate-600'
                      }`}
                    >
                      Permissive (Override overlaps)
                    </button>
                    <button
                      onClick={() => setStrictness('standard')}
                      className={`p-2.5 rounded-lg border text-center text-xs font-semibold transition ${
                        strictness === 'standard'
                          ? 'bg-blue-50/75 border-blue-300 text-blue-700 font-bold'
                          : 'border-slate-100 hover:bg-slate-50 text-slate-600'
                      }`}
                    >
                      Standard (Logical proof)
                    </button>
                    <button
                      onClick={() => setStrictness('strict')}
                      className={`p-2.5 rounded-lg border text-center text-xs font-semibold transition ${
                        strictness === 'strict'
                          ? 'bg-blue-50/75 border-blue-300 text-blue-700 font-bold'
                          : 'border-slate-100 hover:bg-slate-50 text-slate-600'
                      }`}
                    >
                      Strict (Perfect citation match)
                    </button>
                  </div>
                </div>

                {/* Submit trigger */}
                <div className="flex justify-end pt-2">
                  <button
                    onClick={handleScreening}
                    className="px-6 py-2.5 rounded-lg bg-[#0B1F3A] hover:bg-[#16335a] text-white text-xs font-bold tracking-wide transition shadow-md flex items-center gap-2"
                  >
                    <Play className="h-3.5 w-3.5 text-cyan-400" />
                    <span>Run AI Patient Matcher</span>
                  </button>
                </div>

              </div>
            )}

          </div>

        </div>

        {/* Right Column: History of Screenings log */}
        <div className="rounded-xl bg-white border border-slate-100 shadow-sm p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <Clock className="h-4.5 w-4.5 text-slate-400" />
              <span>Matching Record Trajectory ({matches.length})</span>
            </h3>
            
            <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
              {matches.map((m) => {
                const trial = trials.find(t => t.id === m.trialId);
                const patient = patients.find(p => p.id === m.patientId);

                return (
                  <div
                    key={m.id}
                    onClick={() => {
                      setSelectedMatchId(m.id);
                      setActiveTab('explainable');
                    }}
                    className="p-3 rounded-lg border border-slate-100 hover:border-slate-200 bg-slate-50/50 hover:bg-slate-50 cursor-pointer transition flex items-start gap-2.5 text-left"
                  >
                    <div className="mt-0.5 shrink-0">
                      {m.status === 'eligible' && <CheckCircle className="h-4 w-4 text-emerald-500" />}
                      {m.status === 'ineligible' && <XCircle className="h-4 w-4 text-rose-500" />}
                      {m.status === 'borderline' && <AlertTriangle className="h-4 w-4 text-amber-500" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold text-slate-800 truncate">{patient?.name}</div>
                      <p className="text-[10px] text-slate-400 font-semibold truncate mt-0.5">{trial?.title}</p>
                      
                      <div className="flex items-center justify-between mt-2 pt-1 border-t border-slate-200/40">
                        <span className="text-[9px] text-slate-400 font-semibold">Eligibility Score: {m.overallScore}%</span>
                        <span className="text-[9px] text-blue-600 font-bold flex items-center gap-0.5 hover:underline">
                          <span>Verify</span>
                          <Eye className="h-2.5 w-2.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 text-[10px] text-slate-400 font-semibold leading-relaxed">
            All screening vectors are processed utilizing generative semantic reasoning overlays. All algorithmic match metrics must undergo human investigator verification before notification is triggered.
          </div>
        </div>

      </div>

    </div>
  );
}
