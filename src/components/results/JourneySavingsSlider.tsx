import { useState, useMemo, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Calendar, DollarSign, Heart, Home, Shield, Users, Info, AlertCircle, Sparkles, Loader2 } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { supabase } from "@/integrations/supabase/client";
import careCostsData from "@/data/care_costs.json";
import diseaseData from "@/data/disease_timelines.json";
import stateProfiles from "@/data/state_profiles.json";

interface AIJourneyEstimate {
  estimatedMinYears: number;
  estimatedMaxYears: number;
  typicalYears: number;
  confidenceNote: string;
  ageAdjustmentNote: string;
  conditionNote: string;
  stageEstimate: string;
  isAIPowered: boolean;
  primaryCondition: string;
  inputAge: number;
}

interface JourneySavingsSliderProps {
  intakeData: any;
}

interface DiseaseInfo {
  name: string;
  duration_years_min: number;
  duration_years_max: number;
  duration_typical_min: number;
  duration_typical_max: number;
  onset_to_diagnosis_typical: number;
  progression: string;
  stages: string[];
  description: string;
  care_note: string;
}

// Diagnosis-specific care needs that explain what Level of Care requirements look like
const diagnosisCareNeeds: Record<string, { needs: string[] }> = {
  ftd_bvftd: {
    needs: [
      "Supervision for impaired judgment and decision-making",
      "Managing impulsive or socially inappropriate behaviors",
      "Handling possible physical aggression or agitation",
      "Oversight of finances and spending decisions",
      "Monitoring for safety due to lack of awareness of risks",
      "Support with eating (may overeat or eat non-food items)"
    ]
  },
  ftd_ppa: {
    needs: [
      "Communication support as speech becomes difficult",
      "Help understanding and following conversations",
      "Assistance with reading, writing, and phone use",
      "Managing frustration from communication challenges",
      "Supervision as cognitive decline progresses"
    ]
  },
  alzheimers: {
    needs: [
      "Memory support and reminders for daily tasks",
      "Supervision to prevent wandering and getting lost",
      "Help with bathing, dressing, and personal hygiene",
      "Medication management and doctor appointments",
      "Managing confusion, especially in evenings (sundowning)"
    ]
  },
  lewy_body: {
    needs: [
      "Managing visual hallucinations with calm reassurance",
      "Fall prevention due to movement difficulties",
      "Careful medication monitoring (very sensitive to certain drugs)",
      "Adapting to fluctuating alertness throughout the day",
      "Sleep safety due to vivid dreams and acting out"
    ]
  },
  parkinsons: {
    needs: [
      "Mobility support and fall prevention",
      "Help with fine motor tasks (buttons, eating)",
      "Timed medication administration",
      "Speech and swallowing support",
      "Cognitive support if dementia develops"
    ]
  },
  psp: {
    needs: [
      "Fall prevention (balance problems are common)",
      "Swallowing and eating support to prevent choking",
      "Eye care and reading assistance (gaze difficulties)",
      "Speech therapy and communication aids",
      "Help with all daily activities as mobility declines"
    ]
  },
  cbd: {
    needs: [
      "Assistance with one-sided movement difficulties",
      "Managing 'alien limb' movements safely",
      "Fall prevention as coordination declines",
      "Communication support as speech is affected",
      "Help with learned tasks that become difficult (apraxia)"
    ]
  },
  als: {
    needs: [
      "Progressive mobility support (wheelchair, lifts)",
      "Breathing assistance and respiratory care",
      "Feeding support or feeding tube management",
      "Communication devices as speech declines",
      "24/7 care as the disease progresses"
    ]
  },
  vascular_dementia: {
    needs: [
      "Adapting care after sudden changes (stepwise decline)",
      "Managing other health conditions (heart, blood pressure)",
      "Mobility support if strokes affected movement",
      "Cognitive support for planning and organization",
      "Emotional support for awareness of deficits"
    ]
  },
  stroke: {
    needs: [
      "Physical therapy and mobility support",
      "Speech and swallowing rehabilitation",
      "Assistance with one-sided weakness",
      "Cognitive rehabilitation if affected",
      "Preventing future strokes with medication and lifestyle"
    ]
  },
  other: {
    needs: [
      "Help with daily activities like bathing and dressing",
      "Medication management and health monitoring",
      "Supervision for safety if cognition is affected",
      "Mobility support and fall prevention",
      "Coordination of care with healthcare providers"
    ]
  }
};

