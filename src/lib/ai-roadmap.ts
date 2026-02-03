// AI-powered personalized roadmap generation
import { IntakePayload, StateProfile } from "@/types/schemas";
import { EnhancedIntakeData, PersonalizedRoadmap } from "@/types/enhanced";

export function generatePersonalizedRoadmap(
  basicIntake: IntakePayload,
  enhancedData: IntakePayload,
  stateProfile: StateProfile
): PersonalizedRoadmap {
  
  // Calculate total assets - use detailed if provided, otherwise estimate from buckets
  const totalAssets = enhancedData.detailed_assets ? 
    Object.values(enhancedData.detailed_assets).reduce((sum, val) => sum + (val || 0), 0) : 
    getEstimatedAssetsFromBucket(basicIntake.assets_bucket);
  
  const homeEquity = enhancedData.home_details ? 
    (enhancedData.home_details.primary_residence_value || 0) - (enhancedData.home_details.mortgage_balance || 0) :
    (basicIntake.homeowner ? 200000 : 0); // Default home equity estimate
  
  const isMarried = basicIntake.marital_status === 'married_community_spouse';
  const hasHome = enhancedData.home_details?.primary_residence_value > 0 || basicIntake.homeowner;
  const hasSpouseInHome = isMarried && (enhancedData.home_details?.spouse_will_remain ?? true);
  
  // Generate executive summary
  const executiveSummary = generateExecutiveSummary(basicIntake, enhancedData, totalAssets, homeEquity);
  
  // Generate asset protection strategy
  const assetProtectionStrategy = generateAssetProtectionStrategy(
    basicIntake, enhancedData, totalAssets, stateProfile
  );
  
  // Generate spend-down plan
  const spendDownPlan = generateSpendDownPlan(basicIntake, enhancedData, totalAssets, stateProfile);
  
  // Generate spousal protection strategy
  const spousaProtectionStrategy = isMarried ? 
    generateSpousaProtectionStrategy(basicIntake, enhancedData, totalAssets) : undefined;
  
  // Generate home protection strategy
  const homeProtectionStrategy = hasHome ? 
    generateHomeProtectionStrategy(enhancedData, hasSpouseInHome, homeEquity) : undefined;
  
  // Generate timeline and priorities
  const timelineAndPriorities = generateTimelineAndPriorities(basicIntake, enhancedData);
  
  // Calculate estimated savings
  const estimatedSavings = calculateEstimatedSavings(basicIntake, enhancedData, totalAssets);
  
  // Generate specific next steps
  const specificNextSteps = generateSpecificNextSteps(basicIntake, enhancedData, stateProfile);
  
  // Generate risk mitigation
  const riskMitigation = generateRiskMitigation(basicIntake, enhancedData);
  
  return {
    executive_summary: executiveSummary,
    asset_protection_strategy: assetProtectionStrategy,
    spend_down_plan: spendDownPlan,
    spousal_protection_strategy: spousaProtectionStrategy,
    home_protection_strategy: homeProtectionStrategy,
    timeline_and_priorities: timelineAndPriorities,
    estimated_savings: estimatedSavings,
    specific_next_steps: specificNextSteps,
    risk_mitigation: riskMitigation
  };
}

// Helper function to estimate assets from bucket selection
function getEstimatedAssetsFromBucket(bucket: string): number {
  switch (bucket) {
    case '<2k': return 1000;
    case '2-10k': return 6000;
    case '10-50k': return 30000;
    case '50-100k': return 75000;
    case '>100k': return 200000;
    default: return 0;
  }
}

