/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ClinicalTrial {
  id: string;
  title: string;
  phase: string;
  sponsor: string;
  condition: string;
  summary: string;
  inclusionCriteria: string[];
  exclusionCriteria: string[];
  targetEnrollment: number;
  status: 'Active Recruiting' | 'Suspended' | 'Completed' | 'Draft';
  aiExtraction?: {
    documentName: string;
    documentSize: string;
    uploadDate: string;
    pages: number;
    age: string;
    gender: string;
    disease: string;
    diseaseStage: string;
    biomarkers: string;
    labValues: string;
    performanceStatus: string;
    pregnancy: string;
    previousTreatments: string;
    organFunction: string;
    confidenceScore: number;
  };
}

export interface LabResult {
  name: string;
  value: string;
  date: string;
}

export interface PatientRecord {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  condition: string;
  ehrText: string;
  diagnoses: string[];
  medications: string[];
  allergies: string[];
  labResults: LabResult[];
  dateOfBirth?: string;
  medicalHistory?: string[];
  vitalSigns?: {
    bloodPressure: string;
    heartRate: string;
    temperature: string;
    respiratoryRate: string;
    oxygenSaturation: string;
  };
  timeline?: {
    date: string;
    event: string;
    description: string;
    type: 'admission' | 'diagnosis' | 'lab' | 'treatment' | 'discharge';
  }[];
  uploadMeta?: {
    documentType: 'Clinical Notes' | 'Discharge Summary' | 'Lab Reports' | 'Pathology Report' | 'EHR';
    documentName: string;
    documentSize: string;
    uploadDate: string;
    confidenceScore: number;
  };
}

export interface CriteriaMatch {
  criterionText: string;
  isMet: 'met' | 'unmet' | 'unclear';
  evidence: string; // Quote from EHR
  explanation: string;
}

export interface MatchResult {
  id: string;
  trialId: string;
  patientId: string;
  overallScore: number; // 0 - 100 confidence/match score
  status: 'eligible' | 'ineligible' | 'borderline';
  inclusionMatches: CriteriaMatch[];
  exclusionMatches: CriteriaMatch[];
  summary: string;
  screenedAt: string;
}
