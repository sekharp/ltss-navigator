import { User, MapPin, Home, Heart, Calendar } from "lucide-react";
import { CONDITION_TAXONOMY, formatConditionsForDisplay } from "@/data/condition_taxonomy";
import stateProfiles from "@/data/state_profiles.json";

interface ProfileContextBarProps {
  intakeData: any;
  className?: string;
}

export const ProfileContextBar = ({ intakeData, className = "" }: ProfileContextBarProps) => {
  if (!intakeData) return null;

  // Extract key profile data
  const age = intakeData?.age || intakeData?.loved_one_age;
  const stateCode = intakeData?.state || 'FL';
  const stateProfile = stateProfiles.find(s => s.state_code === stateCode);
  const stateName = stateProfile?.state_name || stateCode;
  
  const conditions = intakeData?.conditions_selected || 
    (intakeData?.primary_diagnosis ? [intakeData.primary_diagnosis] : []);
  const validConditions = conditions.filter((c: string) => c !== 'none' && c !== 'not_sure');
  
  // Care setting display
  const settingLabels: Record<string, string> = {
    'home': 'At Home',
    'assisted_living': 'Assisted Living',
    'nursing_facility': 'Nursing Facility',
    'memory_care': 'Memory Care'
  };
  const careSetting = settingLabels[intakeData?.setting] || null;

  // Stage display
  const stageLabels: Record<string, string> = {
    'early': 'Early Stage',
    'middle': 'Middle Stage',
    'advanced': 'Advanced Stage'
  };
  const stage = stageLabels[intakeData?.current_stage] || null;

  // Get primary condition name (first one)
  const primaryConditionKey = validConditions[0];
  const primaryConditionName = primaryConditionKey ? 
    (CONDITION_TAXONOMY[primaryConditionKey]?.name || primaryConditionKey) : null;

  // Build display items
  const items: { icon: React.ReactNode; label: string }[] = [];

  if (age) {
    items.push({ icon: <User className="w-3.5 h-3.5" />, label: `Age ${age}` });
  }

  if (primaryConditionName) {
    const conditionLabel = validConditions.length > 1 
      ? `${primaryConditionName} +${validConditions.length - 1}`
      : primaryConditionName;
    items.push({ icon: <Heart className="w-3.5 h-3.5" />, label: conditionLabel });
  }

  if (stage) {
    items.push({ icon: <Calendar className="w-3.5 h-3.5" />, label: stage });
  }

  if (careSetting) {
    items.push({ icon: <Home className="w-3.5 h-3.5" />, label: careSetting });
  }

  items.push({ icon: <MapPin className="w-3.5 h-3.5" />, label: stateName });

  if (items.length === 0) return null;

  return (
    <div className={`bg-muted/50 border-b border-border ${className}`}>
      {/* Add left padding on desktop to account for sidebar width */}
      <div className="max-w-5xl mx-auto px-4 py-3 lg:ml-72">
        {/* Mobile: stacked layout for better readability */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-1 text-xs text-muted-foreground">
          <span className="font-medium text-foreground/80 whitespace-nowrap">Planning for:</span>
          <div className="flex items-center gap-x-3 gap-y-1 flex-wrap">
            {items.map((item, index) => (
              <div key={index} className="flex items-center gap-1.5">
                {index > 0 && <span className="hidden sm:inline text-muted-foreground/50">•</span>}
                <span className="text-primary/70">{item.icon}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