function generateExecutiveSummary(
  intake: IntakePayload, 
  enhanced: EnhancedIntakeData, 
  totalAssets: number, 
  homeEquity: number
): string {
  const isMarried = intake.marital_status === 'married_community_spouse';
  const careType = intake.setting === 'nursing_facility' ? 'nursing home care' :
                   intake.setting === 'assisted_living' ? 'assisted living' : 'home-based care';
  
  const assetSummary = totalAssets > 100000 ? 'significant assets' :
                      totalAssets > 50000 ? 'moderate assets' : 'limited assets';
  
  const diagnosis = enhanced.health_conditions?.primary_diagnosis ? 
    ` with ${enhanced.health_conditions.primary_diagnosis.replace('_', ' ')}` : '';
  
  return `Based on your family's situation in ${intake.state}, you're planning for ${careType}${diagnosis} ${isMarried ? 'as a married couple' : 'as a single person'} with ${assetSummary} (approximately $${totalAssets.toLocaleString()}) ${homeEquity > 0 ? `and $${homeEquity.toLocaleString()} in home equity` : ''}. 

Your state uses ${intake.state === 'CA' || intake.state === 'NY' ? 'a medically needy pathway' : 'an income cap pathway'} for Medicaid eligibility. ${isMarried ? 'As a married couple, you have access to important spousal protection rules that can help preserve assets and income for the community spouse.' : ''} ${enhanced.health_conditions?.cognitive_decline_stage !== 'none' ? 'Given the cognitive impairment concerns, timing and legal protections become especially important.' : ''}

With proper planning, your family can potentially save tens of thousands of dollars while ensuring quality care and protecting your financial security.`;
}

function generateAssetProtectionStrategy(
  intake: IntakePayload,
  enhanced: EnhancedIntakeData,
  totalAssets: number,
  stateProfile: StateProfile
): string {
  const isMarried = intake.marital_status === 'married_community_spouse';
  const hasRetirement = (enhanced.detailed_assets?.retirement_accounts || 0) > 0;
  const hasInvestments = (enhanced.detailed_assets?.investment_accounts || 0) > 0;
  
  let strategy = `Your asset protection strategy should focus on maximizing exempt assets and utilizing available protections:\n\n`;
  
  if (isMarried) {
    strategy += `**Spousal Resource Allowance**: As a married couple, the community spouse can retain up to $154,140 (2024) in countable assets, plus additional amounts for generating minimum monthly income needs.\n\n`;
  }
  
  if (hasRetirement) {
    strategy += `**Retirement Account Protection**: Your retirement accounts ($${(enhanced.detailed_assets?.retirement_accounts || 0).toLocaleString()}) may have special protections. Converting some liquid assets to exempt retirement accounts could be beneficial if done properly and within legal timeframes.\n\n`;
  }
  
  if (totalAssets > (isMarried ? 150000 : 50000)) {
    strategy += `**Strategic Spend-Down**: With $${totalAssets.toLocaleString()} in assets, you'll need to spend down excess amounts. Focus on allowable expenses: medical care, home modifications for accessibility, prepaid burial plans, and debt payments.\n\n`;
  }
  
  if (enhanced.detailed_assets?.life_insurance_cash) {
    strategy += `**Life Insurance Planning**: Your life insurance cash value ($${enhanced.detailed_assets.life_insurance_cash.toLocaleString()}) counts as an asset. Consider whether conversion to a burial insurance or other exempt use makes sense.\n\n`;
  }
  
  strategy += `**Important**: All asset transfers must be done legally and with proper timing to avoid penalty periods. Recent transfers may have already triggered lookback penalties that need to be addressed.`;
  
  return strategy;
}

