// API service for evaluating LTSS eligibility and generating guidance
import { IntakePayload, EvaluationResponse, StateProfile } from "@/types/schemas";
import { generatePersonalizedRoadmap } from "@/lib/ai-roadmap";
import stateProfilesData from "@/data/state_profiles.json";
import referralsData from "@/data/referrals.json";

// Cast imported JSON to proper types
const stateProfiles = stateProfilesData as StateProfile[];
const referrals = referralsData as any[];

export async function evaluateEligibility(intake: IntakePayload): Promise<EvaluationResponse> {
  console.log('Evaluating eligibility for intake:', intake);
  
  // Validate required fields
  if (!intake.state || !intake.setting || !intake.marital_status) {
    console.error('Missing required fields:', { state: intake.state, setting: intake.setting, marital_status: intake.marital_status });
    throw new Error("Missing required fields");
  }

  console.log('Looking for state profile for:', intake.state);
  console.log('Available state profiles:', stateProfiles.map(p => p.state_code));

  // Get state profile
  const stateProfile = stateProfiles.find(
    (profile) => profile.state_code === intake.state
  );
  
  if (!stateProfile) {
    console.error('State not supported:', intake.state);
    console.error('Available states:', stateProfiles.map(p => p.state_code));
    throw new Error("State not supported");
  }

  console.log('Found state profile:', stateProfile);

  // Get referrals for state
  const stateReferrals = referrals.find(
    (ref) => ref.state_code === intake.state
  );

  console.log('Found state referrals:', stateReferrals);

  // Generate evaluation response
  return generateEvaluation(intake, stateProfile, stateReferrals);
}

export async function submitFeedback(feedback: { helpful: boolean; notes?: string }) {
  // Store feedback in localStorage for admin dashboard
  const timestamp = new Date().toISOString();
  const feedbackEntry = {
    helpful: feedback.helpful,
    notes: feedback.notes || '',
    timestamp,
  };
  
  // Get existing feedback
  const existingFeedback = localStorage.getItem('ltss-feedback');
  let feedbackList = [];
  
  try {
    feedbackList = existingFeedback ? JSON.parse(existingFeedback) : [];
  } catch (error) {
    console.error('Error parsing existing feedback:', error);
    feedbackList = [];
  }
  
  feedbackList.push(feedbackEntry);
  
  // Keep only last 500 feedback entries
  if (feedbackList.length > 500) {
    feedbackList = feedbackList.slice(-500);
  }
  
  localStorage.setItem('ltss-feedback', JSON.stringify(feedbackList));
  
  console.log("Feedback received:", {
    event_type: "feedback",
    helpful: feedback.helpful,
    notes: feedback.notes,
    timestamp,
  });
  
  return { success: true };
}

function generateEvaluation(
  intake: IntakePayload,
  stateProfile: StateProfile,
  stateReferrals: any
): EvaluationResponse {
  
  // Determine likely path based on state pathway
  let likely_path: EvaluationResponse['likely_path'];
  let reason: string;
  let qit_applicable = false;
  
  switch (stateProfile.pathway) {
    case "income_cap":
      likely_path = "income_cap_qit";
      qit_applicable = stateProfile.has_qit;
      reason = `Your state uses an income cap for ${intake.setting === 'nursing_facility' ? 'nursing facility' : 'long-term care'} Medicaid. ${qit_applicable ? 'A Qualified Income Trust (QIT) may help if your income exceeds the state cap.' : ''}`;
      break;
      
    case "medically_needy":
      likely_path = "medically_needy_spend_down";
      reason = `Your state uses a "medically needy" pathway, which allows you to "spend down" excess income on medical expenses to qualify for Medicaid.`;
      break;
      
    case "mixed":
      likely_path = "mixed_check_details";
      reason = `Your state has different rules for different types of care. ${stateProfile.pathway_note || 'Check with your local office for specific pathway requirements.'}`;
      qit_applicable = stateProfile.has_qit && intake.setting === 'nursing_facility';
      break;
      
    default:
      likely_path = "income_cap_qit";
      reason = "Unable to determine specific pathway. Please contact your local ADRC for guidance.";
  }

  // Identify key flags
  const key_flags: string[] = [];
  if (intake.homeowner) key_flags.push("homeowner");
  if (intake.marital_status === "married_community_spouse") key_flags.push("community_spouse");
  if (intake.transfers_60mo) key_flags.push("recent_transfers");
  if (intake.cognitive_impairment) key_flags.push("cognitive_impairment");
  if (intake.veteran_status === "yes") key_flags.push("veteran_benefits_possible");

  // Identify blocking factors (rough estimates)
  const blocking_factors: string[] = [];
  
  // Income analysis (very rough)
  if (["3-4k", ">4k"].includes(intake.income_bucket) && stateProfile.pathway === "income_cap") {
    blocking_factors.push("income_likely_over_cap");
  }
  
  // Asset analysis (very rough - SSI-like limits)
  if (intake.marital_status === "single" && ["50-100k", ">100k"].includes(intake.assets_bucket)) {
    blocking_factors.push("assets_above_individual_limit");
  } else if (intake.marital_status === "married_community_spouse" && intake.assets_bucket === ">100k") {
    blocking_factors.push("assets_may_exceed_spousal_limits");
  }
  
  // Transfer penalties
  if (intake.transfers_60mo) {
    blocking_factors.push("potential_transfer_penalties");
  }

  // Determine spend-down needed
  const spend_down_needed = blocking_factors.includes("assets_above_individual_limit") || 
                           blocking_factors.includes("assets_may_exceed_spousal_limits") ||
                           (stateProfile.pathway === "medically_needy");

  // Generate next steps
  const next_steps = generateNextSteps(intake, stateProfile, blocking_factors, qit_applicable);
  
  // Generate checklist
  const checklist = generateChecklist(intake, stateProfile);

  // Generate personalized roadmap if enhanced data provided
  let personalizedRoadmap;
  if (intake.wants_enhanced_roadmap) {
    console.log('Generating personalized roadmap for enhanced user');
    try {
      personalizedRoadmap = generatePersonalizedRoadmap(intake, intake, stateProfile);
      console.log('Generated roadmap:', personalizedRoadmap);
    } catch (error) {
      console.error('Failed to generate personalized roadmap:', error);
      // Continue without roadmap if generation fails
    }
  } else {
    console.log('User did not request enhanced roadmap');
  }

  return {
    likely_path,
    reason,
    key_flags,
    blocking_factors,
    spend_down_needed,
    qit_applicable,
    next_steps,
    checklist,
    referrals: stateReferrals || {
      adrc_or_aaa: [],
      ship: [],
      legal_aid: [],
      cil: []
    },
    disclaimers: [
      "This is an educational tool providing general guidance only. Not legal advice.",
      "Medicaid rules vary by state and county and change over time.",
      "Always consult with qualified professionals and official sources.",
      "We do not store your personal information by default."
    ],
    printable_plan_url: `/api/generate-pdf?session=${Date.now()}`,
    personalized_roadmap: personalizedRoadmap
  };
}

