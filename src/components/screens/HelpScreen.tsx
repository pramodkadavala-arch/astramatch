/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { HelpCircle, BookOpen, Sparkles, Activity, FileText, CheckCircle2, ShieldAlert } from 'lucide-react';

export default function HelpScreen() {
  const faqs = [
    {
      q: "How does Generative AI execute clinical matching?",
      a: "The cognitive AI parses the natural language of unstructured Electronic Health Records (EHR) and matches them against the explicit array boundaries specified in clinical trials. By converting medical assertions into semantic tokens, it calculates proximity alignment, ensuring that complex medical synonyms (e.g. 'adenocarcinoma' vs 'cancer') are recognized."
    },
    {
      q: "Does the system suffer from hallucinations?",
      a: "Our model leverages 'Retrieval-Augmented Grounding'. Every assertion must map directly to a sentence within the loaded EHR. If the model determines a criterion is met, it must provide a exact quotation from the clinical notes as citation. If no quotation is found, the system flags the criterion as 'unclear' instead of guessing."
    },
    {
      q: "How secure is patient data?",
      a: "For demonstration purposes, all data in this applet resides strictly in the local React runtime state and does not leave your sandbox container environment. In a real deployment, the system is fully containerized inside enterprise HIPAA-compliant Google Cloud systems with full OAuth data encryption."
    },
    {
      q: "Can I test other medical domains besides the preloaded ones?",
      a: "Yes! You can go to the 'Protocol' and 'Patients' tabs and manually paste any unstructured text or clinical trial notes from clinicaltrials.gov. Click 'Ingest' or 'Parse,' and the system will structure them dynamically."
    }
  ];

  return (
    <div className="space-y-6 pb-12" id="help-screen-root">
      
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-slate-800">Support & Documentation</h1>
        <p className="text-xs text-slate-500 font-semibold mt-1">
          Learn how the Clinical AI Matching engine works and review technical documentation
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: FAQ List */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">Frequently Asked Questions</h3>
          
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="rounded-xl bg-white border border-slate-100 p-5 shadow-sm space-y-2">
                <h4 className="text-xs font-bold text-slate-800 flex items-start gap-2">
                  <span className="h-5 w-5 rounded bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-[10px] shrink-0">Q</span>
                  <span>{faq.q}</span>
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed pl-7 font-semibold">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Processing Pipeline Map */}
        <div className="space-y-6">
          
          <div className="rounded-xl bg-white border border-slate-100 shadow-sm p-5 space-y-4">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1">
              <BookOpen className="h-4.5 w-4.5 text-blue-600" />
              <span>Matching Pipeline Stages</span>
            </h3>
            
            <div className="relative border-l border-slate-200 pl-4 ml-2 space-y-5">
              
              <div className="relative">
                <span className="absolute -left-[21px] top-0.5 h-3 w-3 rounded-full bg-blue-600 ring-4 ring-white"></span>
                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">Stage 1</span>
                <h4 className="text-xs font-bold text-slate-800 mt-0.5">Protocol Ingestion</h4>
                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                  Extracting nested eligibility parameters and structuring them into clean criteria arrays.
                </p>
              </div>

              <div className="relative">
                <span className="absolute -left-[21px] top-0.5 h-3 w-3 rounded-full bg-indigo-600 ring-4 ring-white"></span>
                <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">Stage 2</span>
                <h4 className="text-xs font-bold text-slate-800 mt-0.5">EHR Medical Parsing</h4>
                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                  Scanning Electronic Health Records to isolate diagnoses, active prescriptions, and lab thresholds.
                </p>
              </div>

              <div className="relative">
                <span className="absolute -left-[21px] top-0.5 h-3 w-3 rounded-full bg-cyan-600 ring-4 ring-white"></span>
                <span className="text-[10px] font-bold text-cyan-600 uppercase tracking-wider">Stage 3</span>
                <h4 className="text-xs font-bold text-slate-800 mt-0.5">Cognitive Mapping</h4>
                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                  Running a cross-examination to evaluate compliance of each criterion.
                </p>
              </div>

              <div className="relative">
                <span className="absolute -left-[21px] top-0.5 h-3 w-3 rounded-full bg-emerald-600 ring-4 ring-white"></span>
                <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Stage 4</span>
                <h4 className="text-xs font-bold text-slate-800 mt-0.5">Evidence Pinpointing</h4>
                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                  Extracting verbatim text snippets from patients’ files to substantiate each match verdict.
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
