// Condition Taxonomy for Multi-Condition Logic
// Provides structured data for combining care needs across multiple conditions

export interface ConditionProfile {
  name: string;
  category_tags: ('cognitive' | 'mobility' | 'behavioral' | 'respiratory' | 'neurological' | 'cardiovascular' | 'chronic' | 'physical')[];
  care_impact: 'supervision' | 'hands_on_adl' | 'skilled_needs' | 'mixed';
  safety_flags: string[];
  progression_pattern: 'stable' | 'episodic' | 'progressive' | 'variable';
  care_weight: number; // 1-10, higher = more intensive care needs
}

export const CONDITION_TAXONOMY: Record<string, ConditionProfile> = {
  // Dementia & Cognitive Conditions
  alzheimers: {
    name: "Alzheimer's Disease",
    category_tags: ['cognitive', 'behavioral', 'neurological'],
    care_impact: 'mixed',
    safety_flags: ['wandering', 'fall_risk', 'medication_sensitivity', 'supervision_required'],
    progression_pattern: 'progressive',
    care_weight: 8
  },
  ftd_bvftd: {
    name: "Frontotemporal Dementia (bvFTD)",
    category_tags: ['cognitive', 'behavioral', 'neurological'],
    care_impact: 'supervision',
    safety_flags: ['impulsivity', 'poor_judgment', 'aggression_risk', 'supervision_required'],
    progression_pattern: 'progressive',
    care_weight: 9
  },
  ftd_ppa: {
    name: "Primary Progressive Aphasia (PPA)",
    category_tags: ['cognitive', 'neurological'],
    care_impact: 'supervision',
    safety_flags: ['communication_impairment', 'aspiration_risk'],
    progression_pattern: 'progressive',
    care_weight: 7
  },
  psp: {
    name: "Progressive Supranuclear Palsy (PSP)",
    category_tags: ['mobility', 'neurological', 'cognitive'],
    care_impact: 'hands_on_adl',
    safety_flags: ['fall_risk', 'aspiration_risk', 'vision_impairment'],
    progression_pattern: 'progressive',
    care_weight: 8
  },
  cbd: {
    name: "Corticobasal Degeneration (CBD)",
    category_tags: ['mobility', 'neurological', 'cognitive'],
    care_impact: 'hands_on_adl',
    safety_flags: ['fall_risk', 'coordination_impairment'],
    progression_pattern: 'progressive',
    care_weight: 8
  },
  vascular_dementia: {
    name: "Vascular Dementia",
    category_tags: ['cognitive', 'cardiovascular', 'neurological'],
    care_impact: 'mixed',
    safety_flags: ['fall_risk', 'stroke_risk', 'supervision_required'],
    progression_pattern: 'episodic',
    care_weight: 7
  },
  lewy_body: {
    name: "Lewy Body Dementia",
    category_tags: ['cognitive', 'behavioral', 'mobility', 'neurological'],
    care_impact: 'mixed',
    safety_flags: ['hallucinations', 'fall_risk', 'medication_sensitivity', 'sleep_disturbances'],
    progression_pattern: 'variable',
    care_weight: 8
  },
  dementia_other: {
    name: "Other Dementia",
    category_tags: ['cognitive', 'neurological'],
    care_impact: 'mixed',
    safety_flags: ['supervision_required', 'wandering'],
    progression_pattern: 'progressive',
    care_weight: 7
  },
  
  // Movement Disorders
  parkinsons: {
    name: "Parkinson's Disease",
    category_tags: ['mobility', 'neurological'],
    care_impact: 'hands_on_adl',
    safety_flags: ['fall_risk', 'medication_timing_critical', 'aspiration_risk'],
    progression_pattern: 'progressive',
    care_weight: 6
  },
  msa: {
    name: "Multiple System Atrophy (MSA)",
    category_tags: ['mobility', 'neurological', 'cardiovascular'],
    care_impact: 'hands_on_adl',
    safety_flags: ['fall_risk', 'blood_pressure_instability', 'aspiration_risk'],
    progression_pattern: 'progressive',
    care_weight: 8
  },
  huntingtons: {
    name: "Huntington's Disease",
    category_tags: ['mobility', 'cognitive', 'behavioral', 'neurological'],
    care_impact: 'mixed',
    safety_flags: ['fall_risk', 'aspiration_risk', 'psychiatric_symptoms'],
    progression_pattern: 'progressive',
    care_weight: 8
  },
  als: {
    name: "ALS (Lou Gehrig's Disease)",
    category_tags: ['mobility', 'respiratory', 'neurological', 'physical'],
    care_impact: 'skilled_needs',
    safety_flags: ['respiratory_failure_risk', 'aspiration_risk', 'rapid_progression'],
    progression_pattern: 'progressive',
    care_weight: 10
  },
  stroke: {
    name: "Stroke/CVA",
    category_tags: ['mobility', 'cognitive', 'neurological'],
    care_impact: 'hands_on_adl',
    safety_flags: ['fall_risk', 'aspiration_risk', 'recurrence_risk'],
    progression_pattern: 'variable',
    care_weight: 6
  },
  traumatic_brain_injury: {
    name: "Traumatic Brain Injury",
    category_tags: ['cognitive', 'behavioral', 'mobility', 'neurological'],
    care_impact: 'mixed',
    safety_flags: ['seizure_risk', 'impulsivity', 'supervision_required'],
    progression_pattern: 'variable',
    care_weight: 7
  },
  
  // Physical Conditions
  spinal_cord_injury: {
    name: "Spinal Cord Injury",
    category_tags: ['mobility', 'physical'],
    care_impact: 'hands_on_adl',
    safety_flags: ['skin_breakdown_risk', 'autonomic_dysreflexia'],
    progression_pattern: 'stable',
    care_weight: 7
  },
  muscular_dystrophy: {
    name: "Muscular Dystrophy",
    category_tags: ['mobility', 'respiratory', 'physical'],
    care_impact: 'hands_on_adl',
    safety_flags: ['fall_risk', 'respiratory_complications', 'cardiac_complications'],
    progression_pattern: 'progressive',
    care_weight: 7
  },
  multiple_sclerosis: {
    name: "Multiple Sclerosis",
    category_tags: ['mobility', 'cognitive', 'neurological', 'physical'],
    care_impact: 'mixed',
    safety_flags: ['fall_risk', 'fatigue', 'cognitive_changes'],
    progression_pattern: 'variable',
    care_weight: 6
  },
  
  // Chronic Conditions
  heart_failure: {
    name: "Congestive Heart Failure",
    category_tags: ['cardiovascular', 'chronic'],
    care_impact: 'hands_on_adl',
    safety_flags: ['fatigue', 'medication_management', 'symptom_monitoring'],
    progression_pattern: 'variable',
    care_weight: 6
  },
  heart_disease: {
    name: "Heart Disease",
    category_tags: ['cardiovascular', 'chronic'],
    care_impact: 'hands_on_adl',
    safety_flags: ['fatigue', 'medication_management', 'activity_limitations', 'symptom_monitoring'],
    progression_pattern: 'variable',
    care_weight: 5
  },
  copd: {
    name: "COPD/Lung Disease",
    category_tags: ['respiratory', 'chronic'],
    care_impact: 'hands_on_adl',
    safety_flags: ['respiratory_distress', 'oxygen_dependency', 'fatigue'],
    progression_pattern: 'progressive',
    care_weight: 6
  },
  diabetes_complications: {
    name: "Diabetes with Complications",
    category_tags: ['chronic'],
    care_impact: 'hands_on_adl',
    safety_flags: ['hypoglycemia_risk', 'wound_care', 'vision_impairment', 'kidney_complications'],
    progression_pattern: 'variable',
    care_weight: 5
  },
  kidney_disease: {
    name: "Kidney Disease",
    category_tags: ['chronic'],
    care_impact: 'hands_on_adl',
    safety_flags: ['dialysis_needs', 'dietary_restrictions', 'fatigue'],
    progression_pattern: 'progressive',
    care_weight: 6
  },
  cancer: {
    name: "Cancer",
    category_tags: ['chronic'],
    care_impact: 'mixed',
    safety_flags: ['treatment_side_effects', 'pain_management', 'fatigue'],
    progression_pattern: 'variable',
    care_weight: 7
  },
  
  // Other
  frailty: {
    name: "Age-related Frailty",
    category_tags: ['mobility', 'physical'],
    care_impact: 'hands_on_adl',
    safety_flags: ['fall_risk', 'fatigue', 'malnutrition_risk'],
    progression_pattern: 'progressive',
    care_weight: 5
  },
  mental_health: {
    name: "Mental Health Condition",
    category_tags: ['behavioral'],
    care_impact: 'supervision',
    safety_flags: ['psychiatric_symptoms', 'medication_management', 'supervision_required'],
    progression_pattern: 'variable',
    care_weight: 5
  },
  developmental_disability: {
    name: "Developmental Disability",
    category_tags: ['cognitive', 'physical'],
    care_impact: 'mixed',
    safety_flags: ['supervision_required', 'communication_challenges'],
    progression_pattern: 'stable',
    care_weight: 6
  },
  amputation: {
    name: "Amputation",
    category_tags: ['mobility', 'physical'],
    care_impact: 'hands_on_adl',
    safety_flags: ['fall_risk', 'prosthetic_care', 'skin_breakdown_risk'],
    progression_pattern: 'stable',
    care_weight: 5
  },
  other: {
    name: "Other Condition",
    category_tags: ['chronic'],
    care_impact: 'mixed',
    safety_flags: ['individual_assessment_needed'],
    progression_pattern: 'variable',
    care_weight: 5
  },
  none: {
    name: "No Specific Diagnosis",
    category_tags: [],
    care_impact: 'hands_on_adl',
    safety_flags: [],
    progression_pattern: 'variable',
    care_weight: 3
  },
  not_sure: {
    name: "Not Sure / Prefer Not to Say",
    category_tags: [],
    care_impact: 'mixed',
    safety_flags: [],
    progression_pattern: 'variable',
    care_weight: 3
  }
};

