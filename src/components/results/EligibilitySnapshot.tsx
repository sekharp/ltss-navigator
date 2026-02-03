import { Card } from "@/components/ui/card";
import { CheckCircle2, AlertCircle, XCircle, TrendingUp, Wallet, DollarSign, Info } from "lucide-react";
import stateProfiles from "@/data/state_profiles.json";

interface EligibilitySnapshotProps {
  intakeData: any;
}

// Parse asset bucket to get approximate value
const parseAssetBucket = (bucket: string): number => {
  switch (bucket) {
    case "<2k": return 1000;
    case "2-10k": return 6000;
    case "10-50k": return 30000;
    case "50-100k": return 75000;
    case ">100k": return 150000;
    default: return 0;
  }
};

// Parse income bucket to get approximate value
const parseIncomeBucket = (bucket: string): number => {
  switch (bucket) {
    case "<1k": return 800;
    case "1-2k": return 1500;
    case "2-3k": return 2500;
    case "3-4k": return 3500;
    case ">4k": return 5000;
    default: return 0;
  }
};

// Parse limit from state profile string
const parseLimit = (limitStr: string): number => {
  const match = limitStr.match(/\$?([\d,]+)/);
  if (match) {
    return parseInt(match[1].replace(/,/g, ''), 10);
  }
  return 2000;
};