function generateNextSteps(
  intake: IntakePayload,
  stateProfile: StateProfile,
  blockingFactors: string[],
  qitApplicable: boolean
): string[] {
  const steps: string[] = [];
  
  // Primary contact step
  steps.push(
    `Contact your local Aging & Disability Resource Center (ADRC) to start the ${intake.setting === 'home' ? 'HCBS waiver' : 'long-term care Medicaid'} application process and discuss your care options.`
  );

  // Income-specific guidance
  if (blockingFactors.includes("income_likely_over_cap") && qitApplicable) {
    steps.push(
      "Ask about establishing a Qualified Income Trust (Miller Trust) to help meet income requirements."
    );
  }

  // Asset spend-down guidance
  if (blockingFactors.includes("assets_above_individual_limit") || 
      blockingFactors.includes("assets_may_exceed_spousal_limits")) {
    steps.push(
      "Consider spending down excess assets on permissible expenses such as medical care, home modifications, prepaid burial plans, or care services before applying."
    );
  }

  // Transfer penalty guidance
  if (blockingFactors.includes("potential_transfer_penalties")) {
    steps.push(
      "Gather documentation of all financial transfers in the past 60 months. Some transfers may be exempt or have exceptions."
    );
  }

  // Spousal protections
  if (intake.marital_status === "married_community_spouse") {
    steps.push(
      "Learn about spousal impoverishment protections that allow your spouse to keep income and assets above the basic limits."
    );
  }

  // Document gathering
  steps.push(
    "Gather required documents: Social Security cards, Medicare cards (if applicable), bank statements (60 months), income records, property deeds or lease agreements, insurance policies, and medical records documenting care needs."
  );

  // Care assessment
  if (intake.need_level === "light") {
    steps.push(
      "Request a functional assessment to document your activities of daily living (ADL) needs, as you may need to demonstrate a higher level of care need for Medicaid eligibility."
    );
  }

  return steps;
}

function generateChecklist(intake: IntakePayload, stateProfile: StateProfile): string[] {
  const checklist: string[] = [
    "List all monthly income sources with approximate amounts (Social Security, pensions, work income, etc.)",
    "List all bank accounts, investments, and assets with approximate current balances",
    "Document care needs: which activities of daily living require assistance and how often",
  ];

  if (intake.transfers_60mo) {
    checklist.push("List all gifts, transfers, or sales of assets for less than fair value in the past 60 months");
  }

  if (intake.homeowner) {
    checklist.push("Gather home deed, current market value estimate, and mortgage balance information");
  }

  if (intake.marital_status === "married_community_spouse") {
    checklist.push("List spouse's income and assets separately from your own");
  }

  if (intake.cognitive_impairment) {
    checklist.push("Document cognitive or memory issues with examples of safety concerns or supervision needs");
  }

  if (intake.medicare_status === "yes") {
    checklist.push("Bring Medicare card and information about current Medicare coverage and costs");
  }

  if (intake.veteran_status === "yes") {
    checklist.push("Bring DD-214 or other military service records to explore additional veteran benefits");
  }

  return checklist;
}