// Common interaction patterns between condition types
export const CONDITION_INTERACTIONS: Record<string, string[]> = {
  'cognitive+mobility': [
    "Memory issues combined with mobility challenges can increase fall risk and the need for constant supervision.",
    "When someone has both thinking and movement difficulties, they may not remember to use assistive devices safely."
  ],
  'cognitive+cardiovascular': [
    "Memory problems may make it harder to manage heart medications and recognize warning signs.",
    "Cardiovascular conditions require monitoring that becomes more difficult when cognition is affected."
  ],
  'mobility+respiratory': [
    "Limited mobility combined with breathing problems can increase fatigue and reduce independence.",
    "Both conditions may require careful pacing and assistance with daily activities."
  ],
  'mobility+cardiovascular': [
    "Heart conditions combined with mobility issues may increase fatigue and need for pacing during activities.",
    "Both conditions require careful monitoring during physical exertion."
  ],
  'behavioral+mobility': [
    "Behavioral changes combined with mobility issues may require more supervision for safety.",
    "Impulsive behaviors become more dangerous when combined with fall risk."
  ],
  'cognitive+behavioral': [
    "When both thinking and behavior are affected, supervision needs increase significantly.",
    "Safety planning becomes especially important when judgment and impulse control are both impaired."
  ],
  'respiratory+chronic': [
    "Multiple chronic conditions require coordinated care and careful medication management.",
    "Breathing difficulties may limit activity and increase care needs for other conditions."
  ],
  'progressive+progressive': [
    "When more than one condition is progressive, care needs may change more unpredictably.",
    "Planning ahead becomes even more important when multiple conditions are expected to advance."
  ]
};

