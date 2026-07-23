/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import {
  FileText,
  Users,
  Play,
  TrendingUp,
  Cpu,
  Sparkles,
  ClipboardCheck,
  ShieldCheck,
  ChevronRight,
  Database
} from 'lucide-react';
import { ClinicalTrial, PatientRecord, MatchResult } from '../../types';

interface DashboardScreenProps {
  setActiveTab: (tab: string) => void;
  trials: ClinicalTrial[];
  patients: PatientRecord[];
  matches: MatchResult[];
  onTriggerScreening: () => void;
}

export default function DashboardScreen({
  setActiveTab,
  trials,
  patients,
  matches,
  onTriggerScreening
}: DashboardScreenProps) {
  // Compute simple statistics
  const totalTrials = trials.length;
  const totalPatients = patients.length;
  const totalScreened = matches.length;
  const successfulMatches = matches.filter(m => m.status === 'eligible').length;
  const eligibilityRate = totalScreened > 0 ? Math.round((successfulMatches / totalScreened) * 100) : 0;

  return (
    <div className="space-y-8 pb-12" id="dashboard-screen-root">
      
      {/* 1. Large Hero Section */}
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-slate-950 via-[#0B1F3A] to-blue-900 p-8 md:p-12 shadow-xl border border-slate-800">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl -z-10"></div>
        
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 px-3 py-1 text-xs font-bold text-cyan-300">
            <Sparkles className="h-3 w-3" />
            <span>Generative AI Cognitive Matching</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
            AI-Powered Clinical Trial Screening
          </h1>
          <p className="text-sm md:text-base text-slate-300 max-w-2xl font-medium leading-relaxed">
            From weeks of manual screening to seconds using Generative AI. 
            Automate clinical candidate pre-screening by executing cognitive comparisons between complex Electronic Health Records (EHRs) and trial protocols.
          </p>
          <div className="pt-4 flex flex-wrap gap-4">
            <button
              onClick={() => setActiveTab('screening')}
              className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold tracking-wide transition shadow-md flex items-center gap-2"
              id="dashboard-cta-screening"
            >
              <Play className="h-4 w-4" />
              <span>Launch Match Simulation</span>
            </button>
            <button
              onClick={() => setActiveTab('demo')}
              className="px-5 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold tracking-wide transition border border-slate-700 flex items-center gap-2"
              id="dashboard-cta-demo"
            >
              <Database className="h-4 w-4" />
              <span>Explore Demo Scenarios</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Three Interactive Quick-Action Cards */}
      <div>
        <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Pipeline Workflow Steps</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Upload Trial Protocol */}
          <motion.div
            whileHover={{ y: -4, scale: 1.01 }}
            onClick={() => setActiveTab('protocol')}
            className="group cursor-pointer rounded-xl bg-white border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all duration-200 relative overflow-hidden"
            id="quick-card-protocol"
          >
            <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-blue-500 to-indigo-500"></div>
            <div className="flex items-start justify-between">
              <div className="h-12 w-12 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                <FileText className="h-6 w-6" />
              </div>
              <span className="text-slate-300 font-bold text-xl">01</span>
            </div>
            <h3 className="text-sm font-bold text-slate-800 mt-5 group-hover:text-blue-700 transition">
              Upload Clinical Trial Protocol
            </h3>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              Input dense PDF study parameters or select structured trial criteria. Define clinical phase, target biomarkers, and exclusion parameters.
            </p>
            <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-blue-600 group-hover:translate-x-1 transition-all">
              <span>Configure Protocol</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </div>
          </motion.div>

          {/* Card 2: Upload Patient Records */}
          <motion.div
            whileHover={{ y: -4, scale: 1.01 }}
            onClick={() => setActiveTab('patients')}
            className="group cursor-pointer rounded-xl bg-white border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all duration-200 relative overflow-hidden"
            id="quick-card-patients"
          >
            <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-indigo-500 to-violet-500"></div>
            <div className="flex items-start justify-between">
              <div className="h-12 w-12 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                <Users className="h-6 w-6" />
              </div>
              <span className="text-slate-300 font-bold text-xl">02</span>
            </div>
            <h3 className="text-sm font-bold text-slate-800 mt-5 group-hover:text-indigo-700 transition">
              Upload Patient Records
            </h3>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              Ingest Electronic Health Records (EHR) text. Simulate patient medical histories, clinical vitals, laboratory values, and drug records.
            </p>
            <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-indigo-600 group-hover:translate-x-1 transition-all">
              <span>Manage EHRs</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </div>
          </motion.div>

          {/* Card 3: Run AI Screening */}
          <motion.div
            whileHover={{ y: -4, scale: 1.01 }}
            onClick={() => setActiveTab('screening')}
            className="group cursor-pointer rounded-xl bg-white border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all duration-200 relative overflow-hidden"
            id="quick-card-screening"
          >
            <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-cyan-500 to-blue-500"></div>
            <div className="flex items-start justify-between">
              <div className="h-12 w-12 rounded-lg bg-cyan-50 flex items-center justify-center text-cyan-600 group-hover:bg-cyan-600 group-hover:text-white transition-all duration-300">
                <Cpu className="h-6 w-6" />
              </div>
              <span className="text-slate-300 font-bold text-xl">03</span>
            </div>
            <h3 className="text-sm font-bold text-slate-800 mt-5 group-hover:text-cyan-700 transition">
              Run AI Screening
            </h3>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              Initiate the neural matching pipeline. Review transparent, citation-linked eligibility matrices and explainable logic reports.
            </p>
            <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-cyan-600 group-hover:translate-x-1 transition-all">
              <span>Execute Matching</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </div>
          </motion.div>

        </div>
      </div>

      {/* 3. Operational Performance Metrics */}
      <div>
        <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Pipeline Metrics Overview</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="rounded-xl bg-white border border-slate-100 p-5 shadow-sm hover:shadow-md transition">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase">Trial Protocols</span>
              <FileText className="h-4 w-4 text-blue-500" />
            </div>
            <div className="text-2xl font-bold text-slate-800 mt-3">{totalTrials}</div>
            <p className="text-[10px] text-slate-400 mt-1 font-semibold flex items-center gap-1">
              <span className="text-emerald-500 font-bold">Live</span>
              <span>Active study configurations</span>
            </p>
          </div>

          <div className="rounded-xl bg-white border border-slate-100 p-5 shadow-sm hover:shadow-md transition">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase">EHR Ingested</span>
              <Users className="h-4 w-4 text-indigo-500" />
            </div>
            <div className="text-2xl font-bold text-slate-800 mt-3">{totalPatients}</div>
            <p className="text-[10px] text-slate-400 mt-1 font-semibold flex items-center gap-1">
              <span className="text-emerald-500 font-bold">+1 new</span>
              <span>Ingested from clinical systems</span>
            </p>
          </div>

          <div className="rounded-xl bg-white border border-slate-100 p-5 shadow-sm hover:shadow-md transition">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase">AI Screenings</span>
              <ClipboardCheck className="h-4 w-4 text-cyan-500" />
            </div>
            <div className="text-2xl font-bold text-slate-800 mt-3">{totalScreened}</div>
            <p className="text-[10px] text-slate-400 mt-1 font-semibold flex items-center gap-1">
              <span className="text-blue-500 font-bold">100%</span>
              <span>Screening completion speed</span>
            </p>
          </div>

          <div className="rounded-xl bg-white border border-slate-100 p-5 shadow-sm hover:shadow-md transition">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase">Candidate Match %</span>
              <TrendingUp className="h-4 w-4 text-emerald-500" />
            </div>
            <div className="text-2xl font-bold text-slate-800 mt-3">{eligibilityRate}%</div>
            <p className="text-[10px] text-slate-400 mt-1 font-semibold flex items-center gap-1">
              <span className="text-emerald-500 font-bold">{successfulMatches} qualified</span>
              <span>Eligible trial candidates</span>
            </p>
          </div>

        </div>
      </div>

      {/* 4. Grid of Guides and Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Columns: Recent Screening Feed */}
        <div className="lg:col-span-2 rounded-xl bg-white border border-slate-100 p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-800">Recent Matches Pipeline</h3>
              <button
                onClick={() => setActiveTab('screening')}
                className="text-xs font-bold text-blue-600 hover:underline"
              >
                View all screenings
              </button>
            </div>
            <div className="divide-y divide-slate-100">
              {matches.slice(0, 3).map((match) => {
                const trial = trials.find(t => t.id === match.trialId);
                const patient = patients.find(p => p.id === match.patientId);
                
                return (
                  <div key={match.id} className="py-3 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-800 truncate">
                          {patient?.name || 'Unknown Patient'}
                        </span>
                        <span className="text-[10px] text-slate-400 font-semibold">•</span>
                        <span className="text-[11px] text-slate-500 truncate max-w-[200px] sm:max-w-xs block">
                          {trial?.title}
                        </span>
                      </div>
                      <div className="text-[10px] text-slate-400 font-medium mt-1">
                        Screened at: {new Date(match.screenedAt).toLocaleTimeString()}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        match.status === 'eligible' 
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                          : match.status === 'ineligible'
                            ? 'bg-rose-50 text-rose-700 border border-rose-100'
                            : 'bg-amber-50 text-amber-700 border border-amber-100'
                      }`}>
                        {match.status.toUpperCase()}
                      </span>
                      <span className="text-xs font-bold text-slate-600 w-10 text-right">
                        {match.overallScore}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="pt-4 border-t border-slate-100 mt-4 text-center">
            <span className="text-[11px] text-slate-400 font-medium">
              Screening is processed instantly. Click "AI Screening" in the sidebar to execute matching manually.
            </span>
          </div>
        </div>

        {/* Right Column: Walkthrough Guide */}
        <div className="rounded-xl bg-slate-50 border border-slate-100 p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-2">
              <ShieldCheck className="h-4.5 w-4.5 text-emerald-600" />
              <span>How To Run a Demo</span>
            </h3>
            <ul className="space-y-3.5 text-xs text-slate-600">
              <li className="flex gap-2">
                <span className="h-5 w-5 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-[10px] shrink-0">1</span>
                <span>Select <strong>Demo Cases</strong> in the menu to preview different preloaded scenarios (Oncology, Cardiology, Diabetes).</span>
              </li>
              <li className="flex gap-2">
                <span className="h-5 w-5 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-[10px] shrink-0">2</span>
                <span>Or go to <strong>Protocol</strong> and <strong>Patients</strong> tabs respectively to examine criteria or import test records.</span>
              </li>
              <li className="flex gap-2">
                <span className="h-5 w-5 rounded-full bg-cyan-100 text-cyan-700 flex items-center justify-center font-bold text-[10px] shrink-0">3</span>
                <span>Proceed to <strong>AI Screening</strong> to trigger the match calculation and review match status results.</span>
              </li>
              <li className="flex gap-2">
                <span className="h-5 w-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-[10px] shrink-0">4</span>
                <span>Drill down into <strong>Explainable AI</strong> to view a breakdown of every criterion with direct clinical proof.</span>
              </li>
            </ul>
          </div>
          <div className="mt-4 bg-white rounded-lg p-2.5 border border-slate-200/60 text-[10px] text-slate-500 font-medium">
            💡 Clinical protocol text can contain hundreds of parameters. Our Generative AI processes inclusion/exclusion arrays simultaneously.
          </div>
        </div>

      </div>

    </div>
  );
}
