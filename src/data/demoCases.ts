/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ClinicalTrial, PatientRecord, MatchResult } from '../types';

export const DEMO_TRIALS: ClinicalTrial[] = [
  {
    id: 'trial-001',
    title: 'Nivolumab Plus Ipivolumab in Patients with Advanced Non-Small Cell Lung Cancer (NSCLC)',
    phase: 'Phase III',
    sponsor: 'AstraZeneca Pharmaceuticals / Oncology Group',
    condition: 'Non-Small Cell Lung Cancer',
    summary: 'An open-label, randomized, multi-center study comparing the efficacy of Nivolumab in combination with Ipilimumab versus chemotherapy in subjects with previously untreated advanced non-small cell lung cancer with PD-L1 expression levels >= 1%.',
    inclusionCriteria: [
      'Histologically or cytologically confirmed Stage IV or recurrent Non-Small Cell Lung Cancer (NSCLC).',
      'No prior systemic chemotherapy or targeted therapy for advanced/metastatic disease.',
      'Tumor PD-L1 expression >= 1% as determined by an FDA-approved immunohistochemistry assay.',
      'Age >= 18 years at the time of screening.',
      'ECOG Performance Status of 0 or 1.',
      'Adequate organ function (creatinine clearance >= 50 mL/min, ALT/AST <= 3x ULN).'
    ],
    exclusionCriteria: [
      'Active, known, or suspected autoimmune disease (e.g., lupus, Crohn\'s disease).',
      'Presence of sensitizing EGFR mutations or ALK translocations (which would require targeted tyrosine kinase inhibitors).',
      'Active brain metastases or leptomeningeal disease.',
      'Known history of human immunodeficiency virus (HIV), active Hepatitis B or C.'
    ],
    targetEnrollment: 450,
    status: 'Active Recruiting'
  },
  {
    id: 'trial-002',
    title: 'SGLT2 Inhibitor Empagliflozin in Patients with Chronic Heart Failure and Preserved Ejection Fraction (HFpEF)',
    phase: 'Phase III',
    sponsor: 'Boehringer Ingelheim / Cardiometabolic Division',
    condition: 'Chronic Heart Failure',
    summary: 'A double-blind, randomized, placebo-controlled trial to evaluate the efficacy, safety, and tolerability of once-daily Empagliflozin 10mg in patients with chronic heart failure and preserved ejection fraction (EF > 40%), seeking to reduce cardiovascular death and heart failure hospitalization.',
    inclusionCriteria: [
      'Age >= 18 years.',
      'Chronic heart failure (NYHA Class II-IV) with preserved ejection fraction (LVEF > 40%).',
      'Elevated NT-proBNP > 300 pg/mL (or > 900 pg/mL in patients with atrial fibrillation).',
      'Evidence of structural heart disease (left ventricular hypertrophy or left atrial enlargement) within the past 12 months.'
    ],
    exclusionCriteria: [
      'Glomerular filtration rate (eGFR) < 20 mL/min/1.73m2 or requiring dialysis.',
      'Systolic blood pressure < 95 mmHg or >= 180 mmHg.',
      'Type 1 Diabetes Mellitus or history of diabetic ketoacidosis.',
      'Recent myocardial infarction, unstable angina, or coronary artery bypass graft (CABG) within 3 months.'
    ],
    targetEnrollment: 600,
    status: 'Active Recruiting'
  },
  {
    id: 'trial-003',
    title: 'Evaluating Semaglutide in Patients with Type 2 Diabetes and Moderate-to-Severe Chronic Kidney Disease',
    phase: 'Phase IIb',
    sponsor: 'Novo Nordisk / Endocrine Trials',
    condition: 'Type 2 Diabetes & CKD',
    summary: 'A randomized, double-blind trial to compare the therapeutic efficacy of once-weekly subcutaneous Semaglutide versus placebo in patients with Type 2 Diabetes and chronic kidney disease, assessing glycemic control and deceleration of renal decline.',
    inclusionCriteria: [
      'Diagnosis of Type 2 Diabetes Mellitus with HbA1c >= 7.0% and <= 10.0%.',
      'Chronic Kidney Disease defined by eGFR between 25 and 60 mL/min/1.73m2.',
      'Stable dose of metformin or insulin for at least 8 weeks prior to screening.',
      'BMI >= 25 kg/m2.'
    ],
    exclusionCriteria: [
      'Type 1 Diabetes Mellitus.',
      'History of pancreatitis (acute or chronic).',
      'End-stage renal disease (eGFR < 15 mL/min/1.73m2) or scheduled for kidney transplantation.',
      'Personal or family history of medullary thyroid carcinoma (MTC).'
    ],
    targetEnrollment: 300,
    status: 'Active Recruiting'
  }
];

