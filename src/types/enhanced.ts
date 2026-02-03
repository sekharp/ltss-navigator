// Enhanced personalization types

export interface EnhancedIntakeData {
  // Enhanced asset breakdown
  detailed_assets?: {
    checking_savings?: number;
    retirement_accounts?: number;
    investment_accounts?: number;
    life_insurance_cash?: number;
    vehicles?: number;
    other_property?: number;
    business_interests?: number;
  };
  
  // Home and property details
  home_details?: {
    primary_residence_value?: number;
    mortgage_balance?: number;
    other_real_estate_value?: number;
    lives_in_home?: boolean;
    spouse_will_remain?: boolean;
  };
  
  // Health conditions for targeted planning
  health_conditions?: {
    primary_diagnosis?: string;
    secondary_conditions?: string[];
    mobility_needs?: boolean;
    cognitive_decline_stage?: 'none' | 'mild' | 'moderate' | 'severe';
    expected_care_duration?: 'short_term' | 'long_term' | 'permanent';
  };
  
  // Enhanced personalization flag
  wants_enhanced_roadmap?: boolean;
}

export interface PersonalizedRoadmap {
  executive_summary: string;
  asset_protection_strategy: string;
  spend_down_plan: string;
  spousal_protection_strategy?: string;
  home_protection_strategy?: string;
  timeline_and_priorities: string[];
  estimated_savings: {
    without_planning: number;
    with_planning: number;
    potential_savings: number;
  };
  specific_next_steps: string[];
  risk_mitigation: string[];
}

export interface DiagnosisOption {
  value: string;
  label: string;
  category: 'neurological' | 'physical' | 'chronic' | 'other';
}

export const COMMON_DIAGNOSES: DiagnosisOption[] = [
  // Dementia & Alzheimer's
  { value: 'alzheimers', label: 'Alzheimer\'s Disease', category: 'neurological' },
  { value: 'ftd_bvftd', label: 'Frontotemporal Dementia (bvFTD)', category: 'neurological' },
  { value: 'ftd_ppa', label: 'Primary Progressive Aphasia (PPA)', category: 'neurological' },
  { value: 'psp', label: 'Progressive Supranuclear Palsy (PSP)', category: 'neurological' },
  { value: 'cbd', label: 'Corticobasal Degeneration (CBD)', category: 'neurological' },
  { value: 'vascular_dementia', label: 'Vascular Dementia', category: 'neurological' },
  { value: 'lewy_body', label: 'Lewy Body Dementia', category: 'neurological' },
  { value: 'dementia_other', label: 'Other Dementia', category: 'neurological' },
  
  // Movement disorders & neurological
  { value: 'parkinsons', label: 'Parkinson\'s Disease', category: 'neurological' },
  { value: 'huntingtons', label: 'Huntington\'s Disease', category: 'neurological' },
  { value: 'als', label: 'ALS (Lou Gehrig\'s Disease)', category: 'neurological' },
  { value: 'msa', label: 'Multiple System Atrophy (MSA)', category: 'neurological' },
  { value: 'stroke', label: 'Stroke/CVA', category: 'neurological' },
  { value: 'traumatic_brain_injury', label: 'Traumatic Brain Injury', category: 'neurological' },
  
  // Physical disabilities
  { value: 'spinal_cord_injury', label: 'Spinal Cord Injury', category: 'physical' },
  { value: 'amputation', label: 'Amputation', category: 'physical' },
  { value: 'muscular_dystrophy', label: 'Muscular Dystrophy', category: 'physical' },
  { value: 'multiple_sclerosis', label: 'Multiple Sclerosis', category: 'physical' },
  
  // Chronic conditions
  { value: 'diabetes_complications', label: 'Diabetes with Complications', category: 'chronic' },
  { value: 'heart_failure', label: 'Congestive Heart Failure', category: 'chronic' },
  { value: 'heart_disease', label: 'Heart Disease', category: 'chronic' },
  { value: 'copd', label: 'COPD/Lung Disease', category: 'chronic' },
  { value: 'kidney_disease', label: 'Kidney Disease', category: 'chronic' },
  { value: 'cancer', label: 'Cancer', category: 'chronic' },
  
  // Other
  { value: 'frailty', label: 'Age-related Frailty', category: 'other' },
  { value: 'mental_health', label: 'Mental Health Condition', category: 'other' },
  { value: 'developmental_disability', label: 'Developmental Disability', category: 'other' },
  { value: 'other', label: 'Other Condition', category: 'other' },
  { value: 'none', label: 'No Specific Diagnosis', category: 'other' },
  { value: 'not_sure', label: 'Not Sure / Prefer Not to Say', category: 'other' }
];
