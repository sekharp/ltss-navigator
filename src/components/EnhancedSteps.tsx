import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioCard } from "@/components/ui/button-variants";
import { Sparkles, Home, Heart } from "lucide-react";
import { IntakePayload } from "@/types/schemas";
import { COMMON_DIAGNOSES } from "@/types/enhanced";
import { Checkbox } from "@/components/ui/checkbox";

interface StepProps {
  formData: Partial<IntakePayload>;
  updateFormData: (updates: Partial<IntakePayload>) => void;
}

// Enhanced Asset Breakdown Step
export const EnhancedAssetsStep = ({ formData, updateFormData }: StepProps) => (
  <div className="space-y-6">
    <div className="flex items-center gap-3 mb-4 sm:mb-6">
      <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-primary flex-shrink-0" />
      <div className="min-w-0">
        <h2 className="font-semibold text-base sm:text-lg break-words">Enhanced Personalized Planning</h2>
        <p className="text-xs sm:text-sm text-muted-foreground break-words">Get detailed personalized roadmap</p>
      </div>
    </div>

    <div className="space-y-4">
      <Label className="text-sm sm:text-base font-medium break-words">
        Do you want the enhanced personalized roadmap?
      </Label>
      
      <div className="grid gap-3">
        <RadioCard
          selected={formData.wants_enhanced_roadmap === true}
          onClick={() => updateFormData({ wants_enhanced_roadmap: true })}
        >
          <div className="flex items-start gap-2 sm:gap-3 w-full">
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0 mt-0.5" />
            <div className="min-w-0 flex-1">
              <div className="font-medium text-sm sm:text-base break-words">Yes, create my personalized roadmap</div>
              <div className="text-xs sm:text-sm text-muted-foreground break-words">Get detailed strategies and savings estimates</div>
            </div>
          </div>
        </RadioCard>
        
        <RadioCard
          selected={formData.wants_enhanced_roadmap === false}
          onClick={() => updateFormData({ wants_enhanced_roadmap: false })}
        >
          <div className="flex items-start gap-2 sm:gap-3 w-full">
            <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-secondary flex-shrink-0 mt-0.5" />
            <div className="min-w-0 flex-1">
              <div className="font-medium text-sm sm:text-base break-words">No, use basic guidance</div>
              <div className="text-xs sm:text-sm text-muted-foreground break-words">Get results with general recommendations</div>
            </div>
          </div>
        </RadioCard>
      </div>
    </div>
  </div>
);

// Home Details Step
export const HomeDetailsStep = ({ formData, updateFormData }: StepProps) => (
  <div className="space-y-6">
    <div className="flex items-center gap-3 mb-4 sm:mb-6">
      <Home className="w-5 h-5 sm:w-6 sm:h-6 text-primary flex-shrink-0" />
      <h2 className="font-semibold text-base sm:text-lg break-words">Home & Property Details</h2>
    </div>
    {formData.homeowner && (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="home_value" className="text-sm sm:text-base break-words">Home Value</Label>
          <Input
            id="home_value"
            type="number"
            placeholder="300000"
            className="mt-2"
            value={formData.home_details?.primary_residence_value || ""}
            onChange={(e) => updateFormData({
              home_details: {
                ...formData.home_details,
                primary_residence_value: Number(e.target.value) || 0
              }
            })}
          />
        </div>
        <div>
          <Label htmlFor="mortgage_balance" className="text-sm sm:text-base break-words">Mortgage Balance</Label>
          <Input
            id="mortgage_balance"
            type="number"
            min="0"
            placeholder="0 (paid off)"
            className="mt-2"
            value={formData.home_details?.mortgage_balance?.toString() || "0"}
            onChange={(e) => updateFormData({
              home_details: {
                ...formData.home_details,
                mortgage_balance: Number(e.target.value) || 0
              }
            })}
          />
        </div>
      </div>
    )}
  </div>
);

// Health Conditions Step
export const HealthConditionsStep = ({ formData, updateFormData }: StepProps) => {
  const selectedConditions = formData.health_conditions?.secondary_conditions || [];
  
  const toggleCondition = (conditionValue: string) => {
    const currentConditions = formData.health_conditions?.secondary_conditions || [];
    const isSelected = currentConditions.includes(conditionValue);
    
    const updatedConditions = isSelected
      ? currentConditions.filter(c => c !== conditionValue)
      : [...currentConditions, conditionValue];
    
    updateFormData({
      health_conditions: {
        ...formData.health_conditions,
        secondary_conditions: updatedConditions,
        // Set primary diagnosis to the first selected condition if not already set
        primary_diagnosis: formData.health_conditions?.primary_diagnosis || updatedConditions[0] || ''
      }
    });
  };
  
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-4 sm:mb-6">
        <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-primary flex-shrink-0" />
        <div className="min-w-0">
          <h2 className="font-semibold text-base sm:text-lg break-words">Health Conditions</h2>
          <p className="text-xs sm:text-sm text-muted-foreground break-words">Select all that apply</p>
        </div>
      </div>
      
      <div className="space-y-4">
        {/* Group by category */}
        {['neurological', 'physical', 'chronic', 'other'].map((category) => {
          const categoryDiagnoses = COMMON_DIAGNOSES.filter(d => d.category === category);
          const categoryLabel = category.charAt(0).toUpperCase() + category.slice(1);
          
          return (
            <div key={category} className="space-y-2">
              <h3 className="text-sm font-medium text-muted-foreground">{categoryLabel}</h3>
              <div className="space-y-2">
                {categoryDiagnoses.map((diagnosis) => {
                  const isSelected = selectedConditions.includes(diagnosis.value);
                  return (
                    <div
                      key={diagnosis.value}
                      className={`flex items-start gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${
                        isSelected ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                      }`}
                      onClick={() => toggleCondition(diagnosis.value)}
                    >
                      <Checkbox
                        checked={isSelected}
                        onCheckedChange={() => toggleCondition(diagnosis.value)}
                        className="mt-0.5"
                      />
                      <Label className="text-sm cursor-pointer flex-1">{diagnosis.label}</Label>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};