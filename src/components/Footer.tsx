/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldAlert, Info } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-100 bg-white py-6 px-8 text-center" id="app-footer">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3.5 text-slate-500">
        <ShieldAlert className="h-5 w-5 text-amber-500 shrink-0" />
        <p className="text-xs font-semibold leading-normal">
          <strong className="text-slate-800">Educational Disclaimer:</strong> This application is for educational demonstration and simulation only. It is not intended for clinical decision-making, diagnosis, treatment, or real patient care.
        </p>
      </div>
      <div className="mt-3 text-[10px] text-slate-400 font-medium">
        © 2026 AstraZeneca / Oracle Health Labs Partner Program. All rights reserved. Built with Gemini AI.
      </div>
    </footer>
  );
}
