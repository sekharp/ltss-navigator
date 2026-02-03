import { Info, Clock, TrendingUp, Heart } from "lucide-react";
import { Card } from "@/components/ui/card";
import diseaseData from "@/data/disease_timelines.json";

interface DiseaseInfoCardProps {
  diagnosisValue: string;
  className?: string;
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

export const DiseaseInfoCard = ({ diagnosisValue, className = "" }: DiseaseInfoCardProps) => {
  const disease = (diseaseData.diseases as Record<string, DiseaseInfo>)[diagnosisValue];
  
  if (!disease || diagnosisValue === "none") {
    return null;
  }

  const durationRange = disease.duration_typical_min === disease.duration_typical_max
    ? `~${disease.duration_typical_min} years`
    : `${disease.duration_typical_min}–${disease.duration_typical_max} years`;

  return (
    <Card className={`border-primary/20 bg-primary/5 dark:bg-primary/10 overflow-hidden ${className}`}>
      <div className="p-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Info className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-foreground text-sm mb-1">
              About {disease.name}
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">
              {disease.description}
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
              <div className="flex items-center gap-2 text-xs">
                <Clock className="w-3.5 h-3.5 text-secondary flex-shrink-0" />
                <span className="text-muted-foreground">
                  Typical duration: <span className="font-medium text-foreground">{durationRange}</span>
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <TrendingUp className="w-3.5 h-3.5 text-secondary flex-shrink-0" />
                <span className="text-muted-foreground">
                  Progression: <span className="font-medium text-foreground capitalize">{disease.progression}</span>
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2 p-2 rounded-lg bg-background/50">
              <Heart className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5" />
              <p className="text-xs text-muted-foreground leading-relaxed">
                {disease.care_note}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