// Helper function to identify primary drivers from selected conditions
export function identifyPrimaryDrivers(conditions: string[], needLevel: string, hasCognitiveImpairment: boolean): string[] {
  if (conditions.length === 0) return [];
  if (conditions.length === 1) return conditions;
  
  // Score each condition based on care weight and relevance
  const scoredConditions = conditions.map(conditionKey => {
    const condition = CONDITION_TAXONOMY[conditionKey];
    if (!condition) return { key: conditionKey, score: 0 };
    
    let score = condition.care_weight;
    
    // Boost cognitive/behavioral conditions if cognitive impairment is reported
    if (hasCognitiveImpairment && (condition.category_tags.includes('cognitive') || condition.category_tags.includes('behavioral'))) {
      score += 3;
    }
    
    // Boost based on need level
    if (needLevel === 'heavy') {
      if (condition.care_impact === 'skilled_needs' || condition.care_impact === 'hands_on_adl') {
        score += 2;
      }
    } else if (needLevel === 'medium') {
      if (condition.care_impact === 'supervision' || condition.care_impact === 'mixed') {
        score += 1;
      }
    }
    
    return { key: conditionKey, score };
  });
  
  // Sort by score and return top 2
  scoredConditions.sort((a, b) => b.score - a.score);
  return scoredConditions.slice(0, 2).map(c => c.key);
}