export const DEMO_PATIENTS: PatientRecord[] = [
  {
    id: 'patient-101',
    name: 'Sarah Jenkins',
    age: 62,
    gender: 'Female',
    condition: 'Non-Small Cell Lung Cancer (NSCLC)',
    ehrText: `Patient Sarah Jenkins is a 62-year-old female presenting with a history of progressive cough, dyspnea, and unintended weight loss. 
Chest CT scan revealed a 4.2 cm mass in the right upper lobe with associated ipsilateral hilar lymphadenopathy.
Subsequent core needle biopsy of the lung mass confirmed Stage IV lung adenocarcinoma (Non-Small Cell Lung Cancer).
Molecular profiling reports: EGFR wild-type, ALK translocation negative, ROS1 negative. 
Immunohistochemistry for programmed death-ligand 1 (PD-L1) demonstrated high expression of 45% (TPS >= 1%).
Patient has no prior systemic chemotherapy or targeted therapies. Her only prior medical history is mild osteoarthritis, currently controlled with acetaminophen.
ECOG Performance Status is evaluated as 1 (fully ambulatory, restricted in physically strenuous activity).
Lab work shows adequate organ function with Creatinine Clearance calculated at 68 mL/min, AST at 28 U/L, and ALT at 32 U/L. No history of autoimmune conditions. HIV and Hepatitis screens are negative.`,
    diagnoses: ['Stage IV Lung Adenocarcinoma', 'Dyspnea on Exertion', 'Osteoarthritis of Knees'],
    medications: ['Acetaminophen 500mg PO PRN', 'Albuterol Inhaler 2 puffs QID PRN'],
    allergies: ['Penicillin (severe hives)'],
    dateOfBirth: '1964-03-24',
    medicalHistory: [
      'Mild osteoarthritis (controlled with acetaminophen)',
      'Osteoporosis (on Vitamin D supplements)',
      'Former light smoker (quit 15 years ago, 5 pack-years)'
    ],
    vitalSigns: {
      bloodPressure: '122/78 mmHg',
      heartRate: '72 bpm',
      temperature: '98.4 °F',
      respiratoryRate: '16 breaths/min',
      oxygenSaturation: '98% on Room Air'
    },
    timeline: [
      { date: '2026-05-10', event: 'Symptom Onset', description: 'Patient reports progressive dry cough and mild dyspnea during routine walks', type: 'diagnosis' },
      { date: '2026-05-24', event: 'Chest CT Scan', description: 'Discovered a 4.2 cm solid spidery mass in the right upper lobe with hilar lymph node swelling', type: 'lab' },
      { date: '2026-06-15', event: 'Biopsy Confirmation', description: 'Core needle biopsy under CT guidance confirms Lung Adenocarcinoma, Stage IV', type: 'diagnosis' },
      { date: '2026-06-18', event: 'Genetic Sequencing', description: 'Identified EGFR wild-type, ALK-negative, ROS1-negative, and high PD-L1 expression (45%)', type: 'lab' },
      { date: '2026-07-10', event: 'Clinical Trial Consultation', description: 'Referred to clinical trials unit for immunotherapy protocol matching due to high PD-L1 status', type: 'treatment' }
    ],
    uploadMeta: {
      documentType: 'Clinical Notes',
      documentName: 'sarah_jenkins_oncology_notes.txt',
      documentSize: '154 KB',
      uploadDate: 'July 22, 2026',
      confidenceScore: 98
    },
    labResults: [
      { name: 'PD-L1 Expression (TPS)', value: '45% (High)', date: '2026-06-15' },
      { name: 'EGFR Mutation Analysis', value: 'Wild-Type (Negative)', date: '2026-06-18' },
      { name: 'ALK Gene Rearrangement', value: 'Negative', date: '2026-06-18' },
      { name: 'eGFR (Kidney Filtration)', value: '68 mL/min/1.73m2', date: '2026-07-10' },
      { name: 'AST / ALT (Liver Enzymes)', value: '28 U/L / 32 U/L (Normal)', date: '2026-07-10' }
    ]
  },
  {
    id: 'patient-102',
    name: 'Arthur Pendelton',
    age: 74,
    gender: 'Male',
    condition: 'Chronic Heart Failure (HFpEF)',
    ehrText: `Arthur Pendelton, a 74-year-old male, presents for follow-up of chronic heart failure. 
He reports NYHA Class II dyspnea on exertion, with occasional mild bilateral ankle edema.
Transthoracic echocardiogram (TTE) performed 2 months ago demonstrated a left ventricular ejection fraction (LVEF) of 48%, indicating HF with preserved ejection fraction (HFpEF).
Significant left ventricular hypertrophy is present with a septal wall thickness of 1.3 cm, and moderate left atrial enlargement.
Lab findings: NT-proBNP is significantly elevated at 850 pg/mL. 
Renal panel shows eGFR at 45 mL/min/1.73m2. HbA1c is stable at 5.8%. 
Vitals: BP is stable at 128/72 mmHg. HR is 68 bpm (sinus rhythm).
Current medications include Lisinopril 10mg daily and Furosemide 20mg daily.
No history of active myocardial infarction within the last 12 months, no prior CABG, and no history of Type 1 or Type 2 Diabetes. No known medication allergies.`,
    diagnoses: ['Chronic Heart Failure (HFpEF)', 'Left Ventricular Hypertrophy', 'Essential Stage II Hypertension'],
    medications: ['Lisinopril 10mg PO Daily', 'Furosemide 20mg PO Daily', 'Atorvastatin 20mg PO Nightly'],
    allergies: ['No known drug allergies'],
    dateOfBirth: '1952-08-11',
    medicalHistory: [
      'Essential hypertension diagnosed in 2018',
      'Left ventricular septal thickening (1.3 cm)',
      'Gastroesophageal Reflux Disease (GERD)'
    ],
    vitalSigns: {
      bloodPressure: '128/72 mmHg',
      heartRate: '68 bpm',
      temperature: '97.9 °F',
      respiratoryRate: '14 breaths/min',
      oxygenSaturation: '96% on Room Air'
    },
    timeline: [
      { date: '2025-09-12', event: 'Hypertension Diagnosis', description: 'Diagnosed with Stage 1 systemic hypertension during outpatient visit', type: 'diagnosis' },
      { date: '2026-05-14', event: 'Echocardiogram Panel', description: 'Confirmed preserved LVEF of 48% with severe diastolic dysfunction and left atrial enlargement', type: 'lab' },
      { date: '2026-07-12', event: 'HFpEF Categorization', description: 'Patient symptoms classified as NYHA Class II Chronic Heart Failure with NT-proBNP of 850 pg/mL', type: 'diagnosis' }
    ],
    uploadMeta: {
      documentType: 'Discharge Summary',
      documentName: 'arthur_pendelton_discharge.pdf',
      documentSize: '242 KB',
      uploadDate: 'July 22, 2026',
      confidenceScore: 97
    },
    labResults: [
      { name: 'Left Ventricular Ejection Fraction (LVEF)', value: '48% (Preserved)', date: '2026-05-14' },
      { name: 'NT-proBNP Biomarker', value: '850 pg/mL (Elevated)', date: '2026-07-12' },
      { name: 'eGFR (Kidney Filtration)', value: '45 mL/min/1.73m2', date: '2026-07-12' },
      { name: 'HbA1c (Glycated Hemoglobin)', value: '5.8% (Normal)', date: '2026-07-12' }
    ]
  },
  {
    id: 'patient-103',
    name: 'Eleanor Vance',
    age: 68,
    gender: 'Female',
    condition: 'Type 2 Diabetes & CKD',
    ehrText: `Eleanor Vance is a 68-year-old female with a 15-year history of Type 2 Diabetes Mellitus and progressive diabetic nephropathy.
Most recent laboratory results reveal suboptimal glycemic control with an HbA1c of 8.2%.
Renal evaluation reveals a glomerular filtration rate (eGFR) of 18 mL/min/1.73m2, indicating Stage 4 Chronic Kidney Disease. 
Patient notes she has been feeling fatigued with mild peripheral edema. 
Current diabetic regimen consists of Metformin 1000mg twice daily and Glipizide 5mg daily.
She has a history of mild systemic lupus erythematosus (SLE) diagnosed 8 years ago, currently controlled with low-dose hydroxychloroquine.
No history of thyroid cancers or pancreatitis. Patient's BMI is 28.5 kg/m2.
Vitals: SBP is 142 mmHg, DBP is 85 mmHg.`,
    diagnoses: ['Type 2 Diabetes Mellitus', 'Stage 4 Chronic Kidney Disease', 'Systemic Lupus Erythematosus', 'Diabetic Nephropathy'],
    medications: ['Metformin 1000mg PO BID', 'Glipizide 5mg PO Daily', 'Hydroxychloroquine 200mg PO Daily', 'Lisinopril 20mg PO Daily'],
    allergies: ['Sulfa Drugs (severe rash)'],
    dateOfBirth: '1958-11-05',
    medicalHistory: [
      'Type 2 Diabetes Mellitus diagnosed in 2011',
      'Systemic Lupus Erythematosus (SLE) diagnosed in 2018',
      'Diabetic nephropathy with progressive stage 4 renal decline'
    ],
    vitalSigns: {
      bloodPressure: '142/85 mmHg',
      heartRate: '76 bpm',
      temperature: '98.1 °F',
      respiratoryRate: '17 breaths/min',
      oxygenSaturation: '97% on Room Air'
    },
    timeline: [
      { date: '2011-06-14', event: 'Diabetes Diagnosis', description: 'Diagnosed with Type 2 Diabetes Mellitus, initiated oral glycemic controls', type: 'diagnosis' },
      { date: '2018-02-19', event: 'Lupus Detection', description: 'Systemic lupus erythematosus confirmed, managed with low-dose Hydroxychloroquine', type: 'diagnosis' },
      { date: '2026-07-02', event: 'Nephropathy Progression', description: 'Suboptimal HbA1c (8.2%) with severe glomerular decline (eGFR 18), indicating Stage 4 CKD', type: 'lab' }
    ],
    uploadMeta: {
      documentType: 'Lab Reports',
      documentName: 'eleanor_vance_labreport.pdf',
      documentSize: '112 KB',
      uploadDate: 'July 22, 2026',
      confidenceScore: 95
    },
    labResults: [
      { name: 'HbA1c (Glycated Hemoglobin)', value: '8.2% (Elevated)', date: '2026-07-02' },
      { name: 'eGFR (Kidney Filtration)', value: '18 mL/min/1.73m2 (Critical)', date: '2026-07-02' },
      { name: 'Serum Creatinine', value: '2.4 mg/dL', date: '2026-07-02' },
      { name: 'BMI', value: '28.5 kg/m2', date: '2026-07-02' }
    ]
  },
  {
    id: 'patient-104',
    name: 'Robert Chen',
    age: 55,
    gender: 'Male',
    condition: 'Non-Small Cell Lung Cancer (NSCLC)',
    ehrText: `Robert Chen, a 55-year-old male, presents with dry cough and chest wall discomfort. 
Imaging confirms Stage IV non-small cell lung carcinoma. 
Biopsy of pleural fluid confirms adenocarcinoma histology.
Molecular diagnostics: EGFR mutation detected (exon 19 deletion), ALK negative.
PD-L1 immunohistochemistry indicates tumor proportion score (TPS) of 15%.
Patient has not received prior systemic therapies for metastatic disease. He has an ECOG performance status of 1.
No prior history of autoimmune disease or severe chronic illnesses. Hep B/C and HIV tests negative.
Renal function: Creatinine clearance is 75 mL/min. Hepatic enzymes: AST 22 U/L, ALT 19 U/L.`,
    diagnoses: ['Stage IV Lung Adenocarcinoma', 'EGFR Exon 19 Deletion Positive'],
    medications: ['Ibuprofen 400mg PO PRN'],
    allergies: ['Shellfish'],
    dateOfBirth: '1971-02-18',
    medicalHistory: [
      'No history of chronic cardiorespiratory disease',
      'No active autoimmune criteria declared'
    ],
    vitalSigns: {
      bloodPressure: '124/80 mmHg',
      heartRate: '75 bpm',
      temperature: '98.5 °F',
      respiratoryRate: '16 breaths/min',
      oxygenSaturation: '98% on Room Air'
    },
    timeline: [
      { date: '2026-06-25', event: 'Inital Evaluation', description: 'Patient presents with a persistent dry cough and focal chest wall pain', type: 'admission' },
      { date: '2026-07-01', event: 'Molecular Sequencing', description: 'Biopsy confirms lung adenocarcinoma, high-grade EGFR Exon 19 Deletion positive', type: 'lab' }
    ],
    uploadMeta: {
      documentType: 'Pathology Report',
      documentName: 'robert_chen_pathology_report.pdf',
      documentSize: '135 KB',
      uploadDate: 'July 22, 2026',
      confidenceScore: 96
    },
    labResults: [
      { name: 'EGFR Mutation', value: 'Positive (Exon 19 Deletion)', date: '2026-07-01' },
      { name: 'PD-L1 TPS', value: '15%', date: '2026-07-01' },
      { name: 'Creatinine Clearance', value: '75 mL/min', date: '2026-07-01' }
    ]
  }
];