function generateSpendDownPlan(
  intake: IntakePayload,
  enhanced: EnhancedIntakeData,
  totalAssets: number,
  stateProfile: StateProfile
): string {
  const individualLimit = 2000;
  const marriedLimit = 154140; // Community spouse resource allowance
  const targetLimit = intake.marital_status === 'married_community_spouse' ? marriedLimit : individualLimit;
  const excessAssets = Math.max(0, totalAssets - targetLimit);
  
  if (excessAssets === 0) {
    return `Good news! Your current assets of $${totalAssets.toLocaleString()} are already within Medicaid limits. You may not need significant spend-down, but should still optimize your asset mix for maximum protection.`;
  }
  
  let plan = `You need to reduce your countable assets by approximately $${excessAssets.toLocaleString()} to reach Medicaid eligibility. Here's your strategic spend-down plan:\n\n`;
  
  plan += `**Priority 1 - Medical and Care Expenses** (No limit):\n`;
  plan += `• Pay for current medical bills, prescriptions, and care services\n`;
  plan += `• Consider purchasing medical equipment, mobility aids, or accessibility modifications\n`;
  plan += `• Pay for dental work, hearing aids, or other health needs\n\n`;
  
  plan += `**Priority 2 - Home Improvements** (Up to $${Math.min(excessAssets, 50000).toLocaleString()}):\n`;
  plan += `• Accessibility modifications (ramps, grab bars, stair lifts)\n`;
  plan += `• Home maintenance and repairs that increase safety\n`;
  plan += `• HVAC or other essential home improvements\n\n`;
  
  plan += `**Priority 3 - Prepaid Expenses** (Up to $${Math.min(excessAssets, 30000).toLocaleString()}):\n`;
  plan += `• Prepaid burial plans for both spouses (typically $10,000-15,000 each)\n`;
  plan += `• Prepaid care services or care insurance premiums\n`;
  plan += `• Vehicle replacement if current vehicle has high mileage\n\n`;
  
  if (intake.marital_status === 'married_community_spouse') {
    plan += `**Priority 4 - Spousal Income Generation** (Recommended):\n`;
    plan += `• Purchase immediate annuity for community spouse to generate monthly income\n`;
    plan += `• This can increase the asset allowance if spouse's income is below minimum needs\n\n`;
  }
  
  plan += `**Timeline**: Begin spend-down immediately but space payments over 2-3 months to avoid appearance of hasty disposal. Keep detailed records of all expenditures.`;
  
  return plan;
}

function generateSpousaProtectionStrategy(
  intake: IntakePayload,
  enhanced: EnhancedIntakeData,
  totalAssets: number
): string {
  let strategy = `As a married couple, you have important protections under federal spousal impoverishment rules:\n\n`;
  
  strategy += `**Asset Protection for Community Spouse**:\n`;
  strategy += `• Minimum protected amount: $31,290 (2024)\n`;
  strategy += `• Maximum protected amount: $154,140 (2024)\n`;
  strategy += `• May be able to retain more if needed to generate minimum monthly income\n\n`;
  
  strategy += `**Income Protection for Community Spouse**:\n`;
  strategy += `• Community spouse can keep all of their own income\n`;
  strategy += `• May be entitled to some of institutionalized spouse's income if community spouse income is below $3,853/month (2024)\n`;
  strategy += `• Shelter allowance may increase this amount if housing costs are high\n\n`;
  
  if (enhanced.home_details?.spouse_will_remain) {
    strategy += `**Home Protection**:\n`;
    strategy += `• Primary residence is completely exempt while community spouse lives there\n`;
    strategy += `• No equity limit when community spouse remains in home\n`;
    strategy += `• Home will be protected from estate recovery while spouse is alive\n\n`;
  }
  
  strategy += `**Strategic Recommendations**:\n`;
  strategy += `• Consider "asset shifting" - transferring assets from institutionalized spouse to community spouse\n`;
  strategy += `• Community spouse should retain maximum allowable assets\n`;
  strategy += `• May benefit from purchasing immediate annuity for community spouse to increase monthly income allowance\n`;
  strategy += `• Ensure all assets are properly titled to maximize protections`;
  
  return strategy;
}

