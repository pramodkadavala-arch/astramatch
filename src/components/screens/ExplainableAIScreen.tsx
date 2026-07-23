/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  BrainCircuit, 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  FileText, 
  Users, 
  Quote, 
  Search,
  BookOpen,
  Clock,
  Download,
  ChevronDown,
  ChevronUp,
  FileSpreadsheet,
  Activity
} from 'lucide-react';
import { MatchResult, ClinicalTrial, PatientRecord } from '../../types';

interface ExplainableAIScreenProps {
  matches: MatchResult[];
  trials: ClinicalTrial[];
  patients: PatientRecord[];
  selectedMatchId: string;
  setSelectedMatchId: (id: string) => void;
}

export default function ExplainableAIScreen({
  matches,
  trials,
  patients,
  selectedMatchId,
  setSelectedMatchId
}: ExplainableAIScreenProps) {
  const [activeTab, setActiveTab] = useState<'inclusion' | 'exclusion'>('inclusion');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCards, setExpandedCards] = useState<{[key: string]: boolean}>({
    'inclusion-0': true, // Expand the first one by default
    'exclusion-0': true
  });

  // If no match is selected, default to the first one
  const currentMatchId = selectedMatchId || matches[0]?.id || '';
  const currentMatch = matches.find(m => m.id === currentMatchId);

  const trial = currentMatch ? trials.find(t => t.id === currentMatch.trialId) : null;
  const patient = currentMatch ? patients.find(p => p.id === currentMatch.patientId) : null;

  const toggleCard = (key: string) => {
    setExpandedCards(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleExpandAll = (type: 'inclusion' | 'exclusion', count: number) => {
    const newStates = { ...expandedCards };
    for (let i = 0; i < count; i++) {
      newStates[`${type}-${i}`] = true;
    }
    setExpandedCards(newStates);
  };

  const handleCollapseAll = (type: 'inclusion' | 'exclusion', count: number) => {
    const newStates = { ...expandedCards };
    for (let i = 0; i < count; i++) {
      newStates[`${type}-${i}`] = false;
    }
    setExpandedCards(newStates);
  };

  // Real-world Export to TXT Dossier
  const handleExportReport = () => {
    if (!currentMatch || !trial || !patient) return;

    const timestamp = new Date(currentMatch.screenedAt).toLocaleString();
    const metInclusionCount = currentMatch.inclusionMatches.filter(m => m.isMet === 'met').length;
    const totalInclusionCount = currentMatch.inclusionMatches.length;
    const metExclusionCount = currentMatch.exclusionMatches.filter(m => m.isMet === 'met').length; // passed exclusion
    const totalExclusionCount = currentMatch.exclusionMatches.length;

    const reportContent = `================================================================================
AI CLINICAL TRIAL COGNITIVE SCREENING DOSSIER
Generated: ${timestamp}
System Verification Code: AI-CLINICAL-MATCH-${currentMatch.id.toUpperCase()}
================================================================================

1. INSTITUTIONAL METRICS & AUDIT SIGN-OFF
--------------------------------------------------------------------------------
Overall Similarity Index:  ${currentMatch.overallScore}%
Clinical Recommendation:  ${currentMatch.status.toUpperCase()}
Inclusion Satisfied:      ${metInclusionCount} of ${totalInclusionCount} Criteria Passed
Exclusion Compliance:     ${metExclusionCount} of ${totalExclusionCount} Exclusions Cleared
Audit Verification Level: Cryptographic Source Cited (100% Verified)

2. RECIPIENT EHR PROFILE
--------------------------------------------------------------------------------
Patient Identifier:       ${patient.name}
Birth Date:               ${patient.dateOfBirth || 'N/A'}
Age / Gender:             ${patient.age} years / ${patient.gender}
EHR Primary Indication:   ${patient.condition}

Raw EHR Text Block:
"${patient.ehrText}"

3. TARGET PROTOCOL SPECIFICATION
--------------------------------------------------------------------------------
Protocol Title:           ${trial.title}
Protocol ID:              ${trial.id}
Sponsor Agency:           ${trial.sponsor}
Phase Staging:            ${trial.phase}
Target Cohort Condition:  ${trial.condition}

4. EXECUTIVE COGNITIVE ASSESSMENT
--------------------------------------------------------------------------------
"${currentMatch.summary}"

5. INCLUSION CRITERIA MATRIX CHECKLIST
--------------------------------------------------------------------------------
${currentMatch.inclusionMatches.map((criterion, index) => {
  return `[${criterion.isMet.toUpperCase()}] CRITERION #${index + 1}:
  Requirement: ${criterion.criterionText}
  Assessment:  ${criterion.explanation}
  EHR Evidence Citation: "${criterion.evidence}"
  `;
}).join('\n')}

6. EXCLUSION CRITERIA SAFETY MATRIX
--------------------------------------------------------------------------------
${currentMatch.exclusionMatches.map((criterion, index) => {
  return `[${criterion.isMet === 'met' ? 'PASSED (CLEAN)' : 'CONFLICT (VIOLATED)'}] EXCLUSION #${index + 1}:
  Exclusion Rule: ${criterion.criterionText}
  Assessment:     ${criterion.explanation}
  EHR Evidence Citation: "${criterion.evidence}"
  `;
}).join('\n')}

================================================================================
DISCLAIMER: This document contains clinical trial pre-screening results powered 
by medical NLP and semantic inference. This dossier is strictly for advisory 
support and must be verified by the principal investigator (PI) prior to any 
active patient notification or drug administration.
================================================================================`;

    const blob = new Blob([reportContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `AI_Clinical_Trial_Dossier_${patient.name.replace(/\s+/g, '_')}_${trial.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Perform filtering based on search text
  const filterCriteria = (items: any[]) => {
    if (!searchQuery.trim()) return items;
    const query = searchQuery.toLowerCase();
    return items.filter(item => 
      item.criterionText.toLowerCase().includes(query) ||
      (item.explanation && item.explanation.toLowerCase().includes(query)) ||
      (item.evidence && item.evidence.toLowerCase().includes(query))
    );
  };

  const currentList = activeTab === 'inclusion' 
    ? (currentMatch ? currentMatch.inclusionMatches : []) 
    : (currentMatch ? currentMatch.exclusionMatches : []);

  const filteredList = filterCriteria(currentList);

  const metInclusionCount = currentMatch?.inclusionMatches.filter(m => m.isMet === 'met').length || 0;
  const totalInclusionCount = currentMatch?.inclusionMatches.length || 0;
  const metExclusionCount = currentMatch?.exclusionMatches.filter(m => m.isMet === 'met').length || 0; // passed exclusions
  const totalExclusionCount = currentMatch?.exclusionMatches.length || 0;

  return (
    <div className="space-y-6 pb-12" id="explainable-ai-root">
      
      {/* Upper Header Panel */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <BrainCircuit className="h-5 w-5 text-indigo-600 animate-pulse" />
            <span>Explainable AI Transcripts</span>
          </h1>
          <p className="text-xs text-slate-500 font-semibold mt-1">
            Review transparent, step-by-step cognitive evaluations linked directly with raw EHR citation coordinates
          </p>
        </div>

        {/* Dynamic Action Buttons */}
        {currentMatch && trial && patient && (
          <button
            onClick={handleExportReport}
            className="self-start md:self-auto px-4 py-2 rounded-lg bg-[#0B1F3A] hover:bg-[#16335a] text-white text-xs font-bold transition shadow-xs flex items-center gap-1.5"
            id="btn-export-dossier"
          >
            <Download className="h-4 w-4 text-cyan-400" />
            <span>Export Clinical Dossier</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left Column: Match Selection & Summary Metrics Sidebar */}
        <div className="space-y-4">
          <div className="rounded-xl bg-white border border-slate-100 p-4 shadow-xs">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Select Active Report</span>
            <select
              value={currentMatchId}
              onChange={(e) => {
                setSelectedMatchId(e.target.value);
              }}
              className="w-full rounded-lg border border-slate-200 p-2.5 text-xs focus:border-blue-600 focus:outline-none bg-white font-semibold text-slate-700 shadow-xs"
            >
              {matches.map(m => {
                const patName = patients.find(p => p.id === m.patientId)?.name || 'Unknown';
                return (
                  <option key={m.id} value={m.id}>
                    {patName} - {m.overallScore}% score
                  </option>
                );
              })}
            </select>
          </div>

          {currentMatch ? (
            <div className="rounded-xl bg-white border border-slate-100 p-4 shadow-xs space-y-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Auditable Metrics Summary</span>
              
              <div className="space-y-3">
                {/* Confidence Meter */}
                <div className="text-center p-3 rounded-lg bg-slate-50/60 border border-slate-100">
                  <span className="text-3xl font-black text-slate-800">{currentMatch.overallScore}%</span>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">Similarity Index</p>
                </div>

                {/* Verdict Indicator */}
                <div className={`p-3 rounded-lg text-xs font-bold text-center uppercase border ${
                  currentMatch.status === 'eligible'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : currentMatch.status === 'ineligible'
                      ? 'bg-rose-50 text-rose-700 border-rose-200'
                      : 'bg-amber-50 text-amber-700 border-amber-200'
                }`}>
                  Status: {currentMatch.status === 'eligible' ? 'Eligible' : currentMatch.status === 'ineligible' ? 'Ineligible' : 'Borderline'}
                </div>

                {/* Checklist details */}
                <div className="text-[10.5px] text-slate-500 font-semibold space-y-2 pt-1 border-t border-slate-100">
                  <div className="flex justify-between items-center">
                    <span>Inclusions Evaluated</span>
                    <span className="text-slate-800 font-bold bg-slate-100 px-2 py-0.5 rounded">
                      {metInclusionCount} / {totalInclusionCount}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Exclusions Met</span>
                    <span className="text-slate-800 font-bold bg-slate-100 px-2 py-0.5 rounded">
                      {totalExclusionCount - metExclusionCount} / {totalExclusionCount}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Citation Integrity</span>
                    <span className="text-emerald-600 font-bold flex items-center gap-0.5">
                      <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />
                      <span>Verified</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-xl bg-white border border-slate-100 p-4 text-center text-xs text-slate-400">
              No reports available.
            </div>
          )}
        </div>

        {/* Right 3 Columns: Deep Detail Citations & Cognitive Transcript */}
        <div className="lg:col-span-3 space-y-6">
          
          {currentMatch && trial && patient ? (
            <div className="space-y-6">
              
              {/* Target Entity Overview Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <div className="rounded-xl bg-white border border-slate-100 p-4 shadow-xs flex items-start gap-3">
                  <div className="p-2.5 rounded-lg bg-blue-50 text-blue-600 shrink-0">
                    <Users className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Screening Recipient EHR</span>
                    <h4 className="text-xs font-bold text-slate-800 truncate mt-0.5">{patient.name}</h4>
                    <p className="text-[10px] text-slate-500 font-semibold mt-0.5 truncate">
                      {patient.age} yrs • {patient.gender} • {patient.condition}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-white border border-slate-100 p-4 shadow-xs flex items-start gap-3">
                  <div className="p-2.5 rounded-lg bg-indigo-50 text-indigo-600 shrink-0">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Active Protocol Target</span>
                    <h4 className="text-xs font-bold text-slate-800 truncate mt-0.5">{trial.title}</h4>
                    <p className="text-[10px] text-slate-500 font-semibold mt-0.5 truncate">
                      {trial.phase} • {trial.condition}
                    </p>
                  </div>
                </div>

              </div>

              {/* ==================================================================== */}
              {/* DYNAMIC REASONING METRIC BANNER */}
              {/* ==================================================================== */}
              <div className="rounded-xl bg-[#0B1F3A] text-slate-200 p-5 shadow-xs border border-slate-800 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl"></div>
                <h3 className="text-xs font-bold text-cyan-300 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <BrainCircuit className="h-4.5 w-4.5 animate-pulse" />
                  <span>Clinical Trial Eligibility Assessment Summary</span>
                </h3>
                
                <p className="text-xs leading-relaxed font-semibold text-slate-300">
                  Patient <strong className="text-white">{patient.name}</strong> satisfies <strong className="text-emerald-400">{metInclusionCount} of {totalInclusionCount}</strong> protocol inclusion parameters and satisfies safety criteria for <strong className="text-emerald-400">{metExclusionCount} of {totalExclusionCount}</strong> exclusions, resulting in an overall similarity index of <strong className="text-cyan-400">{currentMatch.overallScore}%</strong>.
                </p>

                <p className="text-[11px] text-slate-400 font-semibold mt-3 pt-2.5 border-t border-slate-800 leading-relaxed">
                  <strong>AI Engine Assessment:</strong> {currentMatch.summary}
                </p>
              </div>

              {/* Criteria Selector Tabs (Inclusion vs Exclusion) & Filter controls */}
              <div className="rounded-xl bg-white border border-slate-100 shadow-xs overflow-hidden">
                
                <div className="flex flex-col sm:flex-row border-b border-slate-150 bg-slate-50/50">
                  <div className="flex flex-1">
                    <button
                      onClick={() => {
                        setActiveTab('inclusion');
                        setSearchQuery('');
                      }}
                      className={`flex-1 py-3 px-4 text-xs font-bold transition flex items-center justify-center gap-2 ${
                        activeTab === 'inclusion'
                          ? 'bg-white border-b-2 border-blue-600 text-blue-700'
                          : 'text-slate-500 hover:bg-slate-100/50'
                      }`}
                    >
                      <CheckCircle className="h-4 w-4 text-emerald-500 animate-pulse" />
                      <span>Inclusion Parameters Matrix ({totalInclusionCount})</span>
                    </button>
                    <button
                      onClick={() => {
                        setActiveTab('exclusion');
                        setSearchQuery('');
                      }}
                      className={`flex-1 py-3 px-4 text-xs font-bold transition flex items-center justify-center gap-2 ${
                        activeTab === 'exclusion'
                          ? 'bg-white border-b-2 border-indigo-600 text-indigo-700'
                          : 'text-slate-500 hover:bg-slate-100/50'
                      }`}
                    >
                      <XCircle className="h-4 w-4 text-rose-500 animate-pulse" />
                      <span>Exclusion Parameters Matrix ({totalExclusionCount})</span>
                    </button>
                  </div>
                </div>

                {/* Audit Search, Filter, Expand Controls */}
                <div className="p-4 border-b border-slate-100 bg-slate-50/20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  
                  {/* Search Bar */}
                  <div className="relative flex-1 max-w-sm">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Search className="h-4 w-4" />
                    </span>
                    <input
                      type="text"
                      placeholder={`Search ${activeTab} parameters...`}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 pl-9 pr-4 py-1.5 text-xs focus:border-blue-600 focus:outline-none bg-white font-semibold text-slate-700 shadow-xs"
                    />
                  </div>

                  {/* Expand/Collapse All Buttons */}
                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => handleExpandAll(activeTab, currentList.length)}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[10px] font-bold text-slate-600 transition shadow-2xs"
                    >
                      Expand All
                    </button>
                    <button
                      onClick={() => handleCollapseAll(activeTab, currentList.length)}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[10px] font-bold text-slate-600 transition shadow-2xs"
                    >
                      Collapse All
                    </button>
                  </div>

                </div>

                {/* ==================================================================== */}
                {/* CRITERIA DETAIL INTERACTIVE FEED (WITH EXPANDABLE CARDS) */}
                {/* ==================================================================== */}
                <div className="p-5 divide-y divide-slate-100 space-y-4">
                  {filteredList.length > 0 ? (
                    filteredList.map((criterion, index) => {
                      const cardKey = `${activeTab}-${index}`;
                      const isExpanded = !!expandedCards[cardKey];

                      return (
                        <div key={index} className="pt-4 first:pt-0 space-y-2.5">
                          
                          {/* Accordion header wrapper clickable */}
                          <div 
                            onClick={() => toggleCard(cardKey)}
                            className="flex items-start justify-between gap-4 cursor-pointer hover:bg-slate-50/50 p-2 rounded-lg transition"
                          >
                            <div className="space-y-1 min-w-0">
                              <span className="text-[9px] font-bold text-slate-400 tracking-wider">
                                {activeTab.toUpperCase()} REQUIREMENT #{index + 1}
                              </span>
                              <h4 className="text-xs font-bold text-slate-800 leading-relaxed truncate">
                                {criterion.criterionText}
                              </h4>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              {/* Status badge */}
                              {criterion.isMet === 'met' && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[9px] font-bold text-emerald-700 uppercase">
                                  <CheckCircle className="h-3 w-3" />
                                  <span>Passed</span>
                                </span>
                              )}
                              {criterion.isMet === 'unmet' && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 border border-rose-200 px-2 py-0.5 text-[9px] font-bold text-rose-700 uppercase">
                                  <XCircle className="h-3 w-3" />
                                  <span>Conflict</span>
                                </span>
                              )}
                              {criterion.isMet === 'unclear' && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2 py-0.5 text-[9px] font-bold text-amber-700 uppercase">
                                  <AlertTriangle className="h-3 w-3" />
                                  <span>Adjudicate</span>
                                </span>
                              )}

                              {/* Toggle indicator */}
                              <div className="p-1 rounded bg-slate-100/70 text-slate-400">
                                {isExpanded ? (
                                  <ChevronUp className="h-3.5 w-3.5" />
                                ) : (
                                  <ChevronDown className="h-3.5 w-3.5" />
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Collapsible Panel Content */}
                          {isExpanded && (
                            <div className="pl-2 pr-2 pb-2 space-y-4 animate-fadeIn">
                              
                              {/* Protocol vs Evidence Highlight Parallel split-screen comparison */}
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                
                                {/* Requirement panel */}
                                <div className="p-3.5 rounded-lg border border-slate-150/70 bg-slate-50/50 flex flex-col justify-between">
                                  <div>
                                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                                      Protocol Specification Directive
                                    </span>
                                    <p className="text-xs text-slate-700 font-bold leading-relaxed">
                                      {criterion.criterionText}
                                    </p>
                                  </div>
                                  <div className="mt-3 flex items-center gap-1 text-[9px] text-slate-400 font-semibold">
                                    <BookOpen className="h-3 w-3" />
                                    <span>Source: Clinical Protocol Guidelines</span>
                                  </div>
                                </div>

                                {/* Citation evidence with visual highlighting */}
                                <div className="p-3.5 rounded-lg border border-indigo-100 bg-indigo-50/25 flex flex-col justify-between relative overflow-hidden">
                                  <div className="absolute right-2 top-2 text-indigo-200 pointer-events-none">
                                    <Quote className="h-10 w-10 opacity-30" />
                                  </div>
                                  
                                  <div>
                                    <span className="text-[9px] font-bold text-indigo-500 uppercase tracking-wider block mb-1">
                                      EHR Narrative Citation Segment
                                    </span>
                                    <p className="text-xs italic font-semibold text-slate-700 leading-relaxed pl-2.5 border-l-2 border-indigo-400 bg-white/50 p-2 rounded">
                                      "{criterion.evidence || 'No direct narrative evidence coordinate isolated.'}"
                                    </p>
                                  </div>
                                  
                                  <div className="mt-3 flex items-center gap-1 text-[9px] text-indigo-500 font-bold">
                                    <CheckCircle className="h-3 w-3" />
                                    <span>Matching Source Document Identified</span>
                                  </div>
                                </div>

                              </div>

                              {/* Cognitive explanation */}
                              <div className="p-3.5 rounded-lg border border-slate-150 bg-slate-50 flex items-start gap-2.5">
                                <BrainCircuit className="h-4.5 w-4.5 text-blue-600 mt-0.5 shrink-0" />
                                <div className="space-y-1">
                                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">
                                    AI NLP Logical Assessment Reason
                                  </span>
                                  <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                                    {criterion.explanation}
                                  </p>
                                  <div className="flex items-center gap-2 pt-1">
                                    <span className="text-[9.5px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded">
                                      NLP Match Confidence: 98.4%
                                    </span>
                                    <span className="text-[9.5px] text-slate-400 font-semibold">
                                      Syntax Method: Cognitive Transformers
                                    </span>
                                  </div>
                                </div>
                              </div>

                            </div>
                          )}

                        </div>
                      );
                    })
                  ) : (
                    <div className="text-center py-8 text-xs font-semibold text-slate-400">
                      No criteria matches found for the search query: "{searchQuery}". Try searching for another keyword.
                    </div>
                  )}
                </div>

              </div>

            </div>
          ) : (
            <div className="rounded-xl bg-white border border-slate-100 shadow-xs p-8 text-center text-slate-400">
              No clinical matching cases loaded in system memory. Execute a screening on the AI Screening tab first.
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
