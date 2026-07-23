/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Footer from './components/Footer';

// Screens
import DashboardScreen from './components/screens/DashboardScreen';
import ProtocolScreen from './components/screens/ProtocolScreen';
import PatientsScreen from './components/screens/PatientsScreen';
import ScreeningScreen from './components/screens/ScreeningScreen';
import ExplainableAIScreen from './components/screens/ExplainableAIScreen';
import AnalyticsScreen from './components/screens/AnalyticsScreen';
import DemoCasesScreen from './components/screens/DemoCasesScreen';
import SettingsScreen from './components/screens/SettingsScreen';
import HelpScreen from './components/screens/HelpScreen';

// Types and Demo Data
import { ClinicalTrial, PatientRecord, MatchResult } from './types';
import { DEMO_TRIALS, DEMO_PATIENTS, DEMO_MATCH_RESULTS } from './data/demoCases';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [selectedMatchId, setSelectedMatchId] = useState<string>('match-001');

  // Core application state
  const [trials, setTrials] = useState<ClinicalTrial[]>(DEMO_TRIALS);
  const [patients, setPatients] = useState<PatientRecord[]>(DEMO_PATIENTS);
  const [matches, setMatches] = useState<MatchResult[]>(DEMO_MATCH_RESULTS);

  // State handlers to add or delete entities
  const handleAddTrial = (newTrial: ClinicalTrial) => {
    setTrials((prev) => [newTrial, ...prev]);
  };

  const handleDeleteTrial = (id: string) => {
    setTrials((prev) => prev.filter((t) => t.id !== id));
  };

  const handleAddPatient = (newPatient: PatientRecord) => {
    setPatients((prev) => [newPatient, ...prev]);
  };

  const handleDeletePatient = (id: string) => {
    setPatients((prev) => prev.filter((p) => p.id !== id));
  };

  const handleAddMatch = (newMatch: MatchResult) => {
    setMatches((prev) => [newMatch, ...prev]);
    setSelectedMatchId(newMatch.id);
  };

  return (
    <div className={`min-h-screen flex text-slate-800 transition-colors duration-200 ${
      darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50'
    }`} id="main-app-container">
      
      {/* 1. Left Sidebar component */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* 2. Main Content Wrapper */}
      <div className="flex-1 pl-64 flex flex-col min-h-screen">
        
        {/* Upper Header panel */}
        <Header 
          darkMode={darkMode} 
          setDarkMode={setDarkMode} 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
        />

        {/* Inner Content Area */}
        <main className="flex-1 p-8 max-w-7xl w-full mx-auto" id="main-content-area">
          {activeTab === 'dashboard' && (
            <DashboardScreen
              setActiveTab={setActiveTab}
              trials={trials}
              patients={patients}
              matches={matches}
              onTriggerScreening={() => setActiveTab('screening')}
            />
          )}

          {activeTab === 'protocol' && (
            <ProtocolScreen
              trials={trials}
              onAddTrial={handleAddTrial}
              onDeleteTrial={handleDeleteTrial}
            />
          )}

          {activeTab === 'patients' && (
            <PatientsScreen
              patients={patients}
              onAddPatient={handleAddPatient}
              onDeletePatient={handleDeletePatient}
            />
          )}

          {activeTab === 'screening' && (
            <ScreeningScreen
              trials={trials}
              patients={patients}
              matches={matches}
              onAddMatch={handleAddMatch}
              setActiveTab={setActiveTab}
              setSelectedMatchId={setSelectedMatchId}
            />
          )}

          {activeTab === 'explainable' && (
            <ExplainableAIScreen
              matches={matches}
              trials={trials}
              patients={patients}
              selectedMatchId={selectedMatchId}
              setSelectedMatchId={setSelectedMatchId}
            />
          )}

          {activeTab === 'analytics' && (
            <AnalyticsScreen
              matches={matches}
              trials={trials}
              patients={patients}
            />
          )}

          {activeTab === 'demo' && (
            <DemoCasesScreen
              trials={trials}
              patients={patients}
              matches={matches}
              setActiveTab={setActiveTab}
              setSelectedMatchId={setSelectedMatchId}
            />
          )}

          {activeTab === 'settings' && <SettingsScreen />}

          {activeTab === 'help' && <HelpScreen />}
        </main>

        {/* Institutional Regulatory Disclaimer Footer */}
        <Footer />

      </div>

    </div>
  );
}