function generateHomeProtectionStrategy(
  enhanced: EnhancedIntakeData,
  hasSpouseInHome: boolean,
  homeEquity: number
): string {
  const homeValue = enhanced.home_details?.primary_residence_value || 0;
  const mortgage = enhanced.home_details?.mortgage_balance || 0;
  
  let strategy = `Your home (valued at $${homeValue.toLocaleString()} with $${homeEquity.toLocaleString()} equity) requires specific protection strategies:\n\n`;
  
  if (hasSpouseInHome) {
    strategy += `**Complete Home Protection** (Spouse Remaining):\n`;
    strategy += `• Home is 100% exempt while community spouse lives there\n`;
    strategy += `• No equity limits apply in this situation\n`;
    strategy += `• Protected from estate recovery while community spouse is alive\n`;
    strategy += `• Consider life estate planning for long-term protection\n\n`;
  } else {
    strategy += `**Home Equity Limits** (No Spouse Remaining):\n`;
    strategy += `• Home exempt up to $688,000 equity (2024) if you intend to return\n`;
    strategy += `• Current equity of $${homeEquity.toLocaleString()} is ${homeEquity > 688000 ? 'ABOVE' : 'within'} the exempt limit\n`;
    if (homeEquity > 688000) {
      strategy += `• Consider paying down mortgage or making exempt home improvements\n`;
    }
    strategy += `• Must demonstrate intent to return home for exemption\n\n`;
  }
  
  if (mortgage > 0) {
    strategy += `**Mortgage Considerations**:\n`;
    strategy += `• Paying down mortgage reduces countable assets and increases exempt home equity\n`;
    strategy += `• Current mortgage of $${mortgage.toLocaleString()} could be paid down as part of spend-down strategy\n\n`;
  }
  
  strategy += `**Estate Recovery Planning**:\n`;
  strategy += `• ${hasSpouseInHome ? 'While protected during spouse\'s lifetime, p' : 'P'}lan for potential estate recovery after death\n`;
  strategy += `• Consider life estate, transfer to disabled child, or other legal protections\n`;
  strategy += `• Consult elder law attorney for advanced home protection strategies`;
  
  return strategy;
}

function generateTimelineAndPriorities(
  intake: IntakePayload,
  enhanced: EnhancedIntakeData
): string[] {
  const hasTransfers = intake.transfers_60mo;
  const needsSpendDown = enhanced.detailed_assets && 
    Object.values(enhanced.detailed_assets).reduce((sum, val) => sum + (val || 0), 0) > 50000;
  
  const timeline = [];
  
  timeline.push("**Immediate (Next 30 days)**: Contact local Aging & Disability Resource Center (ADRC) to begin application process and get current eligibility requirements");
  
  if (hasTransfers) {
    timeline.push("**Week 1-2**: Gather complete documentation of all asset transfers in past 60 months - this is critical for penalty period analysis");
  }
  
  timeline.push("**Week 2-3**: Schedule functional assessment to document care needs and ADL limitations");
  
  if (needsSpendDown) {
    timeline.push("**Month 1-2**: Begin strategic spend-down on allowable expenses (medical, home modifications, prepaid burial)");
  }
  
  timeline.push("**Month 1-2**: Consult with elder law attorney for complex planning strategies and asset protection");
  
  if (intake.marital_status === 'married_community_spouse') {
    timeline.push("**Month 2**: Complete spousal resource assessment and optimize asset allocation between spouses");
  }
  
  timeline.push("**Month 2-3**: Submit formal Medicaid application with all required documentation");
  
  timeline.push("**Ongoing**: Monitor application status and respond promptly to any requests for additional information");
  
  return timeline;
}

