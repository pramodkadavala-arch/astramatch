/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  LayoutDashboard,
  FileText,
  Users,
  Cpu,
  BrainCircuit,
  BarChart3,
  Beaker,
  Settings,
  HelpCircle,
  Stethoscope
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'protocol', label: 'Protocol', icon: FileText },
    { id: 'patients', label: 'Patients', icon: Users },
    { id: 'screening', label: 'AI Screening', icon: Cpu },
    { id: 'explainable', label: 'Explainable AI', icon: BrainCircuit },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'demo', label: 'Demo Cases', icon: Beaker },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'help', label: 'Help', icon: HelpCircle }
  ];

  return (
    <aside className="fixed inset-y-0 left-0 z-30 w-64 bg-[#0B1F3A] text-slate-100 flex flex-col justify-between border-r border-slate-800" id="sidebar-container">
      <div>
        {/* App Logo Area */}
        <div className="h-16 px-6 flex items-center gap-2.5 border-b border-slate-800">
          <div className="h-9 w-9 rounded-lg bg-gradient-to-tr from-blue-500 via-indigo-500 to-cyan-400 flex items-center justify-center shadow-lg">
            <Stethoscope className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-wide text-white uppercase leading-none">AstraMatch</h1>
            <span className="text-[10px] text-blue-300 font-semibold tracking-wider uppercase leading-none">Clinical AI Engine</span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="p-4 space-y-1.5 flex-1">
          <div className="px-3 mb-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            Match Operations
          </div>
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all duration-150 group text-left ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-900/40 border-l-4 border-cyan-400 pl-2.5'
                    : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                }`}
                id={`sidebar-item-${item.id}`}
              >
                <IconComponent className={`h-4.5 w-4.5 transition-transform duration-150 ${
                  isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'
                }`} />
                <span>{item.label}</span>
                {item.id === 'screening' && (
                  <span className="ml-auto bg-blue-500/20 text-cyan-300 text-[9px] px-1.5 py-0.5 rounded-full font-bold">
                    Core
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Sidebar Footer Info */}
      <div className="p-4 border-t border-slate-800 bg-slate-900/30">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-300">
            <Cpu className="h-4 w-4 text-cyan-400" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-300">AstraCore v1.4.0</div>
            <div className="text-[9px] text-slate-500 font-medium">Model: Gemini 2.0 Flash</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
