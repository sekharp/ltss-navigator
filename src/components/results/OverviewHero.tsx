import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DollarSign, Heart, Users, Share2, Bookmark, Sparkles, Pencil } from "lucide-react";
import { toast } from "sonner";
import stateProfiles from "@/data/state_profiles.json";
import { t } from "@/lib/i18n";
import { JourneySavingsSlider } from "./JourneySavingsSlider";
import { ConditionsSummary } from "./ConditionsSummary";
import { CONDITION_TAXONOMY, formatConditionsForDisplay } from "@/data/condition_taxonomy";

interface OverviewHeroProps {
  intakeData: any;
  shareUrl?: string;
  onNavigate: (tab: string) => void;
  onEditPlan?: () => void;
}

export const OverviewHero = ({ intakeData, shareUrl, onNavigate, onEditPlan }: OverviewHeroProps) => {
  const stateCode = intakeData?.state || 'FL';
  const conditions = intakeData?.conditions_selected || (intakeData?.primary_diagnosis ? [intakeData.primary_diagnosis] : []);
  
  const stateProfile = stateProfiles.find(s => s.state_code === stateCode);
  const stateName = stateProfile?.state_name || stateCode;

  // Build personalized description
  const age = intakeData?.age || intakeData?.loved_one_age;
  const validConditions = conditions.filter((c: string) => c !== 'none' && c !== 'not_sure');
  const conditionsText = validConditions.length > 0 ? formatConditionsForDisplay(validConditions) : null;
  const settingLabels: Record<string, string> = {
    'home': 'currently living at home',
    'assisted_living': 'in assisted living',
    'nursing_facility': 'in a nursing facility',
    'memory_care': 'in memory care'
  };
  const settingText = intakeData?.setting ? settingLabels[intakeData.setting] : null;
  const stageLabels: Record<string, string> = {
    'early': 'early-stage',
    'middle': 'middle-stage', 
    'advanced': 'advanced-stage'
  };
  const stageText = intakeData?.current_stage ? stageLabels[intakeData.current_stage] : null;

  // Construct personalized subtitle
  const buildPersonalizedSubtitle = () => {
    const parts: string[] = [];
    
    if (age) {
      parts.push(`an ${age}-year-old`);
    } else {
      parts.push('a loved one');
    }
    
    if (stageText && conditionsText) {
      parts.push(`with ${stageText} ${conditionsText}`);
    } else if (conditionsText) {
      parts.push(`with ${conditionsText}`);
    }
    
    if (settingText) {
      parts.push(settingText);
    }
    
    parts.push(`in ${stateName}`);
    
    return `Planning for ${parts.join(', ')}.`;
  };

  const personalizedSubtitle = buildPersonalizedSubtitle();

  const copyShareUrl = async () => {
    if (shareUrl) {
      await navigator.clipboard.writeText(shareUrl);
      toast.success(t('results.hero.copyLink'));
    }
  };

  return (
    <div className="space-y-6 w-full max-w-full overflow-hidden">
      {/* Intro Header Card - Compact */}
      <Card className="p-3 sm:p-4 bg-gradient-to-br from-primary/10 via-secondary/5 to-background border-2 border-primary/20 shadow-lg overflow-hidden relative w-full">
        <div className="absolute top-0 right-0 w-48 h-48 bg-secondary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        
        <div className="relative">
          {/* Badge Row */}
          <div className="flex items-center mb-2">
            <Badge variant="secondary" className="bg-primary/10 text-primary border-0 text-xs py-0.5">
              <Sparkles className="w-3 h-3 mr-1" />
              {t('results.overview.badge')}
            </Badge>
          </div>

          {/* Headline + Conditions + Description + Share - Tighter layout */}
          <h1 className="font-heading text-xl md:text-2xl font-bold text-foreground mb-1">
            {t('results.overview.title')}
          </h1>
          
          {/* Conditions Summary Chips */}
          {conditions.length > 0 && (
            <ConditionsSummary conditions={conditions} variant="chips" className="mb-2" />
          )}
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <p className="text-sm text-muted-foreground max-w-xl">
              {personalizedSubtitle}
            </p>

            {/* Actions Row - Edit + Share/Bookmark */}
            <div className="inline-flex items-center gap-2 flex-shrink-0">
              {onEditPlan && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onEditPlan}
                  className="h-7 text-xs gap-1"
                >
                  <Pencil className="w-3 h-3" />
                  Edit Answers
                </Button>
              )}
              {shareUrl && (
                <div className="inline-flex items-center gap-1.5 bg-muted/30 border rounded-lg px-2 py-1.5 text-xs">
                  <Bookmark className="w-3.5 h-3.5 text-muted-foreground" />
                  <span className="text-muted-foreground hidden sm:inline text-xs">{t('results.hero.bookmark')}</span>
                  <button
                    onClick={copyShareUrl}
                    className="inline-flex items-center gap-1 bg-primary text-primary-foreground px-2 py-0.5 rounded text-xs hover:bg-primary/90"
                  >
                    <Share2 className="w-3 h-3" />
                    {t('results.hero.copyLink')}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* Journey Savings Slider - THE MAIN FEATURE */}
      <JourneySavingsSlider intakeData={intakeData} />

      {/* Empathetic Message */}
      <div className="text-center text-sm text-muted-foreground italic p-4 bg-muted/20 rounded-lg">
        {t('results.overview.empatheticMessage')}
      </div>

      {/* Quick Navigation Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <button
          onClick={() => onNavigate('benefits')}
          className="p-4 rounded-xl border bg-card hover:shadow-md transition-all text-left group"
        >
          <DollarSign className="w-8 h-8 text-primary mb-2 group-hover:scale-110 transition-transform" />
          <h3 className="font-semibold mb-1">{t('results.overview.understandBenefits')}</h3>
          <p className="text-xs text-muted-foreground">{t('results.overview.understandBenefitsDesc')}</p>
        </button>
        
        <button
          onClick={() => onNavigate('actions')}
          className="p-4 rounded-xl border bg-card hover:shadow-md transition-all text-left group"
        >
          <Users className="w-8 h-8 text-secondary mb-2 group-hover:scale-110 transition-transform" />
          <h3 className="font-semibold mb-1">{t('results.overview.yourActionSteps')}</h3>
          <p className="text-xs text-muted-foreground">{t('results.overview.yourActionStepsDesc')}</p>
        </button>
        
        <button
          onClick={() => onNavigate('resources')}
          className="p-4 rounded-xl border bg-card hover:shadow-md transition-all text-left group"
        >
          <Heart className="w-8 h-8 text-rose-500 mb-2 group-hover:scale-110 transition-transform" />
          <h3 className="font-semibold mb-1">{t('results.overview.getFreeHelp')}</h3>
          <p className="text-xs text-muted-foreground">{t('results.overview.getFreeHelpDesc')}</p>
        </button>
      </div>
    </div>
  );
};