function calculateEstimatedSavings(
  intake: IntakePayload,
  enhanced: EnhancedIntakeData,
  totalAssets: number
): { without_planning: number; with_planning: number; potential_savings: number } {
  
  // Estimate care costs based on setting and state
  const monthlyCareCost = intake.setting === 'nursing_facility' ? 8000 :
                         intake.setting === 'assisted_living' ? 5000 : 3000;
  
  const yearsOfCare = enhanced.health_conditions?.expected_care_duration === 'short_term' ? 2 :
                     enhanced.health_conditions?.expected_care_duration === 'long_term' ? 4 : 6;
  
  const totalCareCosts = monthlyCareCost * 12 * yearsOfCare;
  
  // Without planning: pay privately until assets depleted
  const withoutPlanning = Math.min(totalAssets + totalCareCosts, totalCareCosts);
  
  // With planning: protected assets + reduced private pay period
  const protectedAssets = intake.marital_status === 'married_community_spouse' ? 
    Math.min(totalAssets * 0.6, 150000) : 
    Math.min(totalAssets * 0.3, 50000);
  
  const withPlanning = Math.max(0, totalAssets - protectedAssets) + (monthlyCareCost * 6); // 6 months private pay
  
  const potentialSavings = withoutPlanning - withPlanning;
  
  return {
    without_planning: withoutPlanning,
    with_planning: withPlanning,
    potential_savings: Math.max(0, potentialSavings)
  };
}

function generateSpecificNextSteps(
  intake: IntakePayload,
  enhanced: EnhancedIntakeData,
  stateProfile: StateProfile
): string[] {
  const steps = [];
  
  steps.push("Call your local ADRC at [phone number from referrals] to schedule initial eligibility consultation");
  
  if (enhanced.health_conditions?.primary_diagnosis) {
    steps.push(`Request functional assessment focusing on your ${enhanced.health_conditions.primary_diagnosis.replace('_', ' ')} care needs`);
  }
  
  if (enhanced.detailed_assets && Object.values(enhanced.detailed_assets).some(val => (val || 0) > 0)) {
    steps.push("Schedule appointment with elder law attorney to review detailed asset protection strategies");
  }
  
  if (intake.transfers_60mo) {
    steps.push("Compile complete records of all asset transfers, gifts, and sales below fair market value for past 60 months");
  }
  
  if (enhanced.home_details?.primary_residence_value) {
    steps.push("Obtain current home appraisal and mortgage statement for equity calculation");
  }
  
  if (intake.marital_status === 'married_community_spouse') {
    steps.push("Schedule spousal resource assessment to determine community spouse protected amounts");
  }
  
  steps.push("Begin gathering required documentation: 60 months of bank statements, income records, property deeds, insurance policies");
  
  return steps;
}

function generateRiskMitigation(
  intake: IntakePayload,
  enhanced: EnhancedIntakeData
): string[] {
  const risks = [];
  
  if (intake.transfers_60mo) {
    risks.push("**Transfer Penalty Risk**: Recent asset transfers may create penalty periods. Work with attorney to minimize or appeal penalties where possible.");
  }
  
  if (enhanced.health_conditions?.cognitive_decline_stage !== 'none') {
    risks.push("**Capacity Risk**: Document current cognitive capacity and consider power of attorney arrangements before further decline.");
  }
  
  if (enhanced.detailed_assets && Object.values(enhanced.detailed_assets).reduce((sum, val) => sum + (val || 0), 0) > 200000) {
    risks.push("**Asset Depletion Risk**: Significant assets require urgent protection planning to avoid spending entire inheritance on care costs.");
  }
  
  if (intake.setting === 'nursing_facility' && enhanced.health_conditions?.expected_care_duration === 'permanent') {
    risks.push("**Long-term Care Cost Risk**: Permanent nursing home placement can cost $100K+ annually. Medicaid qualification is essential for financial survival.");
  }
  
  if (intake.marital_status === 'married_community_spouse' && !enhanced.home_details?.spouse_will_remain) {
    risks.push("**Spousal Impoverishment Risk**: Community spouse may lose home and assets without proper planning. Maximize spousal protections immediately.");
  }
  
  risks.push("**Timing Risk**: Medicaid application process takes 2-6 months. Begin immediately to avoid gaps in coverage and ongoing private pay costs.");
  
  return risks;
}