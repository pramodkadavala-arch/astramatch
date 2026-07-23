/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend
} from 'recharts';
import {
  TrendingUp,
  TrendingDown,
  Clock,
  Zap,
  Activity,
  Award,
  ShieldAlert,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Users,
  Cpu,
  BrainCircuit,
  FileText,
  AlertTriangle,
  ChevronRight,
  Database,
  Search,
  Filter,
  ArrowRight,
  Sparkles,
  RefreshCcw,
  BookOpen,
  Calendar
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MatchResult, ClinicalTrial, PatientRecord } from '../../types';

interface AnalyticsScreenProps {
  matches: MatchResult[];
  trials: ClinicalTrial[];
  patients: PatientRecord[];
}

export default function AnalyticsScreen({ matches, trials, patients }: AnalyticsScreenProps) {
  const [activeSubTab, setActiveSubTab] = useState<'insights' | 'simulator'>('insights');
  const [selectedSimPatient, setSelectedSimPatient] = useState<'A' | 'B' | 'C'>('A');
  const [animationHovered, setAnimationHovered] = useState<boolean>(false);

  // ====================================================================
  // 1. DATA PREPARATION FOR STATIC CHARTS
  // ====================================================================

  // Monthly Trial Throughput Data (Bar Chart)
  const monthlyThroughputData = [
    { month: 'Jan', manual: 12, ai: 180 },
    { month: 'Feb', manual: 15, ai: 240 },
    { month: 'Mar', manual: 14, ai: 310 },
    { month: 'Apr', manual: 18, ai: 390 },
    { month: 'May', manual: 22, ai: 480 },
    { month: 'Jun', manual: 25, ai: 550 }
  ];

  // Cumulative Recruitment Speed (Line Chart)
  const recruitmentSpeedData = [
    { month: 'Wk 1', baseline: 10, optimized: 15 },
    { month: 'Wk 2', baseline: 18, optimized: 32 },
    { month: 'Wk 3', baseline: 25, optimized: 58 },
    { month: 'Wk 4', baseline: 32, optimized: 95 },
    { month: 'Wk 5', baseline: 41, optimized: 130 },
    { month: 'Wk 6', baseline: 48, optimized: 175 }
  ];

  // Pathological Distribution (Pie Chart)
  const stagingDistributionData = [
    { name: 'Eligible (Validated)', value: 45, color: '#10B981' },
    { name: 'Ineligible (Fails Criteria)', value: 35, color: '#EF4444' },
    { name: 'Requires Tests / Pending', value: 20, color: '#F59E0B' }
  ];

  // Criteria Match Conflict Heatmap (Grid Data)
  const heatmapData = [
    { label: 'Renal / eGFR Limit', intensity: 85, code: 'eGFR' },
    { label: 'Molecular Mutation', intensity: 65, code: 'EGFR' },
    { label: 'ECOG Status', intensity: 45, code: 'ECOG' },
    { label: 'Concomitant Drugs', intensity: 30, code: 'DRUG' },
    { label: 'Hepatic Clearance', intensity: 20, code: 'LIV' },
    { label: 'Cardiac LVEF Limit', intensity: 50, code: 'LVEF' }
  ];

  // ====================================================================
  // 2. INTERACTIVE DEMO SIMULATOR STATE DATA (PATIENTS A, B, C)
  // ====================================================================

  const simPatients = {
    A: {
      id: 'patient-sim-a',
      name: 'Sarah Jenkins',
      age: 62,
      gender: 'Female',
      condition: 'Non-Small Cell Lung Cancer (NSCLC)',
      status: 'eligible' as const,
      score: 98,
      missingCount: 0,
      inclusionsMet: '6 / 6',
      exclusionsPassed: '4 / 4',
      primaryFinding: 'PD-L1 Expression high (45%), EGFR wild-type, treatment-naive.',
      explanation: 'The patient matches all Stage IV NSCLC biomarkers and renal parameters, and exhibits zero autoimmune or genetic exclusion triggers.',
      timeline: [
        { title: 'Raw EHR Ingestion', desc: 'Loaded raw text block from oncology files (4.2 KB). No metadata issues.', status: 'completed' },
        { title: 'Medical NLP Extraction', desc: 'Resolved coreferences for "Stage IV adenocarcinoma" with 99.4% confidence.', status: 'completed' },
        { title: 'Biomarker Extraction', desc: 'Found PD-L1 = 45% (Matches >= 1% protocol target).', status: 'completed' },
        { title: 'Ontology Terminology Alignment', desc: 'Standardized diagnosis to SNOMED-CT 254637007 (Non-small cell lung cancer).', status: 'completed' },
        { title: 'Quantitative Rule Check', desc: 'Verified Age (62 >= 18) and Creatinine Clearance (68 >= 50 mL/min).', status: 'completed' },
        { title: 'Safety Exclusion Audit', desc: 'Zero autoimmune conditions detected. No prior targeted chemotherapy.', status: 'completed' },
        { title: 'Generative Verdict Synthesis', desc: 'Passed final pre-screening. Generated transparent logical justification paragraphs.', status: 'completed' }
      ],
      criteria: [
        { label: 'Histologically Confirmed NSCLC Stage IV', patientValue: 'Lung Adenocarcinoma, Stage IV', met: 'met' },
        { label: 'No Prior Systemic / Targeted Therapy', patientValue: 'Treatment-Naive', met: 'met' },
        { label: 'PD-L1 Expression >= 1%', patientValue: '45% expression', met: 'met' },
        { label: 'ECOG Performance Status 0 or 1', patientValue: 'ECOG score 1 (fully ambulatory)', met: 'met' },
        { label: 'No Active Autoimmune Disease', patientValue: 'No lupus or crohns history', met: 'met' },
        { label: 'Absence of EGFR / ALK mutation', patientValue: 'EGFR wild-type, ALK-negative', met: 'met' }
      ]
    },
    B: {
      id: 'patient-sim-b',
      name: 'Robert Chen',
      age: 55,
      gender: 'Male',
      condition: 'Non-Small Cell Lung Cancer (NSCLC)',
      status: 'ineligible' as const,
      score: 25,
      missingCount: 0,
      inclusionsMet: '5 / 6',
      exclusionsPassed: '3 / 4',
      primaryFinding: 'CRITICAL CONFLICT: EGFR Exon 19 Deletion positive.',
      explanation: 'Protocol strictly excludes EGFR-mutant patients from checkpoint immunotherapy trials, as targeted tyrosine kinase inhibitors are indicated instead.',
      timeline: [
        { title: 'Raw EHR Ingestion', desc: 'Ingested pulmonary clinic notes successfully.', status: 'completed' },
        { title: 'Medical NLP Extraction', desc: 'Mapped sentence structures referencing thoracic pain and diagnostic biopsies.', status: 'completed' },
        { title: 'Biomarker Extraction', desc: 'Parsed tumor proportion score: PD-L1 = 15%.', status: 'completed' },
        { title: 'Ontology Terminology Alignment', desc: 'Standardized molecular report to NCBI Entrez Gene 1956.', status: 'completed' },
        { title: 'Quantitative Rule Check', desc: 'Verified Age (55 >= 18) and eGFR (75 >= 50 mL/min).', status: 'completed' },
        { title: 'Safety Exclusion Audit', desc: 'EGFR mutation detected (exon 19 deletion). Violates safety exclusions.', status: 'error' },
        { title: 'Generative Verdict Synthesis', desc: 'Ineligible outcome generated based on explicit genomic exclusions.', status: 'completed' }
      ],
      criteria: [
        { label: 'Histologically Confirmed NSCLC Stage IV', patientValue: 'Adenocarcinoma, Stage IV', met: 'met' },
        { label: 'No Prior Systemic / Targeted Therapy', patientValue: 'Treatment-Naive', met: 'met' },
        { label: 'PD-L1 Expression >= 1%', patientValue: '15% expression', met: 'met' },
        { label: 'ECOG Performance Status 0 or 1', patientValue: 'ECOG score 1', met: 'met' },
        { label: 'No Active Autoimmune Disease', patientValue: 'No autoimmune markers', met: 'met' },
        { label: 'Absence of EGFR / ALK mutation', patientValue: 'EGFR positive (exon 19 deletion)', met: 'unmet' }
      ]
    },
    C: {
      id: 'patient-sim-c',
      name: 'Marcus Sterling',
      age: 48,
      gender: 'Male',
      condition: 'Chronic Heart Failure',
      status: 'borderline' as const,
      score: 52,
      missingCount: 1,
      inclusionsMet: '3 / 6',
      exclusionsPassed: '3 / 4',
      primaryFinding: 'MISSING FILE: Missing recent Echocardiogram to verify LVEF (>40%).',
      explanation: 'Patient meets age criteria, but recent ejection fraction parameters are unrecorded in notes. NT-proBNP biomarker is borderline (290 pg/mL).',
      timeline: [
        { title: 'Raw EHR Ingestion', desc: 'Ingested raw cardiovascular clinic notes successfully.', status: 'completed' },
        { title: 'Medical NLP Extraction', desc: 'Identified chronic congestive heart failure. Missing clinical parameters flagged.', status: 'warning' },
        { title: 'Biomarker Extraction', desc: 'NT-proBNP parsed as 290 pg/mL (Borderline, protocol limit >300).', status: 'warning' },
        { title: 'Ontology Terminology Alignment', desc: 'Standardized to LOINC 33762-6 (NT-proBNP) and SNOMED heart failure.', status: 'completed' },
        { title: 'Quantitative Rule Check', desc: 'Age (48 >= 18) passed. Renal clearance borderline (eGFR 22, limit >20).', status: 'completed' },
        { title: 'Safety Exclusion Audit', desc: 'No Type 1 diabetes markers. Blood pressure stable.', status: 'completed' },
        { title: 'Generative Verdict Synthesis', desc: 'Pending echocardiogram upload to verify ejection fraction eligibility.', status: 'warning' }
      ],
      criteria: [
        { label: 'NYHA Class II-IV Heart Failure', patientValue: 'NYHA Class II symptomatology', met: 'met' },
        { label: 'Preserved Ejection Fraction (LVEF > 40%)', patientValue: 'No recent Echocardiogram on file', met: 'unclear' },
        { label: 'NT-proBNP Biomarker > 300 pg/mL', patientValue: '290 pg/mL (Borderline)', met: 'unclear' },
        { label: 'Age >= 18 Years', patientValue: '48 years of age', met: 'met' },
        { label: 'Glomerular Filtration Rate eGFR >= 20', patientValue: 'eGFR is 22 mL/min/1.73m2', met: 'met' },
        { label: 'No Type 1 Diabetes Mellitus', patientValue: 'No diabetic biomarkers', met: 'met' }
      ]
    }
  };

  const currentSimData = simPatients[selectedSimPatient];

  // Dynamic values that update based on active simulator patient selection
  const dynamicKPIs = {
    A: { eligible: 246, rejected: 142, confidence: '98%', missing: 0 },
    B: { eligible: 245, rejected: 143, confidence: '25%', missing: 0 },
    C: { eligible: 245, rejected: 142, confidence: '52%', missing: 1 }
  }[selectedSimPatient];

  return (
    <div className="space-y-6 pb-12" id="analytics-master-container">
      
      {/* Title & Description Panel */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <h1 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Activity className="h-5.5 w-5.5 text-blue-600 animate-pulse" />
            <span>AstraMatch Operational Intelligence</span>
          </h1>
          <p className="text-xs text-slate-500 font-semibold mt-1">
            Evaluate quantitative clinical pre-screening KPI achievements, compare matching speeds, and run interactive simulations.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200 self-start md:self-auto shadow-2xs">
          <button
            onClick={() => setActiveSubTab('insights')}
            className={`px-4 py-1.5 rounded-md text-xs font-bold transition flex items-center gap-1.5 ${
              activeSubTab === 'insights'
                ? 'bg-[#0B1F3A] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-800'
            }`}
          >
            <TrendingUp className="h-3.5 w-3.5" />
            <span>Operational Insights</span>
          </button>
          <button
            onClick={() => setActiveSubTab('simulator')}
            className={`px-4 py-1.5 rounded-md text-xs font-bold transition flex items-center gap-1.5 ${
              activeSubTab === 'simulator'
                ? 'bg-[#0B1F3A] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-800'
            }`}
          >
            <Cpu className="h-3.5 w-3.5" />
            <span>Interactive Simulator</span>
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeSubTab === 'insights' ? (
          /* ==================================================================== */
          /* TAB 1: OPERATIONAL INSIGHTS, KPIS, CHARTS, BEFORE/AFTER ANIMATION   */
          /* ==================================================================== */
          <motion.div
            key="insights-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            
            {/* KPI Banner Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4" id="kpi-banner-grid">
              
              {/* Speed Comparison Card */}
              <div className="rounded-xl bg-gradient-to-tr from-[#0B1F3A] to-[#1A365D] text-slate-100 p-5 shadow-md border border-slate-800 flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute -right-6 -bottom-6 text-blue-500/10 pointer-events-none group-hover:scale-110 transition duration-300">
                  <Clock className="h-24 w-24" />
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-extrabold text-slate-400 tracking-wider">Screening Speed comparison</span>
                    <Zap className="h-4 w-4 text-cyan-400 animate-pulse" />
                  </div>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-xs line-through text-slate-400">2–4 Weeks</span>
                    <ArrowRight className="h-3 w-3 text-cyan-400" />
                    <span className="text-xl font-black text-white">20 Seconds</span>
                  </div>
                </div>
                <p className="text-[10px] text-cyan-300 font-bold mt-2.5">
                  🚀 99.9% reduction in screening wait times.
                </p>
              </div>

              {/* Recruitment Speed Acceleration Card */}
              <div className="rounded-xl bg-white border border-slate-150 p-5 shadow-xs flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute right-4 top-4 text-emerald-50 bg-emerald-100/50 p-1.5 rounded-lg">
                  <TrendingUp className="h-4.5 w-4.5 text-emerald-600" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-extrabold text-slate-400 tracking-wider">Recruitment Velocity</span>
                  <div className="text-2xl font-black text-slate-800 mt-2 tracking-tight">+65%</div>
                </div>
                <p className="text-[10px] text-emerald-600 font-bold mt-3">
                  ▲ Up from baseline matching pace.
                </p>
              </div>

              {/* Screen Failures Optimization Card */}
              <div className="rounded-xl bg-white border border-slate-150 p-5 shadow-xs flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute right-4 top-4 text-rose-50 bg-rose-100/50 p-1.5 rounded-lg">
                  <TrendingDown className="h-4.5 w-4.5 text-rose-600" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-extrabold text-slate-400 tracking-wider">Screen Failure Rate</span>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-xs line-through text-slate-400 font-semibold">45%</span>
                    <ArrowRight className="h-3 w-3 text-rose-400" />
                    <span className="text-2xl font-black text-slate-800">12%</span>
                  </div>
                </div>
                <p className="text-[10px] text-rose-600 font-bold mt-3">
                  ▼ Precise protocol matching accuracy.
                </p>
              </div>

              {/* Operational Cost Savings Card */}
              <div className="rounded-xl bg-white border border-slate-150 p-5 shadow-xs flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute right-4 top-4 text-blue-50 bg-blue-100/50 p-1.5 rounded-lg">
                  <Award className="h-4.5 w-4.5 text-blue-600" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-extrabold text-slate-400 tracking-wider">Operational Savings</span>
                  <div className="text-2xl font-black text-slate-800 mt-2 tracking-tight">45%</div>
                </div>
                <p className="text-[10px] text-blue-600 font-bold mt-3">
                  Saved in laboratory and administrative waste.
                </p>
              </div>

            </div>

            {/* SECONDARY KPIs GRID */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="secondary-kpi-grid">
              
              <div className="p-4 bg-slate-50 border border-slate-200/60 rounded-xl flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-black text-slate-800">342</div>
                  <div className="text-[9.5px] font-bold text-slate-400 uppercase tracking-wide">Eligible Patients</div>
                </div>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200/60 rounded-xl flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                  <XCircle className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-black text-slate-800">189</div>
                  <div className="text-[9.5px] font-bold text-slate-400 uppercase tracking-wide">Rejected Candidates</div>
                </div>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200/60 rounded-xl flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                  <BrainCircuit className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-black text-slate-800">94.6%</div>
                  <div className="text-[9.5px] font-bold text-slate-400 uppercase tracking-wide">Average AI Confidence</div>
                </div>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200/60 rounded-xl flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  <ShieldAlert className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-black text-slate-800">14</div>
                  <div className="text-[9.5px] font-bold text-slate-400 uppercase tracking-wide">Missing EHR Documents</div>
                </div>
              </div>

            </div>

            {/* ==================================================================== */}
            {/* PREMIUM BEFORE AI VS AFTER AI INTERACTIVE ANIMATION BOARD           */}
            {/* ==================================================================== */}
            <div 
              className="rounded-xl border border-slate-200 bg-white shadow-xs overflow-hidden"
              onMouseEnter={() => setAnimationHovered(true)}
              onMouseLeave={() => setAnimationHovered(false)}
            >
              <div className="p-5 border-b border-slate-100 flex flex-col md:flex-row md:items-center md:justify-between gap-3 bg-slate-50/40">
                <div>
                  <span className="text-[9px] font-bold text-indigo-600 uppercase tracking-wider block">Technology Paradigm Comparison</span>
                  <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider mt-0.5">Clinical Operations Workflow Shift</h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Hover panel to play interactive timeline</span>
                </div>
              </div>

              <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                {/* Traditional Method - Before */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center gap-2 text-slate-500">
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-[10px] font-black uppercase">Before AI</span>
                    <span className="text-xs font-bold">Manual Coordination</span>
                  </div>

                  <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-3 relative">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-slate-200 text-slate-600 mt-0.5">
                        <FileText className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-700">60-Page Protocol Manuals</h4>
                        <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed font-semibold">Study coordinators must read hundreds of paragraphs of inclusion guidelines.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-slate-200 text-slate-600 mt-0.5">
                        <Clock className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-700">Several Weeks Latency</h4>
                        <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed font-semibold">Laboratory data compilation and doctor cross-verification drags clinical scheduling.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-slate-200 text-slate-600 mt-0.5">
                        <Users className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-700">One Patient at a Time</h4>
                        <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed font-semibold">Evaluations are executed strictly sequentially, causing high recruiting leakages.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Arrow connector widget */}
                <div className="lg:col-span-2 flex flex-col items-center justify-center gap-1 text-center">
                  <motion.div 
                    animate={animationHovered ? { scale: 1.15, rotate: 180 } : { scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    className="h-10 w-10 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center shadow-xs"
                  >
                    <RefreshCcw className="h-5 w-5" />
                  </motion.div>
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-2 block">The Shift</span>
                </div>

                {/* Innovative Method - After */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center gap-2 text-indigo-600">
                    <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-[10px] font-black uppercase">After AI</span>
                    <span className="text-xs font-bold">Cognitive Pre-screening</span>
                  </div>

                  <div className="p-4 bg-indigo-950 text-slate-100 border border-indigo-900 rounded-xl space-y-3 relative shadow-inner">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl"></div>
                    
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-blue-500/20 text-cyan-400 mt-0.5 border border-blue-500/30">
                        <Cpu className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white">AI Protocol Parser</h4>
                        <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed font-semibold">Extracts protocol rules, staging bounds, and criteria parameters in milliseconds.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-blue-500/20 text-cyan-400 mt-0.5 border border-blue-500/30">
                        <Sparkles className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white">Parallel Registry Matching</h4>
                        <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed font-semibold">Instantly screens hundreds of candidate records concurrently against guidelines.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-blue-500/20 text-cyan-400 mt-0.5 border border-blue-500/30">
                        <BrainCircuit className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white">Explainable AI Citations</h4>
                        <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed font-semibold">Generates transparent EHR citation coordinates for direct investigator validation.</p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Stats outcomes panel */}
              <div className="bg-slate-50 p-5 border-t border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div className="p-3 bg-white border border-slate-150 rounded-xl shadow-2xs">
                  <div className="text-xl font-black text-indigo-600">90% – 95%</div>
                  <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1">Screening Time Reduction</div>
                </div>
                <div className="p-3 bg-white border border-slate-150 rounded-xl shadow-2xs">
                  <div className="text-xl font-black text-indigo-600">60% – 70%</div>
                  <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1">Faster Patient Recruitment</div>
                </div>
                <div className="p-3 bg-white border border-slate-150 rounded-xl shadow-2xs">
                  <div className="text-xl font-black text-indigo-600">40% – 50%</div>
                  <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1">Lower Operational Costs</div>
                </div>
              </div>
            </div>

            {/* ==================================================================== */}
            {/* GRAPHICAL VISUALIZATIONS SECTION (BAR, LINE, PIE, PROGRESS, HEATMAP) */}
            {/* ==================================================================== */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="charts-visualizations-grid">
              
              {/* Bar Chart: Monthly Screening Throughput */}
              <div className="lg:col-span-2 rounded-xl bg-white border border-slate-150 p-5 shadow-xs space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Screening Throughput Capacity</h3>
                    <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Comparing manually screened records vs AI-screened EHR volumes</p>
                  </div>
                  <span className="text-[9.5px] text-emerald-600 font-black bg-emerald-50 px-2 py-0.5 rounded-full uppercase tracking-wider">Active Stream</span>
                </div>
                
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={monthlyThroughputData} margin={{ top: 10, right: 10, left: -25, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#64748b' }} stroke="#e2e8f0" />
                      <YAxis tick={{ fontSize: 10, fill: '#64748b' }} stroke="#e2e8f0" />
                      <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8, fontFamily: 'monospace' }} />
                      <Legend wrapperStyle={{ fontSize: 10 }} />
                      <Bar name="Manual Matching" dataKey="manual" fill="#94a3b8" radius={[3, 3, 0, 0]} />
                      <Bar name="AstraMatch AI" dataKey="ai" fill="#3b82f6" radius={[3, 3, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Pie Chart: Patient Qualification Breakdown */}
              <div className="rounded-xl bg-white border border-slate-150 p-5 shadow-xs space-y-4">
                <div>
                  <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Candidate Registry Staging</h3>
                  <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Average pathological categorization across all trials</p>
                </div>

                <div className="h-60 flex flex-col justify-between">
                  <div className="h-44 flex items-center justify-center relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={stagingDistributionData}
                          cx="50%"
                          cy="50%"
                          innerRadius={55}
                          outerRadius={75}
                          paddingAngle={4}
                          dataKey="value"
                        >
                          {stagingDistributionData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute flex flex-col items-center">
                      <span className="text-xs font-black text-slate-700">550+</span>
                      <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Total EHRs</span>
                    </div>
                  </div>

                  {/* Legend list with counts */}
                  <div className="space-y-1.5 pt-2 border-t border-slate-100">
                    {stagingDistributionData.map((item, index) => (
                      <div key={index} className="flex items-center justify-between text-[10px] font-bold text-slate-600">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                          <span>{item.name}</span>
                        </div>
                        <span>{item.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Line Chart: Cumulative Recruitment Speed */}
              <div className="lg:col-span-2 rounded-xl bg-white border border-slate-150 p-5 shadow-xs space-y-4">
                <div>
                  <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Cumulative Enrollment Curve</h3>
                  <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Target patient enrollment velocity comparison over a 6-week window</p>
                </div>
                
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={recruitmentSpeedData} margin={{ top: 10, right: 10, left: -25, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#64748b' }} stroke="#e2e8f0" />
                      <YAxis tick={{ fontSize: 10, fill: '#64748b' }} stroke="#e2e8f0" />
                      <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8, fontFamily: 'monospace' }} />
                      <Legend wrapperStyle={{ fontSize: 10 }} />
                      <Line name="Traditional Recruiting" type="monotone" dataKey="baseline" stroke="#94a3b8" strokeWidth={2} dot={{ r: 3 }} />
                      <Line name="AI-Optimized Stream" type="monotone" dataKey="optimized" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Progress Rings & Legend Section */}
              <div className="rounded-xl bg-white border border-slate-150 p-5 shadow-xs space-y-4 flex flex-col justify-between">
                <div>
                  <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Enrollment Targets Fulfillment</h3>
                  <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Critical administrative objectives checklist progress</p>
                </div>

                <div className="space-y-4 py-2">
                  
                  {/* Goal 1 */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="space-y-0.5 min-w-0">
                      <h4 className="text-xs font-bold text-slate-700 truncate">Sponsor Protocol Targets</h4>
                      <p className="text-[10px] text-slate-400 font-medium">Completing target phase cohorts</p>
                    </div>
                    <div className="relative h-12 w-12 flex items-center justify-center shrink-0">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle cx="24" cy="24" r="18" stroke="#f1f5f9" strokeWidth="4" fill="transparent" />
                        <circle cx="24" cy="24" r="18" stroke="#4f46e5" strokeWidth="4" fill="transparent" strokeDasharray={`${2 * Math.PI * 18}`} strokeDashoffset={`${2 * Math.PI * 18 * (1 - 0.78)}`} strokeLinecap="round" />
                      </svg>
                      <span className="absolute text-[9.5px] font-black text-slate-800">78%</span>
                    </div>
                  </div>

                  {/* Goal 2 */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="space-y-0.5 min-w-0">
                      <h4 className="text-xs font-bold text-slate-700 truncate">Match Precision Index</h4>
                      <p className="text-[10px] text-slate-400 font-medium">Valid verified citation accuracy</p>
                    </div>
                    <div className="relative h-12 w-12 flex items-center justify-center shrink-0">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle cx="24" cy="24" r="18" stroke="#f1f5f9" strokeWidth="4" fill="transparent" />
                        <circle cx="24" cy="24" r="18" stroke="#10b981" strokeWidth="4" fill="transparent" strokeDasharray={`${2 * Math.PI * 18}`} strokeDashoffset={`${2 * Math.PI * 18 * (1 - 0.99)}`} strokeLinecap="round" />
                      </svg>
                      <span className="absolute text-[9.5px] font-black text-slate-800">99%</span>
                    </div>
                  </div>

                  {/* Goal 3 */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="space-y-0.5 min-w-0">
                      <h4 className="text-xs font-bold text-slate-700 truncate">Investigator Review Speed</h4>
                      <p className="text-[10px] text-slate-400 font-medium">Review to notifications lag</p>
                    </div>
                    <div className="relative h-12 w-12 flex items-center justify-center shrink-0">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle cx="24" cy="24" r="18" stroke="#f1f5f9" strokeWidth="4" fill="transparent" />
                        <circle cx="24" cy="24" r="18" stroke="#f59e0b" strokeWidth="4" fill="transparent" strokeDasharray={`${2 * Math.PI * 18}`} strokeDashoffset={`${2 * Math.PI * 18 * (1 - 0.88)}`} strokeLinecap="round" />
                      </svg>
                      <span className="absolute text-[9.5px] font-black text-slate-800">88%</span>
                    </div>
                  </div>

                </div>

                <div className="text-[9.5px] text-slate-400 font-semibold border-t border-slate-100 pt-2 text-center">
                  Values audited using blockchain-anchored data.
                </div>
              </div>

              {/* Heatmap: Criteria Conflict Intensity */}
              <div className="rounded-xl bg-white border border-slate-150 p-5 shadow-xs space-y-4">
                <div>
                  <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Criteria Exclusion Heatmap</h3>
                  <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Analyzing which inclusion/exclusion boundaries trigger high failure ratios</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {heatmapData.map((item, idx) => {
                    // Decide color scale based on intensity percentage
                    let colorClass = 'bg-blue-50 border-blue-100 text-blue-800';
                    if (item.intensity >= 80) colorClass = 'bg-rose-100 border-rose-200 text-rose-800';
                    else if (item.intensity >= 60) colorClass = 'bg-orange-100 border-orange-200 text-orange-800';
                    else if (item.intensity >= 40) colorClass = 'bg-amber-100 border-amber-200 text-amber-800';

                    return (
                      <div key={idx} className={`p-3 rounded-lg border flex flex-col justify-between h-20 ${colorClass}`}>
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-extrabold uppercase tracking-widest font-mono">{item.code}</span>
                          <span className="text-[10px] font-black">{item.intensity}%</span>
                        </div>
                        <span className="text-[10px] font-bold leading-tight line-clamp-2">{item.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Dynamic Trend Cards */}
              <div className="lg:col-span-2 rounded-xl bg-white border border-slate-150 p-5 shadow-xs space-y-4 flex flex-col justify-between">
                <div>
                  <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Real-time Clinical Operations Status</h3>
                  <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Recent system throughput metrics updated in real-time</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  
                  {/* Stat Card 1 */}
                  <div className="p-3 border border-slate-100 rounded-lg bg-slate-50/50 flex flex-col justify-between">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Active Protocol Index</span>
                    <div className="text-lg font-black text-slate-800 mt-1">12 Trials</div>
                    <span className="text-[9px] text-indigo-600 font-bold mt-2 flex items-center gap-0.5">
                      <span>9 recruiting</span>
                      <ChevronRight className="h-2.5 w-2.5" />
                    </span>
                  </div>

                  {/* Stat Card 2 */}
                  <div className="p-3 border border-slate-100 rounded-lg bg-slate-50/50 flex flex-col justify-between">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Total Match Operations</span>
                    <div className="text-lg font-black text-slate-800 mt-1">1,482 Screened</div>
                    <span className="text-[9px] text-emerald-600 font-bold mt-2 flex items-center gap-0.5">
                      <span>+12.4% weekly</span>
                      <ChevronRight className="h-2.5 w-2.5" />
                    </span>
                  </div>

                  {/* Stat Card 3 */}
                  <div className="p-3 border border-slate-100 rounded-lg bg-slate-50/50 flex flex-col justify-between">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">EHR Document Processing</span>
                    <div className="text-lg font-black text-slate-800 mt-1">45.2 Pages/Sec</div>
                    <span className="text-[9px] text-cyan-600 font-bold mt-2 flex items-center gap-0.5">
                      <span>UMLS mapping active</span>
                      <ChevronRight className="h-2.5 w-2.5" />
                    </span>
                  </div>

                </div>

                <div className="bg-slate-50 p-2.5 border border-slate-100 rounded-lg flex items-center justify-between text-[10px] text-slate-500 font-semibold mt-2">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-slate-400" />
                    <span>Data Audit Timeframe: Last 30 Days</span>
                  </div>
                  <span className="text-[9px] font-black text-[#0B1F3A] uppercase tracking-wider">Authorized Protocol</span>
                </div>
              </div>

            </div>

          </motion.div>
        ) : (
          /* ==================================================================== */
          /* TAB 2: INTERACTIVE CLINICAL TRIAL MATCHER SIMULATOR (PATIENTS A,B,C) */
          /* ==================================================================== */
          <motion.div
            key="simulator-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            
            {/* Simulator Quick-Switcher Selector Buttons */}
            <div className="rounded-xl bg-white border border-slate-150 p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider">Select Pre-Screening Demonstration Case</h3>
                <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Instantly toggle patients to watch downstream matching matrices, timelines, and dashboards update dynamically.</p>
              </div>

              <div className="flex gap-2.5 shrink-0">
                <button
                  onClick={() => setSelectedSimPatient('A')}
                  className={`px-4 py-2.5 rounded-lg border text-xs font-bold transition flex items-center gap-2 ${
                    selectedSimPatient === 'A'
                      ? 'bg-emerald-600 border-emerald-600 text-white shadow-md'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold'
                  }`}
                >
                  <span className="h-2 w-2 rounded-full bg-white"></span>
                  <span>Patient A: Eligible</span>
                </button>

                <button
                  onClick={() => setSelectedSimPatient('B')}
                  className={`px-4 py-2.5 rounded-lg border text-xs font-bold transition flex items-center gap-2 ${
                    selectedSimPatient === 'B'
                      ? 'bg-rose-600 border-rose-600 text-white shadow-md'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold'
                  }`}
                >
                  <span className="h-2 w-2 rounded-full bg-white animate-pulse"></span>
                  <span>Patient B: Not Eligible</span>
                </button>

                <button
                  onClick={() => setSelectedSimPatient('C')}
                  className={`px-4 py-2.5 rounded-lg border text-xs font-bold transition flex items-center gap-2 ${
                    selectedSimPatient === 'C'
                      ? 'bg-amber-500 border-amber-500 text-white shadow-md'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold'
                  }`}
                >
                  <span className="h-2 w-2 rounded-full bg-white"></span>
                  <span>Patient C: Needs Tests</span>
                </button>
              </div>
            </div>

            {/* DYNAMIC METRICS FOR THIS SIMULATOR PATIENT */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              
              <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-xl flex items-center gap-3">
                <div className="h-8.5 w-8.5 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <Users className="h-4.5 w-4.5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Selected Subject</div>
                  <div className="text-xs font-black text-slate-800 mt-0.5 truncate max-w-[120px]">{currentSimData.name}</div>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-xl flex items-center gap-3">
                <div className="h-8.5 w-8.5 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="h-4.5 w-4.5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Inclusions Evaluated</div>
                  <div className="text-xs font-black text-slate-800 mt-0.5">{currentSimData.inclusionsMet} Met</div>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-xl flex items-center gap-3">
                <div className="h-8.5 w-8.5 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                  <BrainCircuit className="h-4.5 w-4.5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Match Confidence</div>
                  <div className="text-xs font-black text-slate-800 mt-0.5">{dynamicKPIs.confidence} Overall</div>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-xl flex items-center gap-3">
                <div className="h-8.5 w-8.5 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  <ShieldAlert className="h-4.5 w-4.5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Missing Documentation</div>
                  <div className="text-xs font-black text-slate-800 mt-0.5">{dynamicKPIs.missing} Required Files</div>
                </div>
              </div>

            </div>

            {/* Split Screen layout: Left (EHR + Verdict + Timeline) & Right (Criteria checklist) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Part: Simulator Overview EHR & Timeline */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Simulated Outcome Badge Card */}
                <div className={`p-5 rounded-xl border flex items-center justify-between gap-4 ${
                  currentSimData.status === 'eligible'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : currentSimData.status === 'ineligible'
                      ? 'bg-rose-50 border-rose-200 text-rose-800'
                      : 'bg-amber-50 border-amber-200 text-amber-800'
                }`}>
                  <div className="min-w-0">
                    <span className="text-[9px] font-bold uppercase tracking-wider block">Cognitive Decision outcome</span>
                    <h4 className="text-sm font-extrabold capitalize mt-1 flex items-center gap-1.5">
                      {currentSimData.status === 'eligible' && <CheckCircle2 className="h-4 w-4 text-emerald-600 stroke-[2.5px]" />}
                      {currentSimData.status === 'ineligible' && <XCircle className="h-4 w-4 text-rose-600 stroke-[2.5px]" />}
                      {currentSimData.status === 'borderline' && <AlertTriangle className="h-4 w-4 text-amber-600 stroke-[2.5px]" />}
                      <span>Candidate is {currentSimData.status === 'eligible' ? 'Eligible' : currentSimData.status === 'ineligible' ? 'Ineligible' : 'Borderline / Needs Tests'}</span>
                    </h4>
                    <p className="text-[10.5px] font-semibold mt-1.5 opacity-90 leading-relaxed">
                      {currentSimData.primaryFinding}
                    </p>
                  </div>
                  
                  <div className="h-14 w-14 shrink-0 rounded-full bg-white border flex flex-col items-center justify-center border-slate-150 shadow-2xs">
                    <span className="text-base font-black text-slate-800 leading-none">{currentSimData.score}%</span>
                    <span className="text-[7.5px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">Score</span>
                  </div>
                </div>

                {/* Patient Case EHR Text Panel */}
                <div className="rounded-xl border border-slate-150 bg-white p-4 shadow-xs space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Extracted EHR Text block</span>
                    <span className="text-[9px] text-indigo-600 font-bold bg-indigo-50 px-2 py-0.5 rounded-full uppercase">Source Doc</span>
                  </div>
                  
                  <div className="max-h-40 overflow-y-auto text-[10.5px] text-slate-600 leading-relaxed font-semibold italic bg-slate-50/50 p-3 rounded-lg border border-slate-100 font-mono">
                    {currentSimData.id === 'patient-sim-a' && (
                      `Patient Sarah Jenkins is 62 y/o female, confirmed Stage IV adenocarcinoma of NSCLC. Wild-type EGFR/ALK translocations negative, PD-L1 expression 45%. Treatment-naive with no prior targeted therapies. Performance ECOG is 1. AST/ALT levels and renal metrics fully within clearance guidelines.`
                    )}
                    {currentSimData.id === 'patient-sim-b' && (
                      `Patient Robert Chen, 55 y/o male with persistent dry cough, confirmed Stage IV lung adenocarcinoma. Molecular genomic panel results: EGFR mutation detected (exon 19 deletion), ALK negative. PD-L1 expression is 15%. Performance status is ECOG 1.`
                    )}
                    {currentSimData.id === 'patient-sim-c' && (
                      `Marcus Sterling, 48-year-old male with chronic New York Heart Association Class II heart failure. Biomarker NT-proBNP is slightly elevated at 290 pg/mL (borderline value). Glomerular filtration rate is 22 mL/min. Patient notes severe fatigue but missing recent echocardiogram document to confirm ejection fraction.`
                    )}
                  </div>

                  <p className="text-[10px] text-slate-400 font-semibold leading-relaxed">
                    <strong>AI Logical Assessment:</strong> {currentSimData.explanation}
                  </p>
                </div>

                {/* Visual Timeline of AI Reasoning */}
                <div className="rounded-xl border border-slate-150 bg-white p-5 shadow-xs space-y-4">
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Timeline of AI Decision Reasoning</h4>
                    <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Real-time trace of cognitive matching engine execution stages</p>
                  </div>

                  <div className="space-y-3 relative">
                    <div className="absolute left-[9px] top-2.5 bottom-2.5 w-0.5 bg-slate-150"></div>
                    
                    {currentSimData.timeline.map((step, idx) => {
                      return (
                        <div key={idx} className="flex items-start gap-3 relative z-10">
                          <div className={`h-4.5 w-4.5 rounded-full border flex items-center justify-center shrink-0 ${
                            step.status === 'completed'
                              ? 'bg-emerald-500 border-emerald-500 text-white'
                              : step.status === 'warning'
                                ? 'bg-amber-500 border-amber-500 text-white'
                                : 'bg-rose-500 border-rose-500 text-white'
                          }`}>
                            <span className="text-[8.5px] font-black">{idx + 1}</span>
                          </div>
                          
                          <div className="min-w-0">
                            <h5 className="text-[11px] font-bold text-slate-700 leading-none">{step.title}</h5>
                            <p className="text-[10px] text-slate-500 font-semibold mt-1 leading-normal">{step.desc}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* Right Part: Protocol Matching Criteria Checklist Visualization */}
              <div className="lg:col-span-7 space-y-6">
                
                <div className="rounded-xl border border-slate-150 bg-white shadow-xs overflow-hidden">
                  <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Protocol Matching Criteria Analysis</h4>
                      <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Interactive verification checklist comparing protocol directives to EHR facts</p>
                    </div>
                    <span className="text-[9px] font-extrabold uppercase bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                      6 Parameters
                    </span>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {currentSimData.criteria.map((item, idx) => {
                      return (
                        <div key={idx} className="p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 hover:bg-slate-50/40 transition">
                          
                          <div className="space-y-1 max-w-md">
                            <span className="text-[8px] font-black text-slate-400 uppercase tracking-wider">Criterion Guideline #{idx + 1}</span>
                            <h5 className="text-[11px] font-bold text-slate-800 leading-normal">{item.label}</h5>
                            
                            <div className="flex items-center gap-2 pt-1">
                              <span className="text-[9px] text-slate-400 font-semibold">Patient Value:</span>
                              <span className="text-[9px] font-mono font-bold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded leading-none">
                                "{item.patientValue}"
                              </span>
                            </div>
                          </div>

                          <div className="shrink-0 flex items-center gap-2">
                            {item.met === 'met' && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[9.5px] font-black text-emerald-700 uppercase">
                                <CheckCircle2 className="h-3 w-3" />
                                <span>Passed</span>
                              </span>
                            )}
                            {item.met === 'unmet' && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-[9.5px] font-black text-rose-700 uppercase">
                                <XCircle className="h-3 w-3" />
                                <span>Failed</span>
                              </span>
                            )}
                            {item.met === 'unclear' && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-[9.5px] font-black text-amber-700 uppercase">
                                <AlertTriangle className="h-3 w-3" />
                                <span>Requires test</span>
                              </span>
                            )}
                          </div>

                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-dashed border-slate-200 bg-slate-50/50 flex items-center gap-3">
                  <BrainCircuit className="h-5.5 w-5.5 text-blue-600 shrink-0" />
                  <p className="text-[10.5px] text-slate-500 font-semibold leading-relaxed">
                    <strong>Demo Context Checklist Proof:</strong> Selecting and evaluating these parameters replicates an active electronic medical data review cycle. The AstraMatch platform flags critical genetic drivers and missing laboratory tests automatically, eliminating human triage oversight.
                  </p>
                </div>

              </div>

            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