// Format currency
const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const EligibilitySnapshot = ({ intakeData }: EligibilitySnapshotProps) => {
  const stateCode = intakeData?.state || 'FL';
  const stateProfile = stateProfiles.find(s => s.state_code === stateCode);
  const stateName = stateProfile?.state_name || stateCode;
  const isMarried = intakeData?.marital_status === 'married_community_spouse';
  
  // Get limits
  const baseAssetLimit = parseLimit(stateProfile?.asset_limit || '$2,000');
  const spousalAssetAllowance = 154140; // 2024 CSRA max
  const effectiveAssetLimit = isMarried ? spousalAssetAllowance : baseAssetLimit;
  
  const incomeLimit = parseLimit(stateProfile?.income_limit || '$2,901');
  const hasQIT = stateProfile?.has_qit || false;
  
  // Get user values
  const userAssets = intakeData?.exact_assets 
    ? (typeof intakeData.exact_assets === 'number' ? intakeData.exact_assets : parseFloat(String(intakeData.exact_assets).replace(/[$,]/g, '')))
    : parseAssetBucket(intakeData?.assets_bucket || '<2k');
    
  const userIncome = intakeData?.exact_income
    ? (typeof intakeData.exact_income === 'number' ? intakeData.exact_income : parseFloat(String(intakeData.exact_income).replace(/[$,]/g, '')))
    : parseIncomeBucket(intakeData?.income_bucket || '<1k');
  
  // Determine status
  const assetsWithinLimit = userAssets <= effectiveAssetLimit;
  const incomeWithinLimit = userIncome <= incomeLimit;
  const incomeCanUseQIT = !incomeWithinLimit && hasQIT;
  
  // Overall status
  const overallStatus = assetsWithinLimit && (incomeWithinLimit || incomeCanUseQIT) 
    ? 'likely' 
    : assetsWithinLimit || incomeWithinLimit 
      ? 'possible' 
      : 'needs_work';

  const getStatusConfig = (withinLimit: boolean, canUseQIT = false) => {
    if (withinLimit) {
      return {
        icon: CheckCircle2,
        color: 'text-emerald-600 dark:text-emerald-400',
        bgColor: 'bg-emerald-50 dark:bg-emerald-950/30',
        borderColor: 'border-emerald-200 dark:border-emerald-800',
        headerBg: 'bg-emerald-600',
        label: 'Within Range'
      };
    }
    if (canUseQIT) {
      return {
        icon: AlertCircle,
        color: 'text-amber-600 dark:text-amber-400',
        bgColor: 'bg-amber-50 dark:bg-amber-950/30',
        borderColor: 'border-amber-200 dark:border-amber-800',
        headerBg: 'bg-amber-600',
        label: 'Qualifies with Trust'
      };
    }
    return {
      icon: AlertCircle,
      color: 'text-amber-600 dark:text-amber-400',
      bgColor: 'bg-amber-50 dark:bg-amber-950/30',
      borderColor: 'border-amber-200 dark:border-amber-800',
      headerBg: 'bg-amber-600',
      label: 'May Need Adjustment'
    };
  };

  const assetStatus = getStatusConfig(assetsWithinLimit);
  const incomeStatus = getStatusConfig(incomeWithinLimit, incomeCanUseQIT);

  return (
    <Card className="mb-8 shadow-soft overflow-hidden w-full max-w-full border-primary/20">
      <div className="bg-gradient-to-r from-primary to-primary/80 px-4 sm:px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-heading text-lg font-semibold text-white">
              Your Eligibility Snapshot
            </h2>
            <p className="text-white/80 text-sm">
              How your finances compare to {stateName}'s limits
            </p>
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        {/* Overall Status Banner */}
        <div className={`p-4 rounded-xl border-2 ${
          overallStatus === 'likely' 
            ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-700' 
            : overallStatus === 'possible'
              ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-300 dark:border-amber-700'
              : 'bg-amber-50 dark:bg-amber-950/30 border-amber-300 dark:border-amber-700'
        }`}>
          <div className="flex items-start gap-3">
            {overallStatus === 'likely' ? (
              <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-6 h-6 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
            )}
            <div>
              <p className={`font-semibold ${
                overallStatus === 'likely' 
                  ? 'text-emerald-900 dark:text-emerald-100' 
                  : 'text-amber-900 dark:text-amber-100'
              }`}>
                {overallStatus === 'likely' 
                  ? 'Good news! You appear to meet the financial criteria.' 
                  : overallStatus === 'possible'
                    ? 'You may qualify with some planning steps.'
                    : 'Some adjustments may be needed to qualify.'}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                {overallStatus === 'likely' 
                  ? 'Based on your answers, your income and assets appear to be within eligibility limits. The next step is to gather documents and apply.'
                  : 'Many families in similar situations successfully qualify. See the guidance below for your options.'}
              </p>
            </div>
          </div>
        </div>

        {/* Income & Assets Grid */}
        <div className="grid sm:grid-cols-2 gap-4">
          {/* Assets Card */}
          <div className={`rounded-xl border overflow-hidden ${assetStatus.borderColor}`}>
            <div className={`${assetStatus.headerBg} px-4 py-2.5 flex items-center gap-2`}>
              <assetStatus.icon className="w-5 h-5 text-white" />
              <span className="font-medium text-white">Assets {assetStatus.label}</span>
            </div>
            <div className={`p-4 h-full ${assetStatus.bgColor}`}>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-white dark:bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Wallet className={`w-5 h-5 ${assetStatus.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`font-semibold ${assetsWithinLimit ? 'text-emerald-900 dark:text-emerald-100' : 'text-amber-900 dark:text-amber-100'}`}>
                    {assetsWithinLimit 
                      ? `Your assets appear to be within ${stateName}'s limit.`
                      : `Your assets may exceed ${stateName}'s limit.`}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {isMarried 
                      ? `The asset limit for married couples is ${formatCurrency(effectiveAssetLimit)}. This includes spousal protections.`
                      : `The asset limit for individuals is ${formatCurrency(effectiveAssetLimit)}.`}
                  </p>
                  {!assetsWithinLimit && (
                    <p className="text-sm text-amber-700 dark:text-amber-300 mt-2">
                      You may need to spend down approximately {formatCurrency(userAssets - effectiveAssetLimit)} on allowable expenses.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Income Card */}
          <div className={`rounded-xl border overflow-hidden ${incomeStatus.borderColor}`}>
            <div className={`${incomeStatus.headerBg} px-4 py-2.5 flex items-center gap-2`}>
              <incomeStatus.icon className="w-5 h-5 text-white" />
              <span className="font-medium text-white">Income {incomeStatus.label}</span>
            </div>
            <div className={`p-4 h-full ${incomeStatus.bgColor}`}>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-white dark:bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <DollarSign className={`w-5 h-5 ${incomeStatus.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`font-semibold ${incomeWithinLimit || incomeCanUseQIT ? 'text-emerald-900 dark:text-emerald-100' : 'text-amber-900 dark:text-amber-100'}`}>
                    {incomeWithinLimit 
                      ? `Your income appears to be within ${stateName}'s limit.`
                      : incomeCanUseQIT
                        ? `Your income exceeds the limit, but a Miller Trust can help.`
                        : `Your income may exceed ${stateName}'s limit.`}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    The income limit in {stateName} is {formatCurrency(incomeLimit)}/month.
                    {hasQIT && !incomeWithinLimit && ` ${stateName} allows a Qualified Income Trust (Miller Trust) if you exceed this.`}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="flex items-start gap-2 p-3 bg-muted/30 rounded-lg text-xs text-muted-foreground">
          <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <p>
            This is an estimate based on your answers. Final eligibility is determined by your state Medicaid office 
            after reviewing official documentation. Home equity, vehicles, and certain assets may be exempt.
          </p>
        </div>
      </div>
    </Card>
  );
};