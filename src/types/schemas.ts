// LTSS Coach TypeScript Schemas

export interface IntakePayload {
  // Basic Info (Step 1)
  age?: number;
  primary_diagnosis?: string;
  // Multi-select conditions (max 4)
  conditions_selected?: string[];
  state: string;
  zip: string;
  
  // Current Situation (Step 2)
  medicaid_status?: "not_applied" | "applied" | "currently_on" | "unknown";
  receiving_care?: "none" | "home_care" | "adult_day" | "facility";
  need_level: "light" | "medium" | "heavy";
  cognitive_impairment: boolean;
  
  // Family & Finances (Step 3)
  marital_status: "single" | "married_community_spouse";
  homeowner: boolean;
  home_value?: number;
  mortgage_owed?: number;
  income_bucket: "<1k" | "1-2k" | "2-3k" | "3-4k" | ">4k";
  assets_bucket: "<2k" | "2-10k" | "10-50k" | "50-100k" | ">100k";
  
  // Legacy fields for compatibility
  setting: "home" | "assisted_living" | "nursing_facility";
  transfers_60mo: boolean;
  medicare_status: "yes" | "no" | "unknown";
  veteran_status: "yes" | "no" | "unknown";
  
  // Exact financial values for precise spend-down calculations
  exact_income?: number;
  exact_assets?: number;
  
  // Enhanced data (optional)
  wants_enhanced_roadmap?: boolean;
  detailed_assets?: {
    checking_savings?: number;
    retirement_accounts?: number;
    investment_accounts?: number;
    life_insurance_cash?: number;
    vehicles?: number;
    other_property?: number;
    business_interests?: number;
  };
  home_details?: {
    primary_residence_value?: number;
    mortgage_balance?: number;
    other_real_estate_value?: number;
    lives_in_home?: boolean;
    spouse_will_remain?: boolean;
  };
  health_conditions?: {
    primary_diagnosis?: string;
    secondary_conditions?: string[];
    mobility_needs?: boolean;
    cognitive_decline_stage?: 'none' | 'mild' | 'moderate' | 'severe';
    expected_care_duration?: 'short_term' | 'long_term' | 'permanent';
  };
  
  // Care timeline fields
  years_since_symptoms?: number;
  years_since_diagnosis?: number;
  
  // Asset transfer history (5-year lookback)
  asset_transfers_5yr?: 'yes' | 'no' | 'not_sure';
}

export interface StateProfile {
  state_code: string;
  pathway: "income_cap" | "medically_needy" | "mixed";
  has_qit: boolean;
  transfer_lookback_months: number;
  spousal_protections_note: string;
  home_exemption_note: string;
  estate_recovery_note: string;
  setting_notes: {
    home: string;
    assisted_living: string;
    nursing_facility: string;
  };
  links: {
    ltss_overview: string;
    apply_or_contact: string;
    find_local_office: string;
  };
  sources: string[];
  last_updated: string;
  pathway_note?: string;
}

export interface ReferralContact {
  name: string;
  url: string;
  phone: string;
  description?: string;
}

export interface ReferralsDirectory {
  state_code: string;
  adrc_or_aaa: ReferralContact[];
  ship: ReferralContact[];
  legal_aid: ReferralContact[];
  cil: ReferralContact[];
  notes: string;
  zip_overrides?: Record<string, Partial<ReferralsDirectory>>;
}

export interface EvaluationResponse {
  likely_path: "income_cap_qit" | "medically_needy_spend_down" | "mixed_check_details";
  reason: string;
  key_flags: string[];
  blocking_factors: string[];
  spend_down_needed: boolean;
  qit_applicable: boolean;
  next_steps: string[];
  checklist: string[];
  referrals: {
    adrc_or_aaa: ReferralContact[];
    ship: ReferralContact[];
    legal_aid: ReferralContact[];
    cil: ReferralContact[];
  };
  disclaimers: string[];
  printable_plan_url?: string;
  
  // Enhanced personalized roadmap (optional)
  personalized_roadmap?: {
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
  };
}

// Settings and Feature Flags
export interface AppSettings {
  SAVE_ENABLED: boolean;
  PDF_ENABLED: boolean;
  LANGUAGES: string[];
}

// Form step types
export interface FormStep {
  id: string;
  title: string;
  description?: string;
  required: boolean;
}

// Analytics event types
export interface AnalyticsEvent {
  event_type: "page_view" | "form_completion" | "feedback" | "pdf_download";
  timestamp: string;
  metadata?: Record<string, any>;
}