export const DEMO_MATCH_RESULTS: MatchResult[] = [
  // Sarah Jenkins -> Trial 001 (PERFECT ELIGIBLE MATCH)
  {
    id: 'match-001',
    trialId: 'trial-001',
    patientId: 'patient-101',
    overallScore: 98,
    status: 'eligible',
    inclusionMatches: [
      {
        criterionText: 'Histologically or cytologically confirmed Stage IV or recurrent Non-Small Cell Lung Cancer (NSCLC).',
        isMet: 'met',
        evidence: 'core needle biopsy of the lung mass confirmed Stage IV lung adenocarcinoma (Non-Small Cell Lung Cancer).',
        explanation: 'The patient has pathologically confirmed adenocarcinoma of Stage IV NSCLC, satisfying this criterion.'
      },
      {
        criterionText: 'No prior systemic chemotherapy or targeted therapy for advanced/metastatic disease.',
        isMet: 'met',
        evidence: 'Patient has no prior systemic chemotherapy or targeted therapies.',
        explanation: 'Patient is treatment-naive for her advanced lung cancer, meeting this key trial prerequisite.'
      },
      {
        criterionText: 'Tumor PD-L1 expression >= 1% as determined by an FDA-approved immunohistochemistry assay.',
        isMet: 'met',
        evidence: 'PD-L1 demonstrated high expression of 45% (TPS >= 1%).',
        explanation: 'The tumor has strong PD-L1 expression of 45%, which is well above the required threshold of 1%.'
      },
      {
        criterionText: 'Age >= 18 years at the time of screening.',
        isMet: 'met',
        evidence: '62-year-old female... date of birth 1964',
        explanation: 'The patient is 62 years of age, matching the requirement of being an adult.'
      },
      {
        criterionText: 'ECOG Performance Status of 0 or 1.',
        isMet: 'met',
        evidence: 'ECOG Performance Status is evaluated as 1',
        explanation: 'Performance status is 1, which represents high baseline physical tolerance compatible with this regimen.'
      },
      {
        criterionText: 'Adequate organ function (creatinine clearance >= 50 mL/min, ALT/AST <= 3x ULN).',
        isMet: 'met',
        evidence: 'Creatinine Clearance calculated at 68 mL/min, AST at 28 U/L, and ALT at 32 U/L.',
        explanation: 'Creatinine clearance exceeds 50 mL/min and hepatic enzymes are well within 3 times the upper limit of normal.'
      }
    ],
    exclusionMatches: [
      {
        criterionText: 'Active, known, or suspected autoimmune disease (e.g., lupus, Crohn\'s disease).',
        isMet: 'met', // 'met' here means patient does NOT violate the exclusion criterion, so they are eligible
        evidence: 'No history of autoimmune conditions.',
        explanation: 'The patient has no autoimmune conditions, which is safe for immune checkpoint inhibitor trials.'
      },
      {
        criterionText: 'Presence of sensitizing EGFR mutations or ALK translocations.',
        isMet: 'met',
        evidence: 'EGFR wild-type, ALK translocation negative',
        explanation: 'No sensitizing driver mutations (EGFR/ALK) were detected, meaning checkpoint combination therapy is appropriate over targeted kinase inhibitors.'
      },
      {
        criterionText: 'Active brain metastases or leptomeningeal disease.',
        isMet: 'met',
        evidence: 'no evidence or complaints of metastatic neurological symptoms, chest CT scan described upper lobe focus.',
        explanation: 'No clinical documentation of brain or central nervous system metastases.'
      }
    ],
    summary: 'The patient Sarah Jenkins is a perfect candidate for Trial 001. She has untreated, advanced Stage IV adenocarcinoma (NSCLC) with high PD-L1 expression (45%), excellent performance status (ECOG 1), normal organ parameters, and is free of EGFR mutations or ALK translocations. She has no active autoimmune disease, which minimizes the safety risks associated with immunotherapy (Nivolumab and Ipilimumab combination).',
    screenedAt: '2026-07-22T21:40:00-07:00'
  },
  // Robert Chen -> Trial 001 (INELIGIBLE MATCH DUE TO EGFR MUTATION EXCLUSION)
  {
    id: 'match-002',
    trialId: 'trial-001',
    patientId: 'patient-104',
    overallScore: 25,
    status: 'ineligible',
    inclusionMatches: [
      {
        criterionText: 'Stage IV or recurrent Non-Small Cell Lung Cancer (NSCLC).',
        isMet: 'met',
        evidence: 'Imaging confirms Stage IV non-small cell lung carcinoma. Biopsy confirms adenocarcinoma.',
        explanation: 'The patient has Stage IV NSCLC, which satisfies this criterion.'
      },
      {
        criterionText: 'No prior systemic chemotherapy or targeted therapy for advanced/metastatic disease.',
        isMet: 'met',
        evidence: 'Patient has not received prior systemic therapies for metastatic disease.',
        explanation: 'The patient is treatment-naive, satisfying this eligibility rule.'
      },
      {
        criterionText: 'Tumor PD-L1 expression >= 1% as determined by an FDA-approved immunohistochemistry assay.',
        isMet: 'met',
        evidence: 'PD-L1 tumor proportion score (TPS) of 15%.',
        explanation: 'The PD-L1 TPS is 15%, which is >= 1% and therefore satisfies this standard.'
      }
    ],
    exclusionMatches: [
      {
        criterionText: 'Presence of sensitizing EGFR mutations or ALK translocations.',
        isMet: 'unmet', // violates exclusion
        evidence: 'EGFR mutation detected (exon 19 deletion)',
        explanation: 'The patient possesses a sensitizing EGFR mutation (Exon 19 deletion). Patients with these driver mutations must receive EGFR tyrosine kinase inhibitors (e.g., Osimertinib) rather than early immunotherapy combination, which makes him highly ineligible.'
      }
    ],
    summary: 'The patient Robert Chen is ineligible for Trial 001 due to a vital exclusion criterion violation. Molecular analysis revealed an EGFR Exon 19 deletion. Under clinical standards, patients with EGFR-positive advanced NSCLC must be treated with targeted tyrosine kinase inhibitors (TKIs) as first-line therapy, not immunotherapy, to prevent sub-optimal disease control and adverse toxicities.',
    screenedAt: '2026-07-22T21:45:00-07:00'
  },
  // Arthur Pendelton -> Trial 002 (EXCELLENT HFpEF MATCH)
  {
    id: 'match-003',
    trialId: 'trial-002',
    patientId: 'patient-102',
    overallScore: 96,
    status: 'eligible',
    inclusionMatches: [
      {
        criterionText: 'Age >= 18 years.',
        isMet: 'met',
        evidence: '74-year-old male',
        explanation: 'The patient is 74, satisfying the age requirement.'
      },
      {
        criterionText: 'Chronic heart failure (NYHA Class II-IV) with preserved ejection fraction (LVEF > 40%).',
        isMet: 'met',
        evidence: 'NYHA Class II dyspnea... left ventricular ejection fraction (LVEF) of 48% (HFpEF).',
        explanation: 'The patient presents with NYHA Class II symptoms and has a confirmed preserved LVEF of 48%.'
      },
      {
        criterionText: 'Elevated NT-proBNP > 300 pg/mL (or > 900 pg/mL in patients with atrial fibrillation).',
        isMet: 'met',
        evidence: 'NT-proBNP is significantly elevated at 850 pg/mL. Sinus rhythm (HR 68 bpm).',
        explanation: 'Patient has sinus rhythm and an NT-proBNP of 850 pg/mL, exceeding the 300 pg/mL requirement.'
      },
      {
        criterionText: 'Evidence of structural heart disease (left ventricular hypertrophy or left atrial enlargement).',
        isMet: 'met',
        evidence: 'left ventricular hypertrophy with a septal wall thickness of 1.3 cm, and moderate left atrial enlargement.',
        explanation: 'Clear documentation of hypertrophy and left atrial structural enlargement meets this criterion.'
      }
    ],
    exclusionMatches: [
      {
        criterionText: 'Glomerular filtration rate (eGFR) < 20 mL/min/1.73m2.',
        isMet: 'met',
        evidence: 'Renal panel shows eGFR at 45 mL/min/1.73m2.',
        explanation: 'eGFR of 45 is safely above the dialysis or severe dysfunction threshold of 20.'
      },
      {
        criterionText: 'Type 1 Diabetes Mellitus or history of diabetic ketoacidosis.',
        isMet: 'met',
        evidence: 'no history of Type 1 or Type 2 Diabetes.',
        explanation: 'Patient does not have diabetes, posing no diabetic ketoacidosis risks.'
      }
    ],
    summary: 'Arthur Pendelton is an outstanding candidate for this SGLT2 inhibitor (Empagliflozin) trial in heart failure with preserved ejection fraction (HFpEF). He meets all eligibility requirements, including NYHA class symptoms, LVEF in the HFpEF zone (48%), elevated biomarker NT-proBNP, and echocardiographic confirmation of left ventricular hypertrophy. He has no chronic kidney disease or blood pressure issues that exclude him.',
    screenedAt: '2026-07-22T21:50:00-07:00'
  },
  // Eleanor Vance -> Trial 003 (BORDERLINE OR INELIGIBLE DUE TO CRITICAL KIDNEY IMPAIRMENT)
  {
    id: 'match-004',
    trialId: 'trial-003',
    patientId: 'patient-103',
    overallScore: 40,
    status: 'ineligible',
    inclusionMatches: [
      {
        criterionText: 'Diagnosis of Type 2 Diabetes Mellitus with HbA1c >= 7.0% and <= 10.0%.',
        isMet: 'met',
        evidence: 'Type 2 Diabetes Mellitus... HbA1c of 8.2%.',
        explanation: 'Patient has active Type 2 diabetes with elevated glycated hemoglobin (8.2%), meeting the target glycemic range.'
      },
      {
        criterionText: 'BMI >= 25 kg/m2.',
        isMet: 'met',
        evidence: 'BMI is 28.5 kg/m2.',
        explanation: 'The patient is classified as overweight, matching the required metabolic baseline.'
      },
      {
        criterionText: 'Chronic Kidney Disease defined by eGFR between 25 and 60 mL/min/1.73m2.',
        isMet: 'unmet',
        evidence: 'eGFR of 18 mL/min/1.73m2',
        explanation: 'CRITICAL VALUE: The patient\'s eGFR is 18 mL/min/1.73m2, indicating Stage 4 Chronic Kidney Disease. This is below the required minimum of 25 for this trial protocol.'
      }
    ],
    exclusionMatches: [
      {
        criterionText: 'End-stage renal disease (eGFR < 15) or scheduled for transplantation.',
        isMet: 'met',
        evidence: 'eGFR is 18',
        explanation: 'Patient has not reached dialysis stage (eGFR < 15), but still fails the inclusion bracket.'
      }
    ],
    summary: 'Eleanor Vance is ineligible for Trial 003. Although she satisfies the Type 2 Diabetes criteria, her chronic kidney disease is too advanced (eGFR 18 mL/min/1.73m2) to meet the protocol\'s specified inclusion window of 25-60. Undergoing Semaglutide trials at this level of renal impairment without dedicated dose adjustments raises safety concerns, as defined by the protocol.',
    screenedAt: '2026-07-22T21:55:00-07:00'
  }
];
