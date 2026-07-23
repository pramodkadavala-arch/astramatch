/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Search, 
  UploadCloud, 
  Plus, 
  Trash2, 
  Sparkles, 
  Calendar, 
  Activity, 
  Heart, 
  Clipboard,
  ShieldAlert,
  FolderHeart,
  CheckCircle2,
  ListFilter,
  Dna,
  Clock,
  Download,
  Info,
  Thermometer,
  Gauge,
  HeartCrack,
  FileText
} from 'lucide-react';
import { PatientRecord, LabResult } from '../../types';

interface PatientsScreenProps {
  patients: PatientRecord[];
  onAddPatient: (patient: PatientRecord) => void;
  onDeletePatient: (id: string) => void;
}

export default function PatientsScreen({ patients, onAddPatient, onDeletePatient }: PatientsScreenProps) {
  const [selectedPatientId, setSelectedPatientId] = useState<string>(patients[0]?.id || '');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Ingestion and animation states
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStep, setUploadStep] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [ehrInput, setEhrInput] = useState('');
  const [patientName, setPatientName] = useState('');
  const [patientAge, setPatientAge] = useState<number | ''>('');
  const [patientGender, setPatientGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'success'>('idle');
  const [notification, setNotification] = useState<string | null>(null);

  // Auto-dismiss notification after 5s
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const selectedPatient = patients.find(p => p.id === selectedPatientId);

  // Drag-and-drop handlers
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
      const isAllowed = file.name.endsWith('.pdf') || file.name.endsWith('.txt') || file.name.endsWith('.doc') || file.name.endsWith('.docx');
      if (isAllowed) {
        triggerSimulatedUpload(file.name, 'EHR', Math.round(file.size / 1024) || 24);
      } else {
        alert('Invalid file type. Please upload a PDF, TXT or DOCX document.');
      }
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      triggerSimulatedUpload(file.name, 'EHR', Math.round(file.size / 1024) || 45);
    }
  };

  // Trigger simulated progression for EHR parsing
  const triggerSimulatedUpload = (fileName: string, docType: string, fileSizeKb: number, preconfiguredId?: 'jenkins' | 'pendelton' | 'thorne') => {
    setIsUploading(true);
    setUploadProgress(0);
    setUploadStep('Reading EHR Transcription...');
    setUploadStatus('idle');

    const interval = setInterval(() => {
      setUploadProgress(prev => {
        const next = prev + 5;
        if (next < 25) {
          setUploadStep('De-identifying Patient Demographics (HIPAA compliance)...');
        } else if (next < 50) {
          setUploadStep('Extracting Medication Profiles & Diagnoses...');
        } else if (next < 75) {
          setUploadStep('Parsing Biomarker Results & Vital Signs...');
        } else if (next < 95) {
          setUploadStep('Synthesizing Clinical Event Timeline...');
        } else if (next >= 100) {
          clearInterval(interval);
          finalizeEhrIngestion(fileName, docType, preconfiguredId);
        }
        return next;
      });
    }, 100);
  };

  const finalizeEhrIngestion = (fileName: string, docType: string, preconfiguredId?: 'jenkins' | 'pendelton' | 'thorne') => {
    setIsUploading(false);
    setUploadStatus('success');
    
    let newPatient: PatientRecord;

    if (preconfiguredId === 'jenkins' || fileName.toLowerCase().includes('sarah') || fileName.toLowerCase().includes('jenkins')) {
      newPatient = {
        id: `patient-sar-${Date.now()}`,
        name: 'Sarah Jenkins',
        age: 62,
        gender: 'Female',
        condition: 'Non-Small Cell Lung Cancer (NSCLC)',
        dateOfBirth: '1964-03-24',
        ehrText: `PATIENT CLINICAL SUMMARY NOTES\nDocument: ${fileName}\nSubject is a 62-year-old female presenting with progressive dry cough and exertion-limiting dyspnea. Biopsy confirms Stage IV Lung Adenocarcinoma. PD-L1 TPS is measured at 45% (High). Normal renal profile with calculated eGFR of 68 mL/min. ECOG Performance Status is 1. Undergoing initial clinical evaluation.`,
        diagnoses: ['Stage IV Lung Adenocarcinoma', 'Dyspnea on Exertion', 'Osteoarthritis of Knees'],
        medications: ['Acetaminophen 500mg PO PRN', 'Albuterol Inhaler 2 puffs QID PRN'],
        allergies: ['Penicillin (causes severe hives)'],
        medicalHistory: [
          'Mild osteoarthritis (controlled with acetaminophen)',
          'Osteoporosis (on vitamin D supplements)',
          'Former light smoker (quit 15 years ago, 5 pack-years)'
        ],
        labResults: [
          { name: 'PD-L1 Expression (TPS)', value: '45% (High)', date: '2026-06-15' },
          { name: 'EGFR Mutation Analysis', value: 'Wild-Type (Negative)', date: '2026-06-18' },
          { name: 'ALK Gene Rearrangement', value: 'Negative', date: '2026-06-18' },
          { name: 'eGFR (Kidney Filtration)', value: '68 mL/min/1.73m2', date: '2026-07-10' },
          { name: 'AST / ALT (Liver Enzymes)', value: '28 U/L / 32 U/L (Normal)', date: '2026-07-10' }
        ],
        vitalSigns: {
          bloodPressure: '122/78 mmHg',
          heartRate: '72 bpm',
          temperature: '98.4 °F',
          respiratoryRate: '16 breaths/min',
          oxygenSaturation: '98% on Room Air'
        },
        timeline: [
          { date: '2026-05-10', event: 'Symptom Onset', description: 'Patient reports progressive dry cough and mild dyspnea during routine walks', type: 'diagnosis' },
          { date: '2026-05-24', event: 'Chest CT Scan', description: 'Discovered a 4.2 cm solid spidery mass in the right upper lobe with hilar lymph node swelling', type: 'lab' },
          { date: '2026-06-15', event: 'Biopsy Confirmation', description: 'Core needle biopsy under CT guidance confirms Lung Adenocarcinoma, Stage IV', type: 'diagnosis' },
          { date: '2026-06-18', event: 'Genetic Sequencing', description: 'Identified EGFR wild-type, ALK-negative, ROS1-negative, and high PD-L1 expression (45%)', type: 'lab' },
          { date: '2026-07-10', event: 'Clinical Trial Consultation', description: 'Referred to clinical trials unit for immunotherapy protocol matching due to high PD-L1 status', type: 'treatment' }
        ],
        uploadMeta: {
          documentType: 'Clinical Notes',
          documentName: fileName,
          documentSize: '154 KB',
          uploadDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
          confidenceScore: 98
        }
      };
    } else if (preconfiguredId === 'pendelton' || fileName.toLowerCase().includes('arthur') || fileName.toLowerCase().includes('pendelton')) {
      newPatient = {
        id: `patient-art-${Date.now()}`,
        name: 'Arthur Pendelton',
        age: 74,
        gender: 'Male',
        condition: 'Chronic Heart Failure (HFpEF)',
        dateOfBirth: '1952-08-11',
        ehrText: `HOSPITAL DISCHARGE SUMMARY REPORT\nDocument: ${fileName}\n74-year-old male with chronic heart failure NYHA Class II. Echocardiogram reveals LVEF of 48% (Preserved Ejection Fraction) with left ventricular wall thickening (1.3 cm) and moderate left atrial enlargement. Creatinine panel reveals stable eGFR at 45 mL/min. No previous coronary arterial grafts or acute infarctions.`,
        diagnoses: ['Chronic Heart Failure (HFpEF)', 'Left Ventricular Hypertrophy', 'Essential Stage II Hypertension'],
        medications: ['Lisinopril 10mg PO Daily', 'Furosemide 20mg PO Daily', 'Atorvastatin 20mg PO Nightly'],
        allergies: ['No known drug allergies'],
        medicalHistory: [
          'Essential hypertension diagnosed in 2018',
          'Left ventricular septal thickening (1.3 cm)',
          'Gastroesophageal Reflux Disease (GERD)'
        ],
        labResults: [
          { name: 'Left Ventricular Ejection Fraction (LVEF)', value: '48% (Preserved)', date: '2026-05-14' },
          { name: 'NT-proBNP Biomarker', value: '850 pg/mL (Elevated)', date: '2026-07-12' },
          { name: 'eGFR (Kidney Filtration)', value: '45 mL/min/1.73m2', date: '2026-07-12' },
          { name: 'HbA1c (Glycated Hemoglobin)', value: '5.8% (Normal)', date: '2026-07-12' }
        ],
        vitalSigns: {
          bloodPressure: '128/72 mmHg',
          heartRate: '68 bpm',
          temperature: '97.9 °F',
          respiratoryRate: '14 breaths/min',
          oxygenSaturation: '96% on Room Air'
        },
        timeline: [
          { date: '2025-09-12', event: 'Hypertension Diagnosis', description: 'Diagnosed with Stage 1 systemic hypertension during outpatient visit', type: 'diagnosis' },
          { date: '2026-05-14', event: 'Echocardiogram Panel', description: 'Confirmed preserved LVEF of 48% with severe diastolic dysfunction and left atrial enlargement', type: 'lab' },
          { date: '2026-07-12', event: 'HFpEF Categorization', description: 'Patient symptoms classified as NYHA Class II Chronic Heart Failure with NT-proBNP of 850 pg/mL', type: 'diagnosis' }
        ],
        uploadMeta: {
          documentType: 'Discharge Summary',
          documentName: fileName,
          documentSize: '242 KB',
          uploadDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
          confidenceScore: 97
        }
      };
    } else if (preconfiguredId === 'thorne' || fileName.toLowerCase().includes('marcus') || fileName.toLowerCase().includes('thorne')) {
      newPatient = {
        id: `patient-mar-${Date.now()}`,
        name: 'Marcus Thorne',
        age: 69,
        gender: 'Male',
        condition: 'Castrate-Resistant Prostate Cancer',
        dateOfBirth: '1957-04-18',
        ehrText: `PATHOLOGY & BIOCHEMISTRY REPORT\nDocument: ${fileName}\n69-year-old male presenting with biochemical disease recurrence following surgical orchiectomy. Gleason Score 4+4=8. PSA has elevated to 34.5 ng/mL despite therapeutic castrate levels of testosterone (< 12 ng/dL). Patient reports stable bone scan showing limited osteoblastic focus in left pelvis. Kidney eGFR reports at 52 mL/min.`,
        diagnoses: ['Metastatic Castrate-Resistant Prostate Cancer (mCRPC)', 'Stage 3a Chronic Kidney Disease'],
        medications: ['Abiraterone acetate 1000mg Daily', 'Prednisone 5mg PO BID', 'Rosuvastatin 10mg Daily'],
        allergies: ['Sulfa Drugs (causes severe skin rashes)'],
        medicalHistory: [
          'Prostate adenocarcinoma diagnosed in 2023 (Gleason 8)',
          'Surgical bilateral orchiectomy in Nov 2024',
          'Mild hyperlipidemia on lipid-lowering therapy'
        ],
        labResults: [
          { name: 'PSA (Prostate Specific Antigen)', value: '34.5 ng/mL (High)', date: '2026-07-08' },
          { name: 'Serum Testosterone', value: '< 12 ng/dL (Castrate level)', date: '2026-07-08' },
          { name: 'eGFR (Kidney Filtration)', value: '52 mL/min/1.73m2', date: '2026-07-08' },
          { name: 'Serum Calcium', value: '9.4 mg/dL (Normal)', date: '2026-07-08' }
        ],
        vitalSigns: {
          bloodPressure: '135/82 mmHg',
          heartRate: '74 bpm',
          temperature: '98.6 °F',
          respiratoryRate: '15 breaths/min',
          oxygenSaturation: '99% on Room Air'
        },
        timeline: [
          { date: '2023-04-18', event: 'Primary Diagnosis', description: 'Biopsy confirms high-grade prostate adenocarcinoma, Gleason Score 8', type: 'diagnosis' },
          { date: '2024-11-02', event: 'Bilateral Orchiectomy', description: 'Surgical castration performed to initiate androgen deprivation therapy (ADT)', type: 'treatment' },
          { date: '2026-03-14', event: 'Biochemical Progression', description: 'PSA rising rapidly from 1.2 to 14.8 ng/mL, bone scan indicates minor metastasis in pelvis', type: 'diagnosis' },
          { date: '2026-07-08', event: 'Castrate-Resistance Confirmed', description: 'PSA rises to 34.5 ng/mL despite castrate levels of testosterone, indicating advanced mCRPC', type: 'treatment' }
        ],
        uploadMeta: {
          documentType: 'Pathology Report',
          documentName: fileName,
          documentSize: '198 KB',
          uploadDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
          confidenceScore: 96
        }
      };
    } else {
      // Generic Patient Extraction
      newPatient = {
        id: `patient-gen-${Date.now()}`,
        name: patientName || 'Thomas Vance',
        age: Number(patientAge) || 54,
        gender: patientGender,
        condition: 'Clinical Ingestion Profile',
        dateOfBirth: new Date(2026 - (Number(patientAge) || 54), 0, 1).toISOString().split('T')[0],
        ehrText: ehrInput || 'Pasted unstructured patient clinical parameters.',
        diagnoses: ['Auto-extracted Indication Profile'],
        medications: ['Baseline Prophylactic Therapy'],
        allergies: ['No declared medication sensitivities'],
        medicalHistory: ['Clinical consultation cohort group', 'No severe historic organ failure'],
        labResults: [
          { name: 'eGFR (Kidney Filtration)', value: '62 mL/min/1.73m2', date: '2026-07-15' },
          { name: 'AST / ALT (Liver Panel)', value: '25 U/L / 28 U/L (Normal)', date: '2026-07-15' }
        ],
        vitalSigns: {
          bloodPressure: '120/80 mmHg',
          heartRate: '72 bpm',
          temperature: '98.2 °F',
          respiratoryRate: '16 breaths/min',
          oxygenSaturation: '98% on Room Air'
        },
        timeline: [
          { date: '2026-07-15', event: 'EHR Ingestion', description: 'Clinical record ingested via AI parsing interface', type: 'admission' }
        ],
        uploadMeta: {
          documentType: 'EHR',
          documentName: fileName,
          documentSize: '45 KB',
          uploadDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
          confidenceScore: 92
        }
      };
    }

    onAddPatient(newPatient);
    setSelectedPatientId(newPatient.id);
    setNotification(`Successfully ingested EHR! Loaded "${newPatient.name}" with ${newPatient.uploadMeta?.confidenceScore}% extraction confidence.`);
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName || !ehrInput || !patientAge) return;

    triggerSimulatedUpload('Manual_Direct_EHR_Entry.txt', 'EHR', 12);
    setPatientName('');
    setPatientAge('');
    setEhrInput('');
  };

  // Filter based on search query
  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.condition.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-12" id="patients-screen-root">
      
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-6 right-6 z-50 bg-indigo-600 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-slide-in text-xs font-semibold border border-indigo-500">
          <CheckCircle2 className="h-5 w-5 text-white shrink-0" />
          <span>{notification}</span>
          <button onClick={() => setNotification(null)} className="text-indigo-200 hover:text-white ml-2 text-sm font-bold">×</button>
        </div>
      )}

      {/* Header section */}
      <div>
        <h1 className="text-xl font-bold text-slate-800">EHR Patient Records</h1>
        <p className="text-xs text-slate-500 font-semibold mt-1">
          Ingest unstructured EHR transcripts, manage patient registries, and review parsed medical metrics
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Patients List & Sample Records */}
        <div className="space-y-6">
          
          {/* Registry Card */}
          <div className="rounded-xl bg-white border border-slate-100 p-4 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <Users className="h-4 w-4 text-blue-600" />
              <span>Patient Registry ({patients.length})</span>
            </h3>
            
            <div className="relative">
              <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
                <Search className="h-4 w-4" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, diagnosis, EHR ID..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-4 text-xs focus:border-indigo-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-600 transition font-medium"
              />
            </div>

            <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
              {filteredPatients.length > 0 ? (
                filteredPatients.map((patient) => {
                  const isSelected = patient.id === selectedPatientId;
                  return (
                    <div
                      key={patient.id}
                      onClick={() => setSelectedPatientId(patient.id)}
                      className={`p-3 rounded-lg border cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-indigo-50/40 border-indigo-300 shadow-sm'
                          : 'bg-white border-slate-100 hover:border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-800">{patient.name}</span>
                        <span className="text-[9px] text-slate-400 font-bold">ID: {patient.id}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-1 text-[10px] text-slate-500 font-semibold">
                        <span>{patient.gender}</span>
                        <span>•</span>
                        <span>{patient.age} years old</span>
                      </div>
                      <p className="text-[10px] text-slate-400 font-semibold mt-1 truncate">
                        Primary: {patient.condition}
                      </p>
                      {patient.uploadMeta && (
                        <div className="mt-2 flex items-center gap-1 text-[9px] text-indigo-600 font-bold">
                          <Sparkles className="h-3 w-3" />
                          <span>AI Structured ({patient.uploadMeta.confidenceScore}% confidence)</span>
                        </div>
                      )}
                    </div>
                  )
                })
              ) : (
                <div className="text-center py-6 text-slate-400 text-xs font-semibold">
                  No patients found
                </div>
              )}
            </div>
          </div>

          {/* Sample Patient Templates section */}
          <div className="rounded-xl bg-white border border-slate-100 p-5 shadow-sm space-y-4">
            <div>
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <FolderHeart className="h-4 w-4 text-rose-500" />
                <span>Patient Sample Charts</span>
              </h3>
              <p className="text-[10px] text-slate-400 font-semibold mt-1">
                Click a simulated medical file to trigger progressive clinical parsing and load structured timeline, vitals, and diagnoses.
              </p>
            </div>

            <div className="space-y-2.5">
              
              {/* Sample 1: Sarah Jenkins */}
              <div 
                onClick={() => {
                  if (!isUploading) {
                    triggerSimulatedUpload('sarah_jenkins_oncology_notes.txt', 'Clinical Notes', 154, 'jenkins');
                  }
                }}
                className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-indigo-200 bg-slate-50/50 hover:bg-indigo-50/10 cursor-pointer transition"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="p-2 bg-red-50 text-red-600 rounded-lg shrink-0">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-700 truncate">sarah_jenkins_oncology_notes.txt</p>
                    <p className="text-[9px] text-slate-400 font-bold mt-0.5">Clinical Notes • 154 KB • Oncology Patient</p>
                  </div>
                </div>
                <Download className="h-4 w-4 text-slate-400 hover:text-indigo-600 shrink-0 ml-1" />
              </div>

              {/* Sample 2: Arthur Pendelton */}
              <div 
                onClick={() => {
                  if (!isUploading) {
                    triggerSimulatedUpload('arthur_pendelton_discharge.pdf', 'Discharge Summary', 242, 'pendelton');
                  }
                }}
                className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-indigo-200 bg-slate-50/50 hover:bg-indigo-50/10 cursor-pointer transition"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg shrink-0">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-700 truncate">arthur_pendelton_discharge.pdf</p>
                    <p className="text-[9px] text-slate-400 font-bold mt-0.5">Discharge Summary • 242 KB • Cardiology Case</p>
                  </div>
                </div>
                <Download className="h-4 w-4 text-slate-400 hover:text-indigo-600 shrink-0 ml-1" />
              </div>

              {/* Sample 3: Marcus Thorne */}
              <div 
                onClick={() => {
                  if (!isUploading) {
                    triggerSimulatedUpload('marcus_thorne_pathology_report.pdf', 'Pathology Report', 198, 'thorne');
                  }
                }}
                className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-indigo-200 bg-slate-50/50 hover:bg-indigo-50/10 cursor-pointer transition"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="p-2 bg-purple-50 text-purple-600 rounded-lg shrink-0">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-700 truncate">marcus_thorne_pathology_report.pdf</p>
                    <p className="text-[9px] text-slate-400 font-bold mt-0.5">Pathology Report • 198 KB • Prostate Tumor</p>
                  </div>
                </div>
                <Download className="h-4 w-4 text-slate-400 hover:text-indigo-600 shrink-0 ml-1" />
              </div>

            </div>
          </div>

        </div>

        {/* Right 2 columns: Patient Details display */}
        <div className="lg:col-span-2 space-y-6">
          
          {selectedPatient ? (
            <div className="rounded-xl bg-white border border-slate-100 shadow-sm p-6 space-y-6">
              
              {/* Header and Basic Metadata */}
              <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-bold text-slate-800">{selectedPatient.name}</h2>
                    <span className="text-[9px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full font-bold border border-indigo-100">
                      ID: {selectedPatient.id}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-semibold mt-1">
                    DOB: <strong className="text-slate-700">{selectedPatient.dateOfBirth || 'N/A'}</strong> • Gender: <strong className="text-slate-700">{selectedPatient.gender}</strong> • Age: <strong className="text-slate-700">{selectedPatient.age} yrs</strong>
                  </p>
                </div>
                
                {/* Upload Meta block */}
                {selectedPatient.uploadMeta && (
                  <div className="text-right text-[10px] text-slate-400 font-bold shrink-0">
                    <p className="text-slate-700 flex items-center justify-end gap-1 font-bold">
                      <Sparkles className="h-3 w-3 text-indigo-500 animate-pulse" />
                      {selectedPatient.uploadMeta.documentType} Ingested
                    </p>
                    <p className="mt-0.5 font-semibold text-slate-400">{selectedPatient.uploadMeta.documentName} ({selectedPatient.uploadMeta.documentSize})</p>
                  </div>
                )}

                {patients.length > 4 && (
                  <button
                    onClick={() => {
                      onDeletePatient(selectedPatient.id);
                      setSelectedPatientId(patients[0]?.id || '');
                    }}
                    className="p-1.5 rounded-lg border border-slate-100 text-red-500 hover:bg-red-50 transition shrink-0 ml-4"
                    title="Remove Patient Record"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Patient Profile Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Diagnoses */}
                <div className="space-y-2">
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Activity className="h-3.5 w-3.5 text-blue-500" />
                    <span>Structured Diagnoses</span>
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedPatient.diagnoses.map((d, i) => (
                      <span key={i} className="text-[10px] font-bold bg-blue-50 text-blue-800 px-2.5 py-1 rounded-md border border-blue-100/50">
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Medications */}
                <div className="space-y-2">
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Heart className="h-3.5 w-3.5 text-rose-500" />
                    <span>Active Medications</span>
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedPatient.medications.map((m, i) => (
                      <span key={i} className="text-[10px] font-bold bg-rose-50/50 text-rose-800 px-2.5 py-1 rounded-md border border-rose-100/50">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Allergies */}
                <div className="space-y-2">
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <ShieldAlert className="h-3.5 w-3.5 text-amber-500" />
                    <span>Known Allergies</span>
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedPatient.allergies.map((a, i) => (
                      <span key={i} className="text-[10px] font-bold bg-amber-50 text-amber-800 px-2.5 py-1 rounded-md border border-amber-100/50">
                        {a}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Medical History section */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Clipboard className="h-3.5 w-3.5 text-indigo-500" />
                  <span>Medical History</span>
                </h4>
                {selectedPatient.medicalHistory ? (
                  <ul className="space-y-1.5">
                    {selectedPatient.medicalHistory.map((history, idx) => (
                      <li key={idx} className="text-xs text-slate-600 flex items-start gap-2 font-semibold">
                        <span className="text-indigo-500 font-bold mt-0.5">•</span>
                        <span>{history}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                    Patient has history of <strong className="text-slate-700">{selectedPatient.condition}</strong>. Additional detailed medical history tags are compiled dynamically for custom uploads.
                  </p>
                )}
              </div>

              {/* Vital Signs Grid */}
              <div className="space-y-2.5 pt-2 border-t border-slate-100">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Gauge className="h-3.5 w-3.5 text-orange-500" />
                  <span>Clinical Vital Signs</span>
                </h4>
                
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5 text-xs">
                  {selectedPatient.vitalSigns ? (
                    <>
                      <div className="bg-slate-50 border border-slate-100 p-2.5 rounded-xl space-y-1">
                        <span className="text-[9px] text-slate-400 font-bold uppercase">Blood Pressure</span>
                        <p className="font-bold text-slate-800 text-xs">{selectedPatient.vitalSigns.bloodPressure}</p>
                      </div>
                      <div className="bg-slate-50 border border-slate-100 p-2.5 rounded-xl space-y-1">
                        <span className="text-[9px] text-slate-400 font-bold uppercase">Heart Rate</span>
                        <p className="font-bold text-slate-800 text-xs">{selectedPatient.vitalSigns.heartRate}</p>
                      </div>
                      <div className="bg-slate-50 border border-slate-100 p-2.5 rounded-xl space-y-1">
                        <span className="text-[9px] text-slate-400 font-bold uppercase">Temperature</span>
                        <p className="font-bold text-slate-800 text-xs">{selectedPatient.vitalSigns.temperature}</p>
                      </div>
                      <div className="bg-slate-50 border border-slate-100 p-2.5 rounded-xl space-y-1">
                        <span className="text-[9px] text-slate-400 font-bold uppercase">Resp. Rate</span>
                        <p className="font-bold text-slate-800 text-xs">{selectedPatient.vitalSigns.respiratoryRate}</p>
                      </div>
                      <div className="bg-slate-50 border border-slate-100 p-2.5 rounded-xl space-y-1 col-span-2 sm:col-span-1">
                        <span className="text-[9px] text-slate-400 font-bold uppercase">O₂ Saturation</span>
                        <p className="font-bold text-indigo-600 text-xs">{selectedPatient.vitalSigns.oxygenSaturation}</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="bg-slate-50 border border-slate-100 p-2.5 rounded-xl space-y-1">
                        <span className="text-[9px] text-slate-400 font-bold uppercase">Blood Pressure</span>
                        <p className="font-bold text-slate-700 text-xs">120/80 mmHg</p>
                      </div>
                      <div className="bg-slate-50 border border-slate-100 p-2.5 rounded-xl space-y-1">
                        <span className="text-[9px] text-slate-400 font-bold uppercase">Heart Rate</span>
                        <p className="font-bold text-slate-700 text-xs">72 bpm</p>
                      </div>
                      <div className="bg-slate-50 border border-slate-100 p-2.5 rounded-xl space-y-1">
                        <span className="text-[9px] text-slate-400 font-bold uppercase">Temperature</span>
                        <p className="font-bold text-slate-700 text-xs">98.2 °F</p>
                      </div>
                      <div className="bg-slate-50 border border-slate-100 p-2.5 rounded-xl space-y-1">
                        <span className="text-[9px] text-slate-400 font-bold uppercase">Resp. Rate</span>
                        <p className="font-bold text-slate-700 text-xs">16 breaths/m</p>
                      </div>
                      <div className="bg-slate-50 border border-slate-100 p-2.5 rounded-xl space-y-1 col-span-2 sm:col-span-1">
                        <span className="text-[9px] text-slate-400 font-bold uppercase">O₂ Saturation</span>
                        <p className="font-bold text-indigo-500 text-xs">98% Room Air</p>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Lab Results Table */}
              <div className="space-y-2.5 pt-2 border-t border-slate-100">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <FolderHeart className="h-3.5 w-3.5 text-indigo-500" />
                  <span>Extracted Lab Values & Biomarkers</span>
                </h4>
                <div className="overflow-x-auto rounded-xl border border-slate-100">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-[9px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100">
                        <th className="p-2.5 pl-3">Lab Analyte Name</th>
                        <th className="p-2.5">Extracted Result Value</th>
                        <th className="p-2.5 pr-3">Collection Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs font-semibold">
                      {selectedPatient.labResults.map((l, i) => (
                        <tr key={i} className="hover:bg-slate-50/30">
                          <td className="p-2.5 pl-3 text-slate-700">{l.name}</td>
                          <td className="p-2.5 text-blue-600 font-bold">{l.value}</td>
                          <td className="p-2.5 pr-3 text-slate-400 font-medium">{l.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Clinical Timeline */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Clinical Patient Timeline</span>
                </h4>

                <div className="relative pl-6 border-l border-slate-200 ml-3 space-y-4 pt-1">
                  {selectedPatient.timeline ? (
                    selectedPatient.timeline.map((event, i) => (
                      <div key={i} className="relative">
                        {/* Bullet indicators */}
                        <span className={`absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 border-white ring-2 ${
                          event.type === 'diagnosis' ? 'bg-blue-500 ring-blue-100' :
                          event.type === 'treatment' ? 'bg-rose-500 ring-rose-100' :
                          event.type === 'lab' ? 'bg-amber-500 ring-amber-100' : 'bg-slate-500 ring-slate-100'
                        }`} />
                        <div className="text-xs">
                          <span className="text-[9px] font-bold text-slate-400">{event.date}</span>
                          <h5 className="font-bold text-slate-800 mt-0.5">{event.event}</h5>
                          <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed font-semibold">{event.description}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="relative">
                      <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-blue-500 ring-2 ring-blue-100 border-2 border-white" />
                      <div className="text-xs">
                        <span className="text-[9px] font-bold text-slate-400">Recent</span>
                        <h5 className="font-bold text-slate-800 mt-0.5">Primary Clinical Registry Admission</h5>
                        <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed font-semibold">
                          Patient is recorded with progressive condition: <strong className="text-slate-700">{selectedPatient.condition}</strong>. Upload a complete custom PDF/TXT record below to view automated chronological events mapping.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Raw EHR Transcript Section */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Clipboard className="h-3.5 w-3.5 text-slate-400" />
                  <span>Raw EHR Transcript Narrative</span>
                </h4>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/60 max-h-40 overflow-y-auto text-xs text-slate-600 leading-relaxed font-mono whitespace-pre-wrap">
                  {selectedPatient.ehrText}
                </div>
              </div>

            </div>
          ) : (
            <div className="rounded-xl bg-white border border-slate-100 shadow-sm p-8 text-center text-slate-400 font-semibold text-xs">
              Select a patient EHR record to view details.
            </div>
          )}

          {/* Import / Ingestion Module form */}
          <div className="rounded-xl bg-white border border-slate-100 shadow-sm p-6 space-y-6">
            <div>
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Ingest New Patient Clinical Chart</h3>
              <p className="text-[11px] text-slate-400 font-semibold mt-1">
                Upload unstructured clinical summaries, pathology reports, or discharge PDF documents to test our dynamic multi-step entity-extraction engine.
              </p>
            </div>

            {isUploading ? (
              <div className="border-2 border-dashed border-indigo-200 rounded-xl bg-indigo-50/20 p-8 text-center space-y-4">
                <div className="flex justify-center">
                  <Sparkles className="h-10 w-10 text-indigo-600 animate-spin" />
                </div>
                <div className="space-y-2 max-w-sm mx-auto">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                    <span>{uploadStep}</span>
                    <span className="text-indigo-600">{uploadProgress}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-600 transition-all duration-100" style={{ width: `${uploadProgress}%` }}></div>
                  </div>
                  <p className="text-[10px] text-slate-400 font-semibold leading-relaxed">
                    Dissecting clinical paragraphs to identify medication dosages, vital sign boundaries, and clinical dates.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                
                {/* Drag-and-drop Area */}
                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-xl p-8 text-center transition ${
                    dragActive 
                      ? 'border-indigo-600 bg-indigo-50/30' 
                      : 'border-slate-200 bg-slate-50/50 hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="file"
                    id="patient-file-picker"
                    className="hidden"
                    accept=".pdf,.txt,.doc,.docx"
                    onChange={handleFileInput}
                  />
                  <label htmlFor="patient-file-picker" className="cursor-pointer space-y-3 block">
                    <div className="flex justify-center">
                      <UploadCloud className="h-10 w-10 text-slate-400" />
                    </div>
                    <div className="text-xs font-bold text-slate-700">
                      Drag and drop clinical <span className="text-indigo-600">PDF</span>, <span className="text-indigo-600">TXT</span>, or <span className="text-indigo-600">DOCX</span> files here, or <span className="text-indigo-600 hover:underline">browse files</span>
                    </div>
                    <p className="text-[10px] text-slate-400 font-semibold">
                      Supports discharge summaries, pathology logs, or lab transcripts up to 25MB
                    </p>
                  </label>
                </div>

                {/* Manual Form */}
                <form onSubmit={handleManualSubmit} className="space-y-4 pt-4 border-t border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-semibold">Or, Key-in Manual Patient Narrative</span>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Patient Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Thomas Vance"
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs focus:border-indigo-600 focus:outline-none font-semibold text-slate-800"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Age</label>
                      <input
                        type="number"
                        placeholder="e.g. 54"
                        value={patientAge}
                        onChange={(e) => setPatientAge(e.target.value !== '' ? Number(e.target.value) : '')}
                        className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs focus:border-indigo-600 focus:outline-none font-semibold text-slate-800"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Gender</label>
                      <select
                        value={patientGender}
                        onChange={(e) => setPatientGender(e.target.value as any)}
                        className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs focus:border-indigo-600 focus:outline-none bg-white font-semibold text-slate-800"
                      >
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Hospital Clinical Transcript / EHR Narrative</label>
                    <textarea
                      rows={4}
                      placeholder="Paste unstructured notes, pathology results, or clinical discharges..."
                      value={ehrInput}
                      onChange={(e) => setEhrInput(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs focus:border-indigo-600 focus:outline-none font-semibold text-slate-700 font-mono"
                    ></textarea>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={!patientName || !ehrInput || !patientAge}
                      className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold tracking-wide transition shadow-md disabled:bg-slate-100 disabled:text-slate-400 disabled:shadow-none flex items-center gap-1.5"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Parse and Save EHR</span>
                    </button>
                  </div>

                </form>

              </div>
            )}

            {uploadStatus === 'success' && (
              <div className="flex items-center gap-2.5 rounded-lg bg-emerald-50 border border-emerald-200 p-3 text-emerald-800 text-xs font-semibold">
                <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600 shrink-0" />
                <span>Patient EHR ingested successfully! Click patient record above to view structured metrics, vital signs and timeline.</span>
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}