// Helper function to generate interaction notes
export function generateInteractionNotes(conditions: string[]): string[] {
  if (conditions.length < 2) return [];
  
  const notes: string[] = [];
  const profiles = conditions.map(c => CONDITION_TAXONOMY[c]).filter(Boolean);
  
  // Get unique category tags
  const allTags = new Set<string>();
  profiles.forEach(p => p.category_tags.forEach(t => allTags.add(t)));
  const tagArray = Array.from(allTags);
  
  // Check for common interaction patterns
  for (let i = 0; i < tagArray.length; i++) {
    for (let j = i + 1; j < tagArray.length; j++) {
      const key1 = `${tagArray[i]}+${tagArray[j]}`;
      const key2 = `${tagArray[j]}+${tagArray[i]}`;
      
      if (CONDITION_INTERACTIONS[key1]) {
        notes.push(...CONDITION_INTERACTIONS[key1]);
      } else if (CONDITION_INTERACTIONS[key2]) {
        notes.push(...CONDITION_INTERACTIONS[key2]);
      }
    }
  }
  
  // Check for multiple progressive conditions
  const progressiveCount = profiles.filter(p => p.progression_pattern === 'progressive').length;
  if (progressiveCount >= 2 && CONDITION_INTERACTIONS['progressive+progressive']) {
    notes.push(...CONDITION_INTERACTIONS['progressive+progressive']);
  }
  
  // Deduplicate and limit to 4 notes
  const uniqueNotes = [...new Set(notes)];
  return uniqueNotes.slice(0, 4);
}

// Helper function to combine care needs across conditions
export function combineCareNeeds(conditions: string[]): { adls: boolean; supervision: boolean; skilled: boolean; summary: string } {
  const profiles = conditions.map(c => CONDITION_TAXONOMY[c]).filter(Boolean);
  
  const hasADLNeeds = profiles.some(p => p.care_impact === 'hands_on_adl' || p.care_impact === 'mixed' || p.care_impact === 'skilled_needs');
  const hasSupervisionNeeds = profiles.some(p => 
    p.care_impact === 'supervision' || 
    p.care_impact === 'mixed' ||
    p.safety_flags.includes('supervision_required') ||
    p.safety_flags.includes('wandering') ||
    p.category_tags.includes('cognitive') ||
    p.category_tags.includes('behavioral')
  );
  const hasSkilledNeeds = profiles.some(p => 
    p.care_impact === 'skilled_needs' || 
    p.safety_flags.includes('respiratory_failure_risk') ||
    p.safety_flags.includes('dialysis_needs')
  );
  
  let summary = '';
  const parts: string[] = [];
  
  if (hasADLNeeds) parts.push('hands-on help with daily activities');
  if (hasSupervisionNeeds) parts.push('supervision for safety');
  if (hasSkilledNeeds) parts.push('skilled nursing needs');
  
  if (parts.length === 0) {
    summary = 'Care needs assessment recommended';
  } else if (parts.length === 1) {
    summary = `Primary needs: ${parts[0]}`;
  } else {
    const last = parts.pop();
    summary = `Primary needs: ${parts.join(', ')} and ${last}`;
  }
  
  return { adls: hasADLNeeds, supervision: hasSupervisionNeeds, skilled: hasSkilledNeeds, summary };
}

// Helper function to get condition names from keys
export function getConditionNames(conditionKeys: string[]): string[] {
  return conditionKeys
    .map(key => CONDITION_TAXONOMY[key]?.name || key)
    .filter(Boolean);
}

// Helper function to format conditions for display
export function formatConditionsForDisplay(conditionKeys: string[]): string {
  const names = getConditionNames(conditionKeys);
  if (names.length === 0) return '';
  if (names.length === 1) return names[0];
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  const last = names.pop();
  return `${names.join(', ')}, and ${last}`;
}
