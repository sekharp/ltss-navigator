import { Clock, Calendar, TrendingUp, Info } from "lucide-react";
import { Card } from "@/components/ui/card";
import { IntakePayload } from "@/types/schemas";
import diseaseData from "@/data/disease_timelines.json";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface CareTimelineEstimatorProps {
  intakeData: IntakePayload;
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

export const CareTimelineEstimator = ({ intakeData }: CareTimelineEstimatorProps) => {
  // Support both new conditions_selected array and legacy primary_diagnosis
  const conditions = intakeData.conditions_selected || [];
  const diagnosisValue = conditions.length > 0 
    ? conditions.find(c => c !== 'none' && c !== 'not_sure') 
    : (intakeData.primary_diagnosis || intakeData.health_conditions?.primary_diagnosis);

  if (!diagnosisValue || diagnosisValue === "none" || diagnosisValue === "not_sure") {
    return null;
  }

  const disease = (diseaseData.diseases as Record<string, DiseaseInfo>)[diagnosisValue];
  
  if (!disease) {
    return null;
  }

  // Calculate timeline based on inputs
  const yearsSinceSymptoms = intakeData.years_since_symptoms;
  const yearsSinceDiagnosis = intakeData.years_since_diagnosis;
  
  // Determine if we have personalized data
  const hasSymptomData = yearsSinceSymptoms !== undefined && yearsSinceSymptoms > 0;
  const hasDiagnosisData = yearsSinceDiagnosis !== undefined && yearsSinceDiagnosis >= 0;
  const hasPersonalizedData = hasSymptomData || hasDiagnosisData;
  
  // Calculate estimated years into the journey
  let estimatedYearsIn = 0;
  if (hasSymptomData) {
    estimatedYearsIn = yearsSinceSymptoms;
  } else if (hasDiagnosisData) {
    // Estimate time in journey = years since diagnosis + typical time from symptoms to diagnosis
    estimatedYearsIn = yearsSinceDiagnosis + disease.onset_to_diagnosis_typical;
  }

  // Calculate typical and personalized durations
  const typicalDurationMin = disease.duration_typical_min;
  const typicalDurationMax = disease.duration_typical_max;
  const typicalDurationMid = (typicalDurationMin + typicalDurationMax) / 2;
  
  // Calculate remaining years
  let estimatedRemainingMin = typicalDurationMin;
  let estimatedRemainingMax = typicalDurationMax;
  
  if (hasPersonalizedData) {
    estimatedRemainingMin = Math.max(1, typicalDurationMin - estimatedYearsIn);
    estimatedRemainingMax = Math.max(1, typicalDurationMax - estimatedYearsIn);
  }
  
  // Determine journey stage based on progress
  const progressPercent = hasPersonalizedData 
    ? Math.min(100, Math.max(0, (estimatedYearsIn / typicalDurationMid) * 100))
    : 0;
  
  let stage: "early" | "middle" | "late" = "early";
  if (progressPercent > 66) {
    stage = "late";
  } else if (progressPercent > 33) {
    stage = "middle";
  }

  const stageLabels = {
    early: "Early Stage",
    middle: "Middle Stage", 
    late: "Later Stage"
  };

  const stageColors = {
    early: "text-emerald-600 dark:text-emerald-400",
    middle: "text-amber-600 dark:text-amber-400",
    late: "text-rose-600 dark:text-rose-400"
  };

  // Format the remaining time message
  const remainingMessage = estimatedRemainingMin === estimatedRemainingMax
    ? `~${estimatedRemainingMax} years`
    : `${estimatedRemainingMin}–${estimatedRemainingMax} years`;
  
  // Default duration display
  const defaultDurationRange = `${typicalDurationMin}–${typicalDurationMax} years`;

  return (
    <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5 dark:from-primary/10 dark:to-secondary/10">
      <div className="p-5 sm:p-6">
        <div className="flex items-start gap-3 mb-5">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Clock className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-heading text-lg font-semibold text-foreground">
              Your Care Timeline
            </h3>
            <p className="text-sm text-muted-foreground">
              Based on {disease.name} typical progression
            </p>
          </div>
        </div>

        {/* Timeline Visualization */}
        <div className="mb-6">
          <div className="relative">
            {/* Timeline bar */}
            <div className="h-3 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-emerald-500 via-amber-500 to-rose-500 rounded-full transition-all duration-500"
                style={{ width: "100%" }}
              />
            </div>
            
            {/* Progress marker */}
            {hasPersonalizedData && (
              <div 
                className="absolute top-1/2 -translate-y-1/2 transition-all duration-500"
                style={{ left: `${Math.min(95, Math.max(5, progressPercent))}%` }}
              >
                <div className="relative">
                  <div className="w-5 h-5 bg-background border-3 border-primary rounded-full shadow-lg flex items-center justify-center">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                  </div>
                  <div className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap">
                    <span className="text-xs font-medium bg-primary text-primary-foreground px-2 py-0.5 rounded">
                      Now
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Labels */}
            <div className="flex justify-between mt-2 text-xs text-muted-foreground">
              <span>First symptoms</span>
              <span>Typical duration ({disease.duration_typical_min}–{disease.duration_typical_max} yrs)</span>
            </div>
          </div>
        </div>

        {/* Key Stats - Aligned on same row */}
        <div className={`grid gap-4 mb-5 ${hasPersonalizedData ? 'grid-cols-3' : 'grid-cols-2'}`}>
          {/* Only show Time in journey if we have personalized data */}
          {hasPersonalizedData && (
            <div className="bg-background/60 rounded-lg p-3 flex flex-col items-center justify-center">
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Time in journey</span>
              </div>
              <p className="text-lg font-bold text-foreground">
                ~{Math.round(estimatedYearsIn)} years
              </p>
            </div>
          )}
          
          <div className="bg-background/60 rounded-lg p-3 flex flex-col items-center justify-center">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <TrendingUp className="w-4 h-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Current stage</span>
            </div>
            <p className={`text-lg font-bold ${hasPersonalizedData ? stageColors[stage] : stageColors.early}`}>
              {hasPersonalizedData ? stageLabels[stage] : stageLabels.early}
            </p>
          </div>
          
          <div className="bg-background/60 rounded-lg p-3 flex flex-col items-center justify-center">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Est. care duration</span>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    <Info className="w-3 h-3 text-muted-foreground" />
                  </TooltipTrigger>
                  <TooltipContent className="max-w-xs">
                    <p className="text-xs">
                      This is a rough estimate based on typical progression. 
                      Individual experiences vary significantly.
                    </p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <p className="text-lg font-bold text-foreground">
              {hasPersonalizedData ? remainingMessage : defaultDurationRange}
            </p>
          </div>
        </div>

        {/* Message - always show something meaningful */}
        <div className={`rounded-lg p-4 border ${hasPersonalizedData ? 'bg-secondary/10 border-secondary/20' : 'bg-muted/50 border-border'}`}>
          {hasPersonalizedData ? (
            <>
              <p className="text-sm text-foreground leading-relaxed">
                Based on {hasSymptomData ? `${yearsSinceSymptoms} years since symptoms first appeared` : `${yearsSinceDiagnosis} years since diagnosis`} and typical {disease.name} progression, 
                you're approximately <strong>{Math.round(estimatedYearsIn)} years into this journey</strong>.
              </p>
              <p className="text-sm text-foreground mt-2 leading-relaxed">
                The care journey typically spans <strong>{typicalDurationMin}–{typicalDurationMax} years</strong> from first symptoms.
                {estimatedRemainingMin > 0 && (
                  <> We estimate <strong>{remainingMessage} of care needs remain</strong>, though every situation is unique.</>
                )}
              </p>
              <p className="text-sm text-muted-foreground mt-3">
                We'll help you prepare with personalized steps, financial planning, and support resources.
              </p>
            </>
          ) : (
            <div className="flex items-start gap-2">
              <Info className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm text-foreground">
                  Based on typical {disease.name} progression, the care journey spans{" "}
                  <strong>{typicalDurationMin}–{typicalDurationMax} years</strong> from when symptoms first appear.
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  To get a personalized timeline estimate, you can add details about when symptoms first started or when diagnosis occurred.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Care note */}
        <p className="text-xs text-muted-foreground mt-4 italic">
          Note: {disease.care_note} Every person's journey is unique.
        </p>
      </div>
    </Card>
  );
};
