/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Bell, Search, ShieldAlert, Cpu, Activity, User, CheckCircle2, ChevronDown } from 'lucide-react';

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Header({ darkMode, setDarkMode, activeTab, setActiveTab }: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    {
      id: 'n1',
      title: 'Successful Match Detected',
      message: 'Sarah Jenkins matches 98% with NSCLC immunotherapy trial.',
      type: 'success',
      time: '2 mins ago'
    },
    {
      id: 'n2',
      title: 'Ineligible Alert',
      message: 'Robert Chen matched 25% due to EGFR exclusion criterion.',
      type: 'warning',
      time: '12 mins ago'
    },
    {
      id: 'n3',
      title: 'Protocol Parsed',
      message: 'New SGLT2 heart failure protocol parsed successfully.',
      type: 'info',
      time: '1 hour ago'
    }
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-100 bg-white/85 backdrop-blur-md transition-colors duration-200" id="app-header">
      <div className="flex h-16 items-center justify-between px-6">
        
        {/* Left Side: Brand Search */}
        <div className="flex flex-1 items-center gap-4">
          <div className="relative max-w-md w-full">
            <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
              <Search className="h-4 w-4" />
            </span>
            <input
              type="text"
              placeholder="Search protocol IDs, patients, biomarkers, or conditions..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600 transition-all"
              id="header-search-input"
            />
          </div>
          
          <div className="hidden lg:flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            <Activity className="h-3 w-3 animate-pulse" />
            <span>AI Environment: Ready</span>
          </div>
        </div>

        {/* Right Side: Navigation Utilities */}
        <div className="flex items-center gap-4">
          
          {/* Simulation Toggle */}
          <button
            onClick={() => {
              setDarkMode(!darkMode);
              // Notify via background or storage
            }}
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium border border-slate-200 hover:bg-slate-50 text-slate-700 transition"
            title="Toggle Clinical Theme Mode"
            id="theme-toggle-btn"
          >
            <span className="h-2 w-2 rounded-full bg-indigo-500"></span>
            <span>{darkMode ? 'Classic Light' : 'Deep Blue Navy'}</span>
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 rounded-lg border border-slate-100 hover:bg-slate-50 transition text-slate-600"
              id="notification-bell-btn"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white"></span>
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 rounded-xl border border-slate-100 bg-white p-2 shadow-xl animate-fade-in z-50">
                <div className="flex items-center justify-between px-3 py-2 border-b border-slate-100 mb-1">
                  <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">Clinical Alerts</span>
                  <span className="text-[10px] text-blue-600 cursor-pointer hover:underline">Mark all read</span>
                </div>
                <div className="space-y-1">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => {
                        setActiveTab('screening');
                        setShowNotifications(false);
                      }}
                      className="p-2.5 rounded-lg hover:bg-slate-50 cursor-pointer transition flex gap-2.5 text-left"
                    >
                      <div className="mt-0.5">
                        {n.type === 'success' && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
                        {n.type === 'warning' && <ShieldAlert className="h-4 w-4 text-amber-500" />}
                        {n.type === 'info' && <Cpu className="h-4 w-4 text-blue-500" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-slate-800 truncate">{n.title}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">{n.message}</div>
                        <div className="text-[9px] text-slate-400 mt-1">{n.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User Profile */}
          <div className="flex items-center gap-3 pl-2 border-l border-slate-100">
            <div className="flex flex-col items-end hidden sm:flex">
              <span className="text-xs font-bold text-slate-800">Dr. Pramod Kadavala</span>
              <span className="text-[10px] text-slate-500 font-medium">Principal Investigator</span>
            </div>
            <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white text-sm font-semibold shadow-inner">
              PK
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}
