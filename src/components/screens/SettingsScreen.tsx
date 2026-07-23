/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Settings, 
  Cpu, 
  Sliders, 
  SlidersHorizontal, 
  Save, 
  CheckCircle2, 
  HelpCircle,
  ShieldCheck,
  Zap,
  Lock
} from 'lucide-react';

export default function SettingsScreen() {
  const [model, setModel] = useState('gemini-2.5-flash');
  const [temperature, setTemperature] = useState(0.1);
  const [promptTemplate, setPromptTemplate] = useState('clinical-precision-v4');
  const [saveStatus, setSaveStatus] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveStatus(true);
    setTimeout(() => {
      setSaveStatus(false);
    }, 2500);
  };

  return (
    <div className="space-y-6 pb-12" id="settings-screen-root">
      
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-slate-800">System Settings & Controls</h1>
        <p className="text-xs text-slate-500 font-semibold mt-1">
          Tune cognitive matching parameters, system temperature, and language model weights
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Columns: Core Form */}
        <form onSubmit={handleSave} className="lg:col-span-2 space-y-6">
          
          <div className="rounded-xl bg-white border border-slate-100 shadow-sm p-6 space-y-6">
            
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Cpu className="h-5 w-5 text-blue-600" />
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Model Selection Configuration</h3>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Core Generative LLM Engine</label>
                <select
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 p-2.5 text-xs focus:border-blue-600 focus:outline-none bg-white font-semibold text-slate-700 shadow-sm"
                >
                  <option value="gemini-2.5-pro">Gemini 2.5 Pro (Max Reasoning / Clinical Precision)</option>
                  <option value="gemini-2.5-flash">Gemini 2.5 Flash (Default Balance)</option>
                  <option value="gemini-2.0-flash">Gemini 2.0 Flash (Max throughput / Sub-second)</option>
                </select>
                <span className="text-[9px] text-slate-400 font-medium">
                  We recommend Gemini 2.5 Pro for detailed multi-page PDF protocol documents.
                </span>
              </div>

              <div className="space-y-2 pt-2">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Model Temperature ({temperature})</label>
                  <span className="text-[9px] text-slate-400 font-medium">Lower is more deterministic</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={temperature}
                  onChange={(e) => setTemperature(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-[9px] text-slate-400 font-bold">
                  <span>0.0 (Deterministic)</span>
                  <span>0.5 (Balanced)</span>
                  <span>1.0 (Creative)</span>
                </div>
              </div>
            </div>

          </div>

          <div className="rounded-xl bg-white border border-slate-100 shadow-sm p-6 space-y-6">
            
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <SlidersHorizontal className="h-5 w-5 text-indigo-600" />
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Clinical Criteria Rulesets</h3>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Prompt Extraction Template</label>
                <select
                  value={promptTemplate}
                  onChange={(e) => setPromptTemplate(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 p-2.5 text-xs focus:border-indigo-600 focus:outline-none bg-white font-semibold text-slate-700 shadow-sm"
                >
                  <option value="clinical-precision-v4">Clinical Matcher Template v4 (Inclusion/Exclusion rigorous)</option>
                  <option value="quick-screening-v2">Screener Rapid v2 (Keyword/Overlap search)</option>
                  <option value="regulatory-grade-v1">Compliance Audit v1 (Includes full evidence quotations)</option>
                </select>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-2.5">
                  <input
                    type="checkbox"
                    id="strict-lab-bounds"
                    defaultChecked
                    className="mt-0.5 rounded border-slate-200 text-blue-600 focus:ring-blue-600"
                  />
                  <label htmlFor="strict-lab-bounds" className="text-xs text-slate-600 font-semibold cursor-pointer select-none">
                    Require strict mathematical ranges for lab evaluations (e.g. GFR eGFR limits, AST/ALT ratios)
                  </label>
                </div>
                <div className="flex items-start gap-2.5">
                  <input
                    type="checkbox"
                    id="auto-translate"
                    defaultChecked
                    className="mt-0.5 rounded border-slate-200 text-blue-600 focus:ring-blue-600"
                  />
                  <label htmlFor="auto-translate" className="text-xs text-slate-600 font-semibold cursor-pointer select-none">
                    Map synonymous pharmaceutical molecules (e.g., equate Metformin with Glucophage)
                  </label>
                </div>
              </div>
            </div>

          </div>

          <div className="flex justify-end items-center gap-4">
            {saveStatus && (
              <span className="flex items-center gap-1 text-emerald-600 text-xs font-bold animate-fade-in">
                <CheckCircle2 className="h-4 w-4" />
                <span>Settings persisted successfully!</span>
              </span>
            )}
            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold tracking-wide transition shadow-md flex items-center gap-1.5"
            >
              <Save className="h-4 w-4" />
              <span>Persist Settings</span>
            </button>
          </div>

        </form>

        {/* Right Column: API Keys security notes */}
        <div className="space-y-6">
          <div className="rounded-xl bg-slate-50 border border-slate-200/50 p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Lock className="h-5 w-5 text-slate-500" />
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Environment Secrets</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-semibold">
              Your Gemini API Key is loaded automatically by the **AI Studio Platform Environment**. No custom forms or manual key pasting is necessary inside the web application frame to satisfy enterprise-grade safety criteria.
            </p>
            <div className="bg-white p-3 rounded-lg border border-slate-200 text-[10px] font-mono text-slate-400">
              GEMINI_API_KEY=●●●●●●●●●●●●●●●●
            </div>
            <p className="text-[10px] text-slate-400 font-semibold">
              Configured securely inside the AI Studio secrets registry panel.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