export const JourneySavingsSlider = ({ intakeData }: JourneySavingsSliderProps) => {
  const stateCode = intakeData?.state || 'FL';
  const setting = intakeData?.setting || 'nursing_facility';
  const isMarried = intakeData?.marital_status === 'married_community_spouse';
  const isHomeowner = intakeData?.homeowner === true;
  const homeValue = intakeData?.home_value || 0;
  const mortgageBalance = intakeData?.mortgage_owed || intakeData?.mortgage_balance || 0;
  const userHomeEquity = Math.max(0, homeValue - mortgageBalance);
  const userAge = intakeData?.age || 75;
  
  // AI-powered journey estimate state
  const [aiEstimate, setAiEstimate] = useState<AIJourneyEstimate | null>(null);
  const [isLoadingEstimate, setIsLoadingEstimate] = useState(true);
  
  // Support multi-select conditions - use the most intensive condition for timeline
  const conditionsSelected = intakeData?.conditions_selected || [];
  const validConditions = conditionsSelected.filter((c: string) => c !== 'none' && c !== 'not_sure');
  const primaryDiagnosis = validConditions.length > 0 
    ? validConditions[0] 
    : (intakeData?.primary_diagnosis || 'other');
  
  const hasMultipleConditions = validConditions.length > 1;
  
  // Get disease duration info - use primary condition (fallback)
  const diseases = (diseaseData as any).diseases as Record<string, DiseaseInfo>;
  const diseaseInfo = diseases[primaryDiagnosis] || diseases['other'];
  
  // For multiple conditions, find the most intensive one (shortest typical duration = more intensive care)
  let effectiveDiseaseInfo = diseaseInfo;
  if (hasMultipleConditions) {
    let shortestTypicalMax = diseaseInfo.duration_typical_max;
    validConditions.forEach((cond: string) => {
      const info = diseases[cond];
      if (info && info.duration_typical_max < shortestTypicalMax) {
        effectiveDiseaseInfo = info;
        shortestTypicalMax = info.duration_typical_max;
      }
    });
  }
  
  // Fetch AI-powered journey estimate
  useEffect(() => {
    const fetchAIEstimate = async () => {
      try {
        setIsLoadingEstimate(true);
        const { data, error } = await supabase.functions.invoke('care-journey-estimate', {
          body: { intakeData }
        });
        
        if (error) {
          console.error('Error fetching AI estimate:', error);
          setAiEstimate(null);
        } else if (data) {
          console.log('AI Journey Estimate:', data);
          setAiEstimate(data);
        }
      } catch (err) {
        console.error('Failed to fetch AI estimate:', err);
        setAiEstimate(null);
      } finally {
        setIsLoadingEstimate(false);
      }
    };
    
    fetchAIEstimate();
  }, [intakeData?.age, primaryDiagnosis, intakeData?.years_since_symptoms, intakeData?.years_since_diagnosis]);
  
  // Use AI estimate if available, otherwise fall back to static calculation
  const yearsSinceSymptoms = intakeData?.years_since_symptoms;
  const yearsSinceDiagnosis = intakeData?.years_since_diagnosis;
  
  // Estimate time already in journey (fallback)
  let estimatedYearsIn = 0;
  if (yearsSinceSymptoms !== undefined && yearsSinceSymptoms !== null) {
    estimatedYearsIn = yearsSinceSymptoms;
  } else if (yearsSinceDiagnosis !== undefined && yearsSinceDiagnosis !== null) {
    estimatedYearsIn = yearsSinceDiagnosis + effectiveDiseaseInfo.onset_to_diagnosis_typical;
  }
  
  // Calculate remaining journey duration - use AI if available
  const typicalDuration = aiEstimate 
    ? aiEstimate.typicalYears 
    : (effectiveDiseaseInfo.duration_typical_min + effectiveDiseaseInfo.duration_typical_max) / 2;
  const maxDuration = aiEstimate 
    ? aiEstimate.estimatedMaxYears 
    : effectiveDiseaseInfo.duration_years_max;
  const minDuration = aiEstimate 
    ? aiEstimate.estimatedMinYears 
    : effectiveDiseaseInfo.duration_typical_min;
  const estimatedRemaining = Math.max(1, Math.round(typicalDuration));
  const maxRemaining = Math.max(estimatedRemaining, Math.round(maxDuration));
  
  // Slider default is the midpoint (balanced view of the journey)
  const midpointYear = Math.round((1 + maxRemaining) / 2);
  const [selectedYear, setSelectedYear] = useState([midpointYear]);
  
  // Update slider when AI estimate loads
  useEffect(() => {
    if (aiEstimate) {
      const newMidpoint = Math.round((1 + aiEstimate.estimatedMaxYears) / 2);
      setSelectedYear([newMidpoint]);
    }
  }, [aiEstimate]);
  
  const stateProfile = stateProfiles.find(s => s.state_code === stateCode);
  const stateCosts = (careCostsData.states as Record<string, any>)[stateCode] || careCostsData.national_median;
  
  // Calculate monthly care cost based on setting
  let monthlyCost = 0;
  let careType = '';
  
  switch (setting) {
    case 'nursing_facility':
      monthlyCost = stateCosts.nursing_home_semi_private || careCostsData.national_median.nursing_home_semi_private;
      careType = 'Nursing Home';
      break;
    case 'assisted_living':
      monthlyCost = stateCosts.assisted_living || careCostsData.national_median.assisted_living;
      careType = 'Assisted Living';
      break;
    case 'home':
      monthlyCost = stateCosts.home_health_aide || careCostsData.national_median.home_health_aide;
      careType = 'Home Care';
      break;
    default:
      monthlyCost = stateCosts.nursing_home_semi_private || careCostsData.national_median.nursing_home_semi_private;
      careType = 'Care';
  }
  
  const annualCareCost = monthlyCost * 12;
  
  // Calculate benefits at selected year
  const savings = useMemo(() => {
    const years = selectedYear[0];
    
    // Core Medicaid LTSS benefit
    const medicaidBenefit = annualCareCost * years;
    
    // Home equity protection - use user's actual equity (home value - mortgage) capped at state limit
    const stateHomeEquityLimit = stateProfile?.home_equity_limit || 730000;
    const hasUserEquityData = homeValue > 0;
    const actualUserEquity = userHomeEquity;
    // User's protected equity is the lesser of their actual equity or the state limit
    const protectedEquity = hasUserEquityData ? Math.min(actualUserEquity, stateHomeEquityLimit) : stateHomeEquityLimit;
    const isAboveStateLimit = hasUserEquityData && actualUserEquity > stateHomeEquityLimit;
    const homeEquityProtection = isHomeowner ? protectedEquity : 0;
    
    // Spousal resource allowance (if married) - one-time value
    const spousalProtection = isMarried ? 154140 : 0; // 2024 federal maximum
    
    // Family caregiver income potential (if home care option exists in state)
    // Typical rates: $12-25/hr depending on state, avg ~20 hrs/week
    const hasHomeCareProgram = stateProfile?.setting_notes?.home;
    const familyCaregiverHourlyLow = 12;
    const familyCaregiverHourlyHigh = 25;
    const familyCaregiverHoursPerWeek = 20;
    const familyCaregiverAnnualLow = familyCaregiverHourlyLow * familyCaregiverHoursPerWeek * 52;
    const familyCaregiverAnnualHigh = familyCaregiverHourlyHigh * familyCaregiverHoursPerWeek * 52;
    const familyCaregiverIncome = hasHomeCareProgram ? (familyCaregiverAnnualHigh * years) : 0;
    
    // Reduced lost wages for family (conservative estimate)
    const reducedLostWages = 15000 * years; // Avg annual wage impact
    
    return {
      medicaidBenefit,
      homeEquityProtection,
      stateHomeEquityLimit,
      actualUserEquity,
      hasUserEquityData,
      isAboveStateLimit,
      spousalProtection,
      familyCaregiverIncome,
      familyCaregiverAnnualLow,
      familyCaregiverAnnualHigh,
      reducedLostWages,
      total: medicaidBenefit + homeEquityProtection + spousalProtection + familyCaregiverIncome * 0.3 + reducedLostWages * 0.5,
    };
  }, [selectedYear, annualCareCost, isHomeowner, isMarried, stateProfile, userHomeEquity, homeValue]);
  
  const formatCurrency = (amount: number) => {
    if (amount >= 1000000) {
      return `$${(amount / 1000000).toFixed(1)}M`;
    }
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };
  
  const formatCurrencyFull = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };
  
  const fiveYearSavings = annualCareCost * Math.min(5, maxRemaining);
  const hasPersonalizedData = yearsSinceSymptoms !== undefined || yearsSinceDiagnosis !== undefined || userAge;
  
  // Display values - prefer AI estimate
  const displayMinYears = aiEstimate?.estimatedMinYears || minDuration;
  const displayMaxYears = aiEstimate?.estimatedMaxYears || maxDuration;
  const displayAge = aiEstimate?.inputAge || userAge;
  
  return (
    <Card className="p-4 sm:p-6 md:p-8 bg-gradient-to-br from-secondary/10 via-primary/5 to-background border-2 border-secondary/30 shadow-lg overflow-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
        <div>
          <h2 className="font-heading text-xl md:text-2xl font-bold text-foreground flex items-center gap-2">
            <TrendingUp className="w-5 h-5 md:w-6 md:h-6 text-secondary" />
            How Support Adds Up Over Time
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            {hasMultipleConditions 
              ? `Planning for your care journey with ${validConditions.length} conditions`
              : `Plan for your journey with ${effectiveDiseaseInfo.name}`
            }
          </p>
        </div>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Badge 
                variant="outline" 
                className={`self-start sm:self-auto ${aiEstimate?.isAIPowered ? 'bg-gradient-to-r from-violet-50 to-indigo-50 dark:from-violet-950/30 dark:to-indigo-950/30 border-violet-200 dark:border-violet-800' : ''}`}
              >
                {isLoadingEstimate ? (
                  <>
                    <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                    Estimating...
                  </>
                ) : aiEstimate?.isAIPowered ? (
                  <>
                    <Sparkles className="w-3 h-3 mr-1 text-violet-600 dark:text-violet-400" />
                    <span className="text-violet-700 dark:text-violet-300">
                      AI-Personalized: {displayMinYears}–{displayMaxYears} years
                    </span>
                  </>
                ) : (
                  <>
                    <Calendar className="w-3 h-3 mr-1" />
                    Typical {displayMinYears}–{displayMaxYears} year journey
                  </>
                )}
              </Badge>
            </TooltipTrigger>
            <TooltipContent className="max-w-xs">
              {aiEstimate ? (
                <div className="space-y-1 text-xs">
                  <p className="font-medium">AI-Powered Estimate for Age {displayAge}</p>
                  <p>{aiEstimate.ageAdjustmentNote}</p>
                  <p>{aiEstimate.conditionNote}</p>
                </div>
              ) : (
                <p>Based on typical patterns for this condition</p>
              )}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      
      {/* AI-powered estimate explanation */}
      {aiEstimate?.isAIPowered && !isLoadingEstimate && (
        <div className="mb-4 p-3 bg-gradient-to-r from-violet-50 to-indigo-50 dark:from-violet-950/20 dark:to-indigo-950/20 border border-violet-200 dark:border-violet-800 rounded-lg">
          <div className="flex items-start gap-2">
            <Sparkles className="w-4 h-4 text-violet-600 dark:text-violet-400 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-violet-800 dark:text-violet-300">
              <strong>Personalized for age {displayAge}:</strong> {aiEstimate.confidenceNote}
            </div>
          </div>
        </div>
      )}
      
      {/* Multi-condition note */}
      {hasMultipleConditions && (
        <div className="mb-4 p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-amber-800 dark:text-amber-300">
              <strong>Multiple conditions:</strong> When more than one condition is involved, care needs can change in less predictable ways. This estimate is based on typical patterns, but your journey may differ.
            </p>
          </div>
        </div>
      )}
      
      {/* Main Lifetime Value Display */}
      <div className="text-center mb-6 p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-secondary/20 to-secondary/10 border border-secondary/30">
        <p className="text-sm font-medium text-secondary uppercase tracking-wide mb-1">
          Estimated Lifetime Value
        </p>
        <p className="text-4xl sm:text-5xl md:text-6xl font-bold text-secondary leading-none">
          {formatCurrencyFull(savings.total)}
        </p>
        <p className="text-sm text-muted-foreground mt-2">
          Over {selectedYear[0]} year{selectedYear[0] !== 1 ? 's' : ''} of your care journey
        </p>
        
        {/* 5-Year reference (smaller) - improved formatting */}
        {selectedYear[0] > 5 && (
          <p className="text-sm text-muted-foreground mt-3 flex items-center justify-center gap-1.5">
            <DollarSign className="w-3.5 h-3.5" />
            <span>5-Year Total: <strong className="text-foreground">{formatCurrency(fiveYearSavings)}</strong> in care costs alone</span>
          </p>
        )}
      </div>
      
      {/* Interactive Slider */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs sm:text-sm font-medium text-muted-foreground">Year 1</span>
          <span className="text-xs sm:text-sm font-medium text-secondary">
            Viewing: {selectedYear[0]} year{selectedYear[0] !== 1 ? 's' : ''}
          </span>
          <span className="text-xs sm:text-sm font-medium text-muted-foreground">Year {maxRemaining}</span>
        </div>
        <Slider
          value={selectedYear}
          onValueChange={setSelectedYear}
          min={1}
          max={maxRemaining}
          step={1}
          className="w-full"
        />
        <div className="flex justify-between mt-1">
          <span className="text-[10px] text-muted-foreground">Early journey</span>
          <span className="text-[10px] text-muted-foreground">Full care timeline</span>
        </div>
      </div>
      
      {/* Benefit Breakdown Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
                <div className="flex items-center gap-2 mb-1">
                  <DollarSign className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-xs font-medium text-emerald-700 dark:text-emerald-300">Medicaid LTSS</span>
                </div>
                <p className="text-lg sm:text-xl font-bold text-emerald-600 dark:text-emerald-400">
                  {formatCurrency(savings.medicaidBenefit)}
                </p>
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <p>{careType} costs covered over {selectedYear[0]} years</p>
            </TooltipContent>
          </Tooltip>
          
          {isHomeowner && (
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
                  <div className="flex items-center gap-2 mb-1">
                    <Home className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    <span className="text-xs font-medium text-amber-700 dark:text-amber-300">Home Equity</span>
                  </div>
                  <p className="text-lg sm:text-xl font-bold text-amber-600 dark:text-amber-400">
                    {savings.hasUserEquityData 
                      ? formatCurrency(savings.homeEquityProtection)
                      : `Up to ${formatCurrency(savings.stateHomeEquityLimit)}`
                    }
                  </p>
                  <p className="text-[10px] text-amber-600/70 dark:text-amber-400/70 mt-0.5">
                    {savings.hasUserEquityData 
                      ? (savings.isAboveStateLimit 
                          ? `of your equity protected (${stateProfile?.state_name || stateCode} limit)`
                          : `your equity protected`)
                      : `protected in ${stateProfile?.state_name || stateCode}`
                    }
                  </p>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p>
                  {savings.hasUserEquityData 
                    ? (savings.isAboveStateLimit 
                        ? `Your home equity is ${formatCurrencyFull(savings.actualUserEquity)}, but ${stateProfile?.state_name || stateCode} protects up to ${formatCurrencyFull(savings.stateHomeEquityLimit)}`
                        : `Your ${formatCurrencyFull(savings.actualUserEquity)} in home equity is fully protected in ${stateProfile?.state_name || stateCode}`)
                    : `Your state protects up to ${formatCurrencyFull(savings.stateHomeEquityLimit)} in home equity while a spouse or dependent lives there`
                  }
                </p>
              </TooltipContent>
            </Tooltip>
          )}
          
          {isMarried && (
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800">
                  <div className="flex items-center gap-2 mb-1">
                    <Shield className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <span className="text-xs font-medium text-blue-700 dark:text-blue-300">Spouse Savings</span>
                  </div>
                  <p className="text-lg sm:text-xl font-bold text-blue-600 dark:text-blue-400">
                    {formatCurrency(savings.spousalProtection)}
                  </p>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p>Protected savings for community spouse (2024 federal max)</p>
              </TooltipContent>
            </Tooltip>
          )}
          
          {stateProfile?.setting_notes?.home && (
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800">
                  <div className="flex items-center gap-2 mb-1">
                    <Users className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                    <span className="text-xs font-medium text-rose-700 dark:text-rose-300">Family Care</span>
                  </div>
                  <p className="text-lg sm:text-xl font-bold text-rose-600 dark:text-rose-400">
                    ${savings.familyCaregiverAnnualLow / 1000}k–${savings.familyCaregiverAnnualHigh / 1000}k/yr
                  </p>
                  <p className="text-[10px] text-rose-600/70 dark:text-rose-400/70 mt-0.5">
                    typical pay range
                  </p>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p>Paid family caregiver programs typically pay $12–$25/hr for ~20 hrs/week</p>
              </TooltipContent>
            </Tooltip>
          )}
        </TooltipProvider>
      </div>
      
      {/* Short journey notice */}
      {maxRemaining <= 5 && (
        <div className="mb-6 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
          <div className="flex items-start gap-2">
            <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-amber-700 dark:text-amber-300">
              Based on your journey timeline, we're showing a shorter planning horizon. 
              Every year of support matters, and planning now can maximize benefits for this window.
            </p>
          </div>
        </div>
      )}
      
      {/* Plain-Language Explainer */}
      <div className="p-4 rounded-xl bg-muted/30 border mb-4">
        <p className="text-sm text-muted-foreground leading-relaxed">
          <strong className="text-foreground">What's included:</strong> This estimate includes the value of Medicaid long-term care services, 
          home equity protections, spousal wealth protections, family caregiving income opportunities, 
          and reduced lost work wages. Your plan is personalized to {diseaseInfo.name.toLowerCase()} and 
          {hasPersonalizedData ? ' where you are in the care journey' : ' typical progression patterns'}.
        </p>
      </div>
      
      {/* Diagnosis-Specific Care Needs Info Card */}
      {(() => {
        const careNeeds = diagnosisCareNeeds[primaryDiagnosis] || diagnosisCareNeeds['other'];
        return (
          <div className="p-4 rounded-xl bg-primary/5 border-2 border-primary/20">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h4 className="font-semibold text-foreground mb-2">
                  What Long-Term Care Involves for <span className="text-primary">{diseaseInfo.name}</span>
                </h4>
                <p className="text-xs text-muted-foreground mb-3">
                  Medicaid looks at whether someone needs hands-on help or supervision. Here's what that typically means for <strong className="text-foreground">{diseaseInfo.name}</strong>:
                </p>
                <ul className="space-y-1.5">
                  {careNeeds.needs.map((need, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-foreground">
                      <span className="text-primary mt-1.5 text-xs">•</span>
                      <span>{need}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-muted-foreground mt-3 italic">
                  These care needs are what Medicaid considers when determining "Level of Care" eligibility.
                </p>
              </div>
            </div>
          </div>
        );
      })()}
    </Card>
  );
};