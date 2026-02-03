import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { TrendingUp, DollarSign, Home, Building2, Heart, ExternalLink, Sparkles, Info, ArrowRight } from "lucide-react";
import careCostsData from "@/data/care_costs.json";
import stateProfiles from "@/data/state_profiles.json";

interface BenefitValueEstimationProps {
  intakeData: any;
}

// Format currency
const formatCurrency = (amount: number, decimals = 0) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
};

// Get care setting label
const getCareSettingLabel = (setting: string) => {
  switch (setting) {
    case 'nursing_facility': return 'Nursing Facility';
    case 'assisted_living': return 'Assisted Living';
    case 'home': return 'Home Care';
    default: return 'Long-Term Care';
  }
};

// Get care setting icon
const getCareSettingIcon = (setting: string) => {
  switch (setting) {
    case 'nursing_facility': return Building2;
    case 'assisted_living': return Building2;
    case 'home': return Home;
    default: return Heart;
  }
};

export const BenefitValueEstimation = ({ intakeData }: BenefitValueEstimationProps) => {
  const stateCode = intakeData?.state || 'FL';
  const originalSetting = intakeData?.setting || 'nursing_facility';
  
  // Toggle state: false = home care, true = institutional
  const [showInstitutional, setShowInstitutional] = useState(originalSetting === 'nursing_facility');
  
  const stateProfile = stateProfiles.find(s => s.state_code === stateCode);
  const stateName = stateProfile?.state_name || stateCode;
  
  // Get state-specific care costs
  const stateCosts = (careCostsData.states as Record<string, any>)[stateCode] || careCostsData.national_median;
  const nationalMedian = careCostsData.national_median;
  
  // Calculate costs for both settings
  const homeCost = stateCosts.home_health_aide || nationalMedian.home_health_aide;
  const institutionalCost = stateCosts.nursing_home_semi_private || nationalMedian.nursing_home_semi_private;
  
  // Current display setting based on toggle
  const currentSetting = showInstitutional ? 'nursing_facility' : 'home';
  const monthlyCost = showInstitutional ? institutionalCost : homeCost;
  const costType = showInstitutional ? 'Semi-Private Nursing Home' : 'Home Health Aide (44 hrs/week)';
  const settingLabel = showInstitutional ? 'Nursing Facility' : 'Home Care';
  
  const annualCost = monthlyCost * 12;
  const fiveYearCost = annualCost * 5;
  
  // Calculate the difference for comparison
  const monthlySavingsDiff = institutionalCost - homeCost;
  const annualSavingsDiff = monthlySavingsDiff * 12;
  const fiveYearSavingsDiff = annualSavingsDiff * 5;
  
  // Compare to national median
  const nationalComparison = showInstitutional 
    ? nationalMedian.nursing_home_semi_private 
    : nationalMedian.home_health_aide;
  
  const percentDiff = ((monthlyCost - nationalComparison) / nationalComparison) * 100;
  const isAboveNational = percentDiff > 0;
  
  const SettingIcon = getCareSettingIcon(currentSetting);

  return (
    <Card className="mb-8 shadow-soft overflow-hidden border-primary/20 w-full max-w-full">
      <div className="bg-gradient-to-r from-primary to-primary/80 px-3 sm:px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-heading text-lg font-semibold text-white">
              Benefit Value Estimation
            </h2>
          </div>
          <Badge className="bg-white/20 text-white border-0">
            {stateName}
          </Badge>
        </div>
      </div>

      <div className="p-3 sm:p-4 space-y-5">
        <p className="text-sm text-primary/80 italic">
          ✨ These numbers can feel abstract, but they represent real relief for families—care costs you won't have to pay out of pocket.
        </p>

        {/* Care Setting Toggle */}
        <div className="flex items-center justify-between gap-3 px-3 py-2 rounded-lg bg-muted/50 border">
          <p className="font-medium text-sm">Compare Care Settings</p>
          <div className="inline-flex items-center gap-2 bg-background rounded-full px-2 py-1 border shadow-sm">
            <div className={`flex items-center gap-1 transition-opacity ${!showInstitutional ? 'opacity-100' : 'opacity-50'}`}>
              <Home className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-xs font-medium">Home</span>
            </div>
            <Switch
              checked={showInstitutional}
              onCheckedChange={setShowInstitutional}
            />
            <div className={`flex items-center gap-1 transition-opacity ${showInstitutional ? 'opacity-100' : 'opacity-50'}`}>
              <Building2 className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs font-medium">Facility</span>
            </div>
          </div>
        </div>

        {/* Main Value Highlight */}
        <div className="relative overflow-hidden rounded-xl border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-primary/10 p-4 sm:p-5">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          
          <div className="relative">
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="w-12 sm:w-14 h-12 sm:h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-6 sm:w-7 h-6 sm:h-7 text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-sm font-medium text-primary uppercase tracking-wide">
                    Potential Monthly Benefit Value
                  </p>
                  <Badge variant="outline" className="text-xs">
                    {showInstitutional ? <Building2 className="w-3 h-3 mr-1" /> : <Home className="w-3 h-3 mr-1" />}
                    {settingLabel}
                  </Badge>
                </div>
                <p className="text-3xl sm:text-4xl font-bold text-primary">
                  {formatCurrency(monthlyCost)}
                </p>
                <p className="text-muted-foreground mt-1">
                  in covered {settingLabel.toLowerCase()} costs
                </p>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-primary/20">
              <p className="text-sm">
                <span className="font-medium">This Medicaid benefit can be worth up to </span>
                <span className="font-bold text-primary">{formatCurrency(annualCost)}/year</span>
                <span className="font-medium"> in care costs.</span>
                {' '}You may qualify for full coverage or partial waiver support based on your situation.
              </p>
            </div>
          </div>
        </div>

        {/* Comparison callout when showing home care */}
        {!showInstitutional && (
          <div className="p-4 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30 border border-amber-200 dark:border-amber-800">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center flex-shrink-0">
                <Building2 className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-amber-900 dark:text-amber-100 mb-1">
                  Nursing facility coverage is even higher
                </p>
                <p className="text-sm text-amber-800 dark:text-amber-300 mb-2">
                  If your loved one needs facility-level care, Medicaid covers significantly more:
                </p>
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge className="bg-amber-200 dark:bg-amber-800 text-amber-900 dark:text-amber-100 border-0">
                    +{formatCurrency(monthlySavingsDiff)}/month
                  </Badge>
                  <span className="text-sm text-amber-700 dark:text-amber-300">
                    <ArrowRight className="w-3 h-3 inline mx-1" />
                    {formatCurrency(institutionalCost)}/mo total
                  </span>
                </div>
                <button
                  onClick={() => setShowInstitutional(true)}
                  className="mt-3 text-sm font-medium text-amber-700 dark:text-amber-300 hover:text-amber-900 dark:hover:text-amber-100 underline underline-offset-2"
                >
                  View facility care value →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Comparison callout when showing institutional */}
        {showInstitutional && (
          <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 border border-emerald-200 dark:border-emerald-800">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center flex-shrink-0">
                <Home className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-emerald-900 dark:text-emerald-100 mb-1">
                  Home care may work for earlier stages
                </p>
                <p className="text-sm text-emerald-800 dark:text-emerald-300 mb-2">
                  Many families start with home-based care while needs are lower:
                </p>
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge className="bg-emerald-200 dark:bg-emerald-800 text-emerald-900 dark:text-emerald-100 border-0">
                    {formatCurrency(homeCost)}/month
                  </Badge>
                  <span className="text-sm text-emerald-700 dark:text-emerald-300">
                    for home health aide coverage
                  </span>
                </div>
                <button
                  onClick={() => setShowInstitutional(false)}
                  className="mt-3 text-sm font-medium text-emerald-700 dark:text-emerald-300 hover:text-emerald-900 dark:hover:text-emerald-100 underline underline-offset-2"
                >
                  View home care value →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Cost Breakdown Cards */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          <div className="p-2 sm:p-4 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-center">
            <span className="text-[10px] sm:text-xs font-medium text-emerald-700 dark:text-emerald-300 uppercase block mb-1">Monthly</span>
            <p className="text-base sm:text-2xl font-bold text-emerald-700 dark:text-emerald-300">
              {formatCurrency(monthlyCost)}
            </p>
            <p className="text-[10px] sm:text-xs text-muted-foreground mt-1 hidden sm:block">{costType}</p>
          </div>
          
          <div className="p-2 sm:p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 text-center">
            <span className="text-[10px] sm:text-xs font-medium text-blue-700 dark:text-blue-300 uppercase block mb-1">Annual</span>
            <p className="text-base sm:text-2xl font-bold text-blue-700 dark:text-blue-300">
              {formatCurrency(annualCost)}
            </p>
            <p className="text-[10px] sm:text-xs text-muted-foreground mt-1 hidden sm:block">Per year</p>
          </div>
          
          <div className="p-2 sm:p-4 rounded-lg bg-violet-50 dark:bg-violet-950/30 border border-violet-200 dark:border-violet-800 text-center">
            <span className="text-[10px] sm:text-xs font-medium text-violet-700 dark:text-violet-300 uppercase block mb-1">5-Year</span>
            <p className="text-base sm:text-2xl font-bold text-violet-700 dark:text-violet-300">
              {formatCurrency(fiveYearCost)}
            </p>
            <p className="text-[10px] sm:text-xs text-muted-foreground mt-1 hidden sm:block">Total coverage</p>
          </div>
        </div>

        {/* State Comparison */}
        <div className="p-4 bg-muted/30 rounded-lg border">
          <div className="flex items-start gap-3">
            <SettingIcon className="w-5 h-5 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-medium text-sm mb-2">
                {stateName} {settingLabel} Costs
              </p>
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant={isAboveNational ? "destructive" : "secondary"} className="text-xs">
                  {isAboveNational ? `${Math.abs(percentDiff).toFixed(0)}% above` : `${Math.abs(percentDiff).toFixed(0)}% below`} national median
                </Badge>
                <span className="text-xs text-muted-foreground">
                  (National: {formatCurrency(nationalComparison)}/mo)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* All Care Type Costs */}
        <div className="border rounded-lg overflow-hidden">
          <div className="bg-muted/50 px-4 py-2 border-b">
            <h4 className="font-medium text-sm">All Care Types in {stateName}</h4>
          </div>
          <div className="p-4 grid sm:grid-cols-2 gap-3">
            <div className={`flex items-center justify-between p-2 rounded transition-colors ${showInstitutional ? 'bg-primary/10 ring-1 ring-primary/30' : 'bg-background'}`}>
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">Nursing Home (Semi-Private)</span>
              </div>
              <span className="font-medium text-sm">{formatCurrency(stateCosts.nursing_home_semi_private)}/mo</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded bg-background">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">Nursing Home (Private)</span>
              </div>
              <span className="font-medium text-sm">{formatCurrency(stateCosts.nursing_home_private)}/mo</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded bg-background">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">Assisted Living</span>
              </div>
              <span className="font-medium text-sm">{formatCurrency(stateCosts.assisted_living)}/mo</span>
            </div>
            <div className={`flex items-center justify-between p-2 rounded transition-colors ${!showInstitutional ? 'bg-emerald-50 dark:bg-emerald-950/30 ring-1 ring-emerald-300 dark:ring-emerald-800' : 'bg-background'}`}>
              <div className="flex items-center gap-2">
                <Home className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">Home Health Aide</span>
              </div>
              <span className="font-medium text-sm">{formatCurrency(stateCosts.home_health_aide)}/mo</span>
            </div>
          </div>
        </div>

        {/* Important Note */}
        <div className="flex items-start gap-3 p-4 bg-amber-50 dark:bg-amber-950/30 rounded-lg border border-amber-200 dark:border-amber-800">
          <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-medium text-amber-900 dark:text-amber-100 mb-1">Coverage Varies by Program</p>
            <p className="text-amber-800 dark:text-amber-300">
              Medicaid covers nursing home care fully for eligible individuals. Home and Community-Based Services (HCBS) 
              waivers may have different coverage levels. Assisted living coverage varies significantly by state.
            </p>
          </div>
        </div>

        {/* Source Citation */}
        <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t">
          <span>Source: {careCostsData.source}</span>
          <a 
            href={careCostsData.source_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-primary transition-colors"
          >
            View Full Data <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </Card>
  );
};
