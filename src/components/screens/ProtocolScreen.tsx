/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  UploadCloud, 
  Plus, 
  Search, 
  Trash2, 
  Sparkles, 
  CheckCircle, 
  XCircle, 
  Layers, 
  Activity, 
  User, 
  Database,
  CheckCircle2,
  AlertCircle,
  Eye,
  Code,
  Copy,
  Check,
  Calendar,
  ChevronRight,
  Info,
  ArrowRight,
  Brain,
  Shield,
  FileSpreadsheet,
  Download
} from 'lucide-react';
import { ClinicalTrial } from '../../types';

interface ProtocolScreenProps {
  trials: ClinicalTrial[];
  onAddTrial: (trial: ClinicalTrial) => void;
  onDeleteTrial: (id: string) => void;
}

export default function ProtocolScreen({ trials, onAddTrial, onDeleteTrial }: ProtocolScreenProps) {
  const [selectedTrialId, setSelectedTrialId] = useState<string>(trials[0]?.id || '');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Uploading and simulation states
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStep, setUploadStep] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [pastedText, setPastedText] = useState('');
  const [trialTitle, setTrialTitle] = useState('');
  const [trialCondition, setTrialCondition] = useState('');
  const [trialSponsor, setTrialSponsor] = useState('');
  const [trialPhase, setTrialPhase] = useState('Phase III');
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [notification, setNotification] = useState<string | null>(null);
  
  // View mode for the selected protocol
  const [activeSubTab, setActiveSubTab] = useState<'extracted' | 'json' | 'criteria'>('extracted');
  const [jsonCopied, setJsonCopied] = useState(false);

  // Auto-dismiss notification after 5s
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const selectedTrial = trials.find(t => t.id === selectedTrialId);

  // Drag and drop event handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const isAllowed = file.name.endsWith('.pdf') || file.name.endsWith('.docx') || file.name.endsWith('.doc') || file.name.endsWith('.txt');
      if (isAllowed) {
        triggerSimulatedUpload(file.name, Math.round(file.size / 1024 / 1024 * 10) / 10 || 1.4);
      } else {
        alert('Invalid file format. Please upload a PDF or DOCX file.');
      }
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      triggerSimulatedUpload(file.name, Math.round(file.size / 1024 / 1024 * 10) / 10 || 2.1);
    }
  };

  // Helper to trigger the full simulation flow
  const triggerSimulatedUpload = (fileName: string, fileSizeMb: number, preconfiguredType?: 'oncology' | 'cardiology') => {
    setIsUploading(true);
    setUploadProgress(0);
    setUploadStep('Reading Document Content...');
    setUploadStatus('idle');

    // Interval to simulate progressive multi-step AI extraction
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        const next = prev + 5;
        if (next < 25) {
          setUploadStep('Reading Document Structure...');
        } else if (next < 50) {
          setUploadStep('Analyzing Section Semantics...');
        } else if (next < 75) {
          setUploadStep('Segmenting Inclusion / Exclusion Criteria...');
        } else if (next < 95) {
          setUploadStep('Generating Structured Metadata & Confidence Scores...');
        } else if (next >= 100) {
          clearInterval(interval);
          finalizeExtraction(fileName, fileSizeMb, preconfiguredType);
        }
        return next;
      });
    }, 100);
  };

  const finalizeExtraction = (fileName: string, fileSizeMb: number, preconfiguredType?: 'oncology' | 'cardiology') => {
    setIsUploading(false);
    setUploadStatus('success');
    
    let newTrial: ClinicalTrial;

    if (preconfiguredType === 'oncology' || fileName.toLowerCase().includes('breast') || fileName.toLowerCase().includes('her2')) {
      newTrial = {
        id: `trial-onc-${Date.now()}`,
        title: 'Phase II Study of Targeted HER2 Inhibitor (AZD1402) in Advanced Breast Cancer',
        phase: 'Phase II',
        sponsor: 'AstraZeneca Pharmaceuticals / Oncology Group',
        condition: 'Breast Cancer (HER2+)',
        summary: `AI Parsed Document: A clinical study evaluating AZD1402 (HER2-targeted tyrosine kinase inhibitor) in patients with advanced/metastatic human epidermal growth factor receptor 2 (HER2) positive breast cancer who have prior exposure to standard anti-HER2 therapies.`,
        inclusionCriteria: [
          'Histologically or cytologically confirmed HER2-positive breast cancer.',
          'Metastatic or unresectable locally advanced disease.',
          'Progression on or after standard Trastuzumab and taxane-based regimens.',
          'Measurable disease as defined by RECIST v1.1 standards.',
          'ECOG Performance Status of 0 or 1.',
          'LVEF >= 50% by Echocardiogram or MUGA scan within 28 days of therapy start.'
        ],
        exclusionCriteria: [
          'Prior therapeutic exposure to lapatinib, neratinib, or other small-molecule HER2 TKIs.',
          'Active or symptomatic central nervous system (CNS) metastases.',
          'History of NYHA Class III/IV congestive heart failure or severe cardiac disease.',
          'Active uncontrolled infectious diseases.',
          'Pregnancy or lactation (women of childbearing potential must have negative serum hCG test).'
        ],
        targetEnrollment: 180,
        status: 'Draft',
        aiExtraction: {
          documentName: fileName,
          documentSize: `${fileSizeMb} MB`,
          uploadDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
          pages: 42,
          age: 'Adults aged 18 to 75 years inclusive',
          gender: 'Female and Male (Female preferred)',
          disease: 'HER2-Positive Breast Cancer',
          diseaseStage: 'Metastatic or Unresectable Advanced',
          biomarkers: 'HER2 overexpression confirmed via IHC 3+ or FISH amplification ratio >= 2.0',
          labValues: 'ANC >= 1,500/mcL, Platelets >= 100,000/mcL, GFR >= 50 mL/min, Bilirubin <= 1.5x ULN',
          performanceStatus: 'ECOG Performance Status of 0 or 1',
          pregnancy: 'Strictly excluded. Female patients must utilize double barrier contraception.',
          previousTreatments: 'Requires prior Trastuzumab and Taxane therapy. Small molecule HER2 TKIs are prohibited.',
          organFunction: 'Left Ventricular Ejection Fraction (LVEF) >= 50%. Normal hepatic and renal thresholds.',
          confidenceScore: 98
        }
      };
    } else if (preconfiguredType === 'cardiology' || fileName.toLowerCase().includes('cardio') || fileName.toLowerCase().includes('heart')) {
      newTrial = {
        id: `trial-car-${Date.now()}`,
        title: 'AZ-CARDIO-2026: Evaluation of AZD-8902 Infusions in Acute Decompensated Heart Failure (ADHF)',
        phase: 'Phase III',
        sponsor: 'AstraZeneca / Cardiovascular Division',
        condition: 'Acute Decompensated Heart Failure',
        summary: `AI Parsed Document: A multi-center, randomized, double-blind study investigating the clinical safety, hemodynamic profile, and renal protective features of AZD-8902 infusions compared to placebo in patients hospitalized with acute heart failure.`,
        inclusionCriteria: [
          'Hospitalized with acute decompensated heart failure requiring intravenous loop diuretics.',
          'Age >= 21 years at screening.',
          'Systolic Blood Pressure >= 100 mmHg at the time of randomisation.',
          'Elevated NT-proBNP >= 1500 pg/mL (or BNP >= 400 pg/mL) within 24 hours of hospital admission.'
        ],
        exclusionCriteria: [
          'Severe renal impairment with eGFR < 15 mL/min/1.73m2 or active dialysis.',
          'Presence of cardiogenic shock or requiring active intravenous inotropic support.',
          'Symptomatic hemodynamically significant aortic stenosis.',
          'Known pregnancy or actively breastfeeding patients.'
        ],
        targetEnrollment: 350,
        status: 'Draft',
        aiExtraction: {
          documentName: fileName,
          documentSize: `${fileSizeMb} MB`,
          uploadDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
          pages: 68,
          age: 'Adults aged >= 21 years',
          gender: 'All genders eligible',
          disease: 'Acute Decompensated Heart Failure (ADHF)',
          diseaseStage: 'Acute clinical decompensation requiring hospital admission',
          biomarkers: 'NT-proBNP >= 1,500 pg/mL (or BNP >= 400 pg/mL)',
          labValues: 'Glomerular filtration rate (eGFR) >= 15 mL/min/1.73m2, Serum Potassium <= 5.2 mEq/L',
          performanceStatus: 'Bedridden or severely restricted due to acute ADHF (NYHA Class IV)',
          pregnancy: 'Excluded. Negative serum or urine hCG test mandatory for childbearing potential.',
          previousTreatments: 'Requires active management with continuous or bolus IV loop diuretics.',
          organFunction: 'eGFR >= 15 mL/min, Systolic Blood Pressure >= 100 mmHg without active pressors.',
          confidenceScore: 96
        }
      };
    } else {
      // Default extraction
      newTrial = {
        id: `trial-gen-${Date.now()}`,
        title: `AI Structured Protocol: Evaluation of Therapeutics in Advanced ${fileName.split('.')[0]?.replace(/_/g, ' ') || 'Conditions'}`,
        phase: 'Phase III',
        sponsor: 'Clinical Trial Registry / Collaborative Partners',
        condition: 'Advanced Disease Indication',
        summary: `AI Parsed Document: A detailed therapeutic analysis derived from ${fileName}. The clinical investigation addresses safety, tolerability, and response indices under strict guidelines.`,
        inclusionCriteria: [
          'Confirmed patient disease diagnosis matching indication.',
          'Adult patients age >= 18 years.',
          'Adequate organ function (creatinine clearance >= 45 mL/min, liver enzymes <= 2.5x ULN).',
          'Willing and able to provide written informed consent.'
        ],
        exclusionCriteria: [
          'Pregnant or lactating female subjects.',
          'Concurrent treatment in other investigational drug trials.',
          'Known severe hypersensitivity to study drug formulation components.'
        ],
        targetEnrollment: 150,
        status: 'Draft',
        aiExtraction: {
          documentName: fileName,
          documentSize: `${fileSizeMb} MB`,
          uploadDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
          pages: 15,
          age: 'Adults aged >= 18 years',
          gender: 'All genders eligible',
          disease: 'Indicated Clinical Malady',
          diseaseStage: 'Advanced or Refractory Stage',
          biomarkers: 'Subject to trial specification markers',
          labValues: 'eGFR >= 45 mL/min, AST/ALT <= 2.5x ULN, ANC >= 1,500/uL',
          performanceStatus: 'ECOG Performance Status of 0, 1 or 2',
          pregnancy: 'Strictly excluded. Reliable double barrier contraception required.',
          previousTreatments: 'No prior chemotherapy or experimental biologics within 28 days.',
          organFunction: 'Sufficient hematological, renal, and hepatic reserves.',
          confidenceScore: 92
        }
      };
    }

    onAddTrial(newTrial);
    setSelectedTrialId(newTrial.id);
    setNotification(`Successfully parsed protocol! Added "${newTrial.title}" with ${newTrial.aiExtraction?.confidenceScore}% confidence.`);
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trialTitle || !pastedText) return;

    triggerSimulatedUpload('Manual_Pasted_Protocol.txt', 0.2);
    setPastedText('');
    setTrialTitle('');
    setTrialCondition('');
    setTrialSponsor('');
  };

  const copyJsonToClipboard = (jsonStr: string) => {
    navigator.clipboard.writeText(jsonStr);
    setJsonCopied(true);
    setTimeout(() => setJsonCopied(false), 2000);
  };

  // Filter trials based on search
  const filteredTrials = trials.filter(t => 
    t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    t.condition.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.sponsor.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-12" id="protocol-screen-root">
      
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-6 right-6 z-50 bg-emerald-600 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-slide-in text-xs font-semibold border border-emerald-500">
          <CheckCircle2 className="h-5 w-5 text-white shrink-0" />
          <span>{notification}</span>
          <button onClick={() => setNotification(null)} className="text-emerald-200 hover:text-white ml-2 text-sm font-bold">×</button>
        </div>
      )}

      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-slate-800">Clinical Trial Protocols</h1>
        <p className="text-xs text-slate-500 font-semibold mt-1">
          Ingest trial documents, execute simulated AI parsing, and review structured eligibility criteria databases
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Protocols list & Sample Library */}
        <div className="space-y-6">
          
          {/* Trial List Card */}
          <div className="rounded-xl bg-white border border-slate-100 p-4 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <Database className="h-4 w-4 text-blue-600" />
              <span>Protocol Registry ({trials.length})</span>
            </h3>
            
            <div className="relative">
              <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
                <Search className="h-4 w-4" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title, disease, sponsor..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-4 text-xs focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600 transition font-medium"
              />
            </div>

            <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
              {filteredTrials.length > 0 ? (
                filteredTrials.map((trial) => {
                  const isSelected = trial.id === selectedTrialId;
                  return (
                    <div
                      key={trial.id}
                      onClick={() => setSelectedTrialId(trial.id)}
                      className={`p-3 rounded-lg border cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-blue-50/50 border-blue-400 shadow-sm'
                          : 'bg-white border-slate-100 hover:border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="px-1.5 py-0.5 rounded bg-blue-100 text-blue-800 text-[8px] font-bold">
                          {trial.phase}
                        </span>
                        <span className={`text-[9px] font-bold ${
                          trial.status === 'Active Recruiting' ? 'text-emerald-600' : 'text-slate-400'
                        }`}>
                          {trial.status}
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-slate-800 mt-2 line-clamp-2">
                        {trial.title}
                      </h4>
                      <p className="text-[10px] text-slate-500 font-semibold mt-1.5 truncate">
                        {trial.condition} • {trial.sponsor}
                      </p>
                      {trial.aiExtraction && (
                        <div className="mt-2 flex items-center gap-1 text-[9px] text-emerald-600 font-bold">
                          <Sparkles className="h-3 w-3" />
                          <span>AI Extracted ({trial.aiExtraction.confidenceScore}% confidence)</span>
                        </div>
                      )}
                    </div>
                  )
                })
              ) : (
                <div className="text-center py-6 text-slate-400 text-xs font-semibold">
                  No matching protocols found
                </div>
              )}
            </div>
          </div>

          {/* Sample Document Library Section */}
          <div className="rounded-xl bg-white border border-slate-100 p-5 shadow-sm space-y-4">
            <div>
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <FileSpreadsheet className="h-4 w-4 text-indigo-600" />
                <span>Protocol Sample Templates</span>
              </h3>
              <p className="text-[10px] text-slate-400 font-semibold mt-1">
                Click a simulated file below to trigger the multi-stage AI extraction and append it to the active registry list.
              </p>
            </div>

            <div className="space-y-2.5">
              
              {/* Sample 1: Breast Cancer Oncology */}
              <div 
                onClick={() => {
                  if (!isUploading) {
                    triggerSimulatedUpload('AZD1402_HER2_Breast_Cancer_Protocol.pdf', 4.2, 'oncology');
                  }
                }}
                className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-blue-200 bg-slate-50/50 hover:bg-blue-50/10 cursor-pointer transition"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="p-2 bg-red-50 text-red-600 rounded-lg shrink-0">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-700 truncate">AZD1402_HER2_Breast_Cancer_Protocol.pdf</p>
                    <p className="text-[9px] text-slate-400 font-bold mt-0.5">PDF • 4.2 MB • 42 Pages • Oncology Trial</p>
                  </div>
                </div>
                <Download className="h-4 w-4 text-slate-400 hover:text-blue-600 shrink-0 ml-1" />
              </div>

              {/* Sample 2: ADHF Cardiology */}
              <div 
                onClick={() => {
                  if (!isUploading) {
                    triggerSimulatedUpload('AZ_ADHF_Cardio_Protocol_2026.docx', 8.5, 'cardiology');
                  }
                }}
                className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-blue-200 bg-slate-50/50 hover:bg-blue-50/10 cursor-pointer transition"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg shrink-0">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-700 truncate">AZ_ADHF_Cardio_Protocol_2026.docx</p>
                    <p className="text-[9px] text-slate-400 font-bold mt-0.5">DOCX • 8.5 MB • 68 Pages • Cardiology Trial</p>
                  </div>
                </div>
                <Download className="h-4 w-4 text-slate-400 hover:text-blue-600 shrink-0 ml-1" />
              </div>

            </div>
          </div>

        </div>

        {/* Middle & Right columns: Details, Extraction Cards, and Upload Area */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Main Details and Extraction Display */}
          {selectedTrial ? (
            <div className="rounded-xl bg-white border border-slate-100 shadow-sm p-6 space-y-6">
              
              {/* Protocol Header */}
              <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded-full">
                      {selectedTrial.phase}
                    </span>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      {selectedTrial.sponsor}
                    </span>
                  </div>
                  <h2 className="text-sm font-bold text-slate-800">{selectedTrial.title}</h2>
                  <p className="text-xs font-semibold text-slate-500">
                    Disease Indication: <span className="text-slate-800">{selectedTrial.condition}</span>
                  </p>
                </div>
                {trials.length > 3 && (
                  <button
                    onClick={() => {
                      onDeleteTrial(selectedTrial.id);
                      setSelectedTrialId(trials[0]?.id || '');
                    }}
                    className="p-1.5 rounded-lg border border-slate-100 text-red-500 hover:bg-red-50 hover:border-red-100 transition shrink-0 ml-4"
                    title="Remove Trial"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Document Metadata display (if uploaded/extracted) */}
              {selectedTrial.aiExtraction && (
                <div className="rounded-xl bg-slate-50 border border-slate-100 p-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Document Name</span>
                    <p className="font-bold text-slate-700 truncate">{selectedTrial.aiExtraction.documentName}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Pages / Size</span>
                    <p className="font-bold text-slate-700">{selectedTrial.aiExtraction.pages} pgs • {selectedTrial.aiExtraction.documentSize}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Upload Date</span>
                    <p className="font-bold text-slate-700">{selectedTrial.aiExtraction.uploadDate}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Extraction Confidence</span>
                    <div className="flex items-center gap-1">
                      <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
                      <span className="font-bold text-emerald-600">{selectedTrial.aiExtraction.confidenceScore}% Verified</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation SubTabs */}
              <div className="flex items-center gap-2 border-b border-slate-100 pb-px">
                <button
                  onClick={() => setActiveSubTab('extracted')}
                  className={`pb-2.5 text-xs font-bold px-1 transition relative ${
                    activeSubTab === 'extracted' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  Structured Parameters
                  {activeSubTab === 'extracted' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />}
                </button>
                <button
                  onClick={() => setActiveSubTab('criteria')}
                  className={`pb-2.5 text-xs font-bold px-1 transition relative ${
                    activeSubTab === 'criteria' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  Criteria Arrays ({selectedTrial.inclusionCriteria.length + selectedTrial.exclusionCriteria.length})
                  {activeSubTab === 'criteria' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />}
                </button>
                <button
                  onClick={() => setActiveSubTab('json')}
                  className={`pb-2.5 text-xs font-bold px-1 transition relative flex items-center gap-1 ${
                    activeSubTab === 'json' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <Code className="h-3.5 w-3.5" />
                  JSON Viewer
                  {activeSubTab === 'json' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />}
                </button>
              </div>

              {/* SubTab Content */}
              {activeSubTab === 'extracted' && (
                <div className="space-y-6">
                  {selectedTrial.aiExtraction ? (
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Clinical AI Extraction Parameters</h3>
                        <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1 bg-slate-50 px-2 py-1 rounded border border-slate-100">
                          <Brain className="h-3.5 w-3.5 text-indigo-500" />
                          Simulated LLM Extraction Result
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        
                        {/* 1. Disease & Disease Stage */}
                        <div className="rounded-xl border border-slate-100 p-4 space-y-2 hover:shadow-sm transition">
                          <div className="flex items-center justify-between">
                            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                              <Activity className="h-3.5 w-3.5 text-blue-500" />
                              <span>Disease / Indication</span>
                            </h4>
                            <span className="text-[9px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded">99% Conf</span>
                          </div>
                          <p className="text-xs font-bold text-slate-800">{selectedTrial.aiExtraction.disease}</p>
                          <div className="pt-1.5 border-t border-slate-100/50 mt-1.5">
                            <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Identified Stage</span>
                            <p className="text-xs font-semibold text-slate-600 mt-0.5">{selectedTrial.aiExtraction.diseaseStage}</p>
                          </div>
                        </div>

                        {/* 2. Age & Gender constraints */}
                        <div className="rounded-xl border border-slate-100 p-4 space-y-2 hover:shadow-sm transition">
                          <div className="flex items-center justify-between">
                            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                              <User className="h-3.5 w-3.5 text-purple-500" />
                              <span>Demographics Boundary</span>
                            </h4>
                            <span className="text-[9px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded">100% Conf</span>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div>
                              <span className="text-[9px] text-slate-400 font-bold block">Age Bracket</span>
                              <p className="font-bold text-slate-800 mt-0.5">{selectedTrial.aiExtraction.age}</p>
                            </div>
                            <div>
                              <span className="text-[9px] text-slate-400 font-bold block">Gender Eligibility</span>
                              <p className="font-bold text-slate-800 mt-0.5">{selectedTrial.aiExtraction.gender}</p>
                            </div>
                          </div>
                        </div>

                        {/* 3. Biomarkers & Lab values */}
                        <div className="rounded-xl border border-slate-100 p-4 space-y-2 hover:shadow-sm transition">
                          <div className="flex items-center justify-between">
                            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                              <span>Biomarker Signatures</span>
                            </h4>
                            <span className="text-[9px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded">97% Conf</span>
                          </div>
                          <p className="text-xs font-bold text-slate-800">{selectedTrial.aiExtraction.biomarkers}</p>
                          <div className="pt-1.5 border-t border-slate-100/50 mt-1.5">
                            <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Lab Reference Values</span>
                            <p className="text-xs font-semibold text-slate-600 mt-0.5 leading-normal">{selectedTrial.aiExtraction.labValues}</p>
                          </div>
                        </div>

                        {/* 4. Performance Status & Pregnancy rules */}
                        <div className="rounded-xl border border-slate-100 p-4 space-y-2 hover:shadow-sm transition">
                          <div className="flex items-center justify-between">
                            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                              <Brain className="h-3.5 w-3.5 text-indigo-500" />
                              <span>Functional Parameters</span>
                            </h4>
                            <span className="text-[9px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded">95% Conf</span>
                          </div>
                          <p className="text-xs font-bold text-slate-800">{selectedTrial.aiExtraction.performanceStatus}</p>
                          <div className="pt-1.5 border-t border-slate-100/50 mt-1.5">
                            <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Pregnancy / Breastfeeding Rules</span>
                            <p className="text-xs font-semibold text-rose-700 bg-rose-50/50 px-2 py-0.5 rounded mt-0.5 border border-rose-100/30">{selectedTrial.aiExtraction.pregnancy}</p>
                          </div>
                        </div>

                        {/* 5. Previous Treatments & Organ Function */}
                        <div className="rounded-xl border border-slate-100 p-4 space-y-2 hover:shadow-sm transition md:col-span-2">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                                <span className="h-2 w-2 rounded-full bg-orange-500" />
                                Previous Treatments Exclusion
                              </span>
                              <p className="text-xs font-semibold text-slate-700 bg-slate-50 p-2.5 rounded border border-slate-100 leading-normal">
                                {selectedTrial.aiExtraction.previousTreatments}
                              </p>
                            </div>
                            <div className="space-y-1.5">
                              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                                <Shield className="h-3.5 w-3.5 text-teal-600" />
                                Vital Organ Function Mandates
                              </span>
                              <p className="text-xs font-semibold text-slate-700 bg-slate-50 p-2.5 rounded border border-slate-100 leading-normal">
                                {selectedTrial.aiExtraction.organFunction}
                              </p>
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-10 bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
                      <Brain className="h-8 w-8 text-slate-300 mx-auto mb-2" />
                      <p className="text-xs font-bold text-slate-500">No AI Structured Extraction available</p>
                      <p className="text-[10px] text-slate-400 mt-1 max-w-sm mx-auto font-medium">
                        This is a legacy preloaded record. Try importing one of our dynamic "Protocol Sample Templates" or upload a PDF/DOCX below to trigger real-time AI parameter extraction.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {activeSubTab === 'criteria' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Inclusion Criteria */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-1.5">
                      <CheckCircle className="h-4 w-4" />
                      <span>Inclusion Criteria ({selectedTrial.inclusionCriteria.length})</span>
                    </h3>
                    <ul className="space-y-2 bg-emerald-50/20 rounded-lg p-3.5 border border-emerald-100/50">
                      {selectedTrial.inclusionCriteria.map((criterion, idx) => (
                        <li key={idx} className="text-xs text-slate-600 flex items-start gap-2.5">
                          <span className="text-emerald-600 font-bold mt-0.5 shrink-0">•</span>
                          <span className="leading-relaxed font-semibold">{criterion}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Exclusion Criteria */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-bold text-rose-700 uppercase tracking-wider flex items-center gap-1.5">
                      <XCircle className="h-4 w-4" />
                      <span>Exclusion Criteria ({selectedTrial.exclusionCriteria.length})</span>
                    </h3>
                    <ul className="space-y-2 bg-rose-50/20 rounded-lg p-3.5 border border-rose-100/50">
                      {selectedTrial.exclusionCriteria.map((criterion, idx) => (
                        <li key={idx} className="text-xs text-slate-600 flex items-start gap-2.5">
                          <span className="text-rose-500 font-bold mt-0.5 shrink-0">•</span>
                          <span className="leading-relaxed font-semibold">{criterion}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeSubTab === 'json' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">JSON-Schema Model Output</span>
                    <button
                      onClick={() => copyJsonToClipboard(JSON.stringify(selectedTrial, null, 2))}
                      className="text-[10px] font-bold text-blue-600 hover:text-blue-700 bg-blue-50 px-2 py-1 rounded flex items-center gap-1 transition"
                    >
                      {jsonCopied ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-600" />
                          <span className="text-emerald-600">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy Raw JSON</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="bg-slate-900 text-slate-100 p-4 rounded-xl text-[11px] font-mono leading-relaxed overflow-x-auto max-h-96 shadow-inner border border-slate-800">
                    {JSON.stringify(selectedTrial, null, 2)}
                  </pre>
                </div>
              )}

            </div>
          ) : (
            <div className="rounded-xl bg-white border border-slate-100 shadow-sm p-12 text-center text-slate-400 font-semibold text-xs">
              Select a clinical trial protocol from the registry list to view details.
            </div>
          )}

          {/* Upload Drop Zone / Ingestion Form */}
          <div className="rounded-xl bg-white border border-slate-100 shadow-sm p-6 space-y-6">
            <div>
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Ingest New Clinical Protocol</h3>
              <p className="text-[11px] text-slate-400 font-semibold mt-1">
                Upload formal protocol documents (PDF or DOCX) to trigger our simulated multi-stage AI cognitive extraction pipeline.
              </p>
            </div>

            {isUploading ? (
              <div className="border-2 border-dashed border-blue-200 rounded-xl bg-blue-50/20 p-8 text-center space-y-4">
                <div className="flex justify-center">
                  <Sparkles className="h-10 w-10 text-blue-600 animate-spin" />
                </div>
                <div className="space-y-2 max-w-sm mx-auto">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                    <span>{uploadStep}</span>
                    <span className="text-blue-600">{uploadProgress}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-600 transition-all duration-100" style={{ width: `${uploadProgress}%` }}></div>
                  </div>
                  <p className="text-[10px] text-slate-400 font-semibold leading-relaxed">
                    Parsing structured eligibility clauses, identifying biomaterial boundaries, and creating JSON database records.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                
                {/* Drag and Drop Zone */}
                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-xl p-8 text-center transition ${
                    dragActive 
                      ? 'border-blue-600 bg-blue-50/30' 
                      : 'border-slate-200 bg-slate-50/50 hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="file"
                    id="protocol-file-picker"
                    className="hidden"
                    accept=".pdf,.doc,.docx,.txt"
                    onChange={handleFileInput}
                  />
                  <label htmlFor="protocol-file-picker" className="cursor-pointer space-y-3 block">
                    <div className="flex justify-center">
                      <UploadCloud className="h-10 w-10 text-blue-500" />
                    </div>
                    <div className="text-xs font-bold text-slate-700">
                      Drag and drop protocol <span className="text-blue-600">PDF</span> or <span className="text-blue-600">DOCX</span> files here, or <span className="text-blue-600 hover:underline">browse computer</span>
                    </div>
                    <p className="text-[10px] text-slate-400 font-semibold">
                      Max file size 25MB • Supported formats: PDF, DOCX, TXT
                    </p>
                  </label>
                </div>

                {/* Manual Text Form */}
                <form onSubmit={handleManualSubmit} className="space-y-4 pt-4 border-t border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Alternatively, Paste Protocol Synopsis</span>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Protocol Title</label>
                      <input
                        type="text"
                        placeholder="e.g. Pembrolizumab Combination Study in Colon Adenocarcinoma"
                        value={trialTitle}
                        onChange={(e) => setTrialTitle(e.target.value)}
                        className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 font-medium"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Disease Target</label>
                      <input
                        type="text"
                        placeholder="e.g. Colon Cancer"
                        value={trialCondition}
                        onChange={(e) => setTrialCondition(e.target.value)}
                        className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 font-medium"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Full Criteria Narrative (Include 'Inclusions' and 'Exclusions' headers)</label>
                    <textarea
                      rows={4}
                      placeholder="Paste trial parameters..."
                      value={pastedText}
                      onChange={(e) => setPastedText(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 font-medium font-mono"
                    ></textarea>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={!trialTitle || !pastedText}
                      className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold tracking-wide transition shadow-md disabled:bg-slate-100 disabled:text-slate-400 disabled:shadow-none flex items-center gap-1.5"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Parse Pasted Protocol</span>
                    </button>
                  </div>

                </form>

              </div>
            )}

            {uploadStatus === 'success' && (
              <div className="flex items-center gap-2.5 rounded-lg bg-emerald-50 border border-emerald-200 p-3 text-emerald-800 text-xs font-semibold">
                <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600 shrink-0" />
                <span>Protocol document parsed successfully! The AI extraction results are loaded above and recorded in state.</span>
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}
