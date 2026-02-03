import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, TrendingDown, CheckCircle2, Lightbulb, ArrowRight, DollarSign, Home, Heart, Shield } from "lucide-react";
import stateProfiles from "@/data/state_profiles.json";

interface SpendDownGuidanceProps {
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

// Parse exact assets if provided
const parseExactAssets = (amount: number | string | undefined): number | null => {
  if (typeof amount === 'number') return amount;
  if (typeof amount === 'string') {
    const cleaned = amount.replace(/[$,]/g, '');
    const parsed = parseFloat(cleaned);
    return isNaN(parsed) ? null : parsed;
  }
  return null;
};

// Parse asset limit from state profile
const parseAssetLimit = (limitStr: string): number => {
  const match = limitStr.match(/\$?([\d,]+)/);
  if (match) {
    return parseInt(match[1].replace(/,/g, ''), 10);
  }
  return 2000; // Default federal limit
};

export const SpendDownGuidance = ({ intakeData }: SpendDownGuidanceProps) => {
  const stateCode = intakeData?.state || 'FL';
  const stateProfile = stateProfiles.find(s => s.state_code === stateCode);
  const stateName = stateProfile?.state_name || stateCode;
  const isMarried = intakeData?.marital_status === 'married_community_spouse';
  
  // Get asset limit based on marital status
  const baseAssetLimit = parseAssetLimit(stateProfile?.asset_limit || '$2,000');
  const assetLimit = isMarried ? 154140 : baseAssetLimit; // Spousal resource allowance 2024
  
  // Calculate user's assets
  const exactAssets = parseExactAssets(intakeData?.exact_assets);
  const estimatedAssets = parseAssetBucket(intakeData?.assets_bucket || '<2k');
  const userAssets = exactAssets ?? estimatedAssets;
  
  // Calculate gap
  const assetGap = userAssets - assetLimit;
  const isOverLimit = assetGap > 0;
  
  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Generate personalized spend-down actions based on situation
  const getSpendDownActions = () => {
    const actions: { icon: any; title: string; description: string; priority: 'high' | 'medium' | 'low' }[] = [];
    
    // Universal high-priority actions
    if (assetGap > 10000) {
      actions.push({
        icon: Shield,
        title: "Consult a Medicaid Planner",
        description: "With assets significantly over the limit, a Certified Elder Law Attorney (CELA) can help structure a legal spend-down plan that protects your family.",
        priority: 'high'
      });
    }
    
    // Prepaid burial/funeral
    actions.push({
      icon: Heart,
      title: "Prepay Burial & Funeral Expenses",
      description: "Irrevocable burial trusts and prepaid funeral plans are exempt from Medicaid's asset count. This can protect $10,000-$15,000+ per person.",
      priority: 'high'
    });
    
    // Home improvements if homeowner
    if (intakeData?.homeowner) {
      actions.push({
        icon: Home,
        title: "Pay Off Home Improvements or Repairs",
        description: "Your primary home is exempt. Use excess assets for roof repairs, accessibility modifications (ramps, grab bars), or paying down the mortgage.",
        priority: 'medium'
      });
    }
    
    // Pay debts
    actions.push({
      icon: DollarSign,
      title: "Pay Outstanding Debts",
      description: "Credit cards, medical bills, car loans—paying these down reduces countable assets while improving your financial situation.",
      priority: 'medium'
    });
    
    // Medical equipment
    actions.push({
      icon: CheckCircle2,
      title: "Purchase Medical Equipment & Supplies",
      description: "Wheelchairs, hospital beds, hearing aids, glasses, and dental work. These improve quality of life and reduce countable assets.",
      priority: 'medium'
    });
    
    // Vehicle if needed
    if (!intakeData?.homeowner || assetGap > 20000) {
      actions.push({
        icon: CheckCircle2,
        title: "Replace or Repair Your Vehicle",
        description: "One vehicle per household is typically exempt. Consider a reliable, accessible vehicle if yours is aging.",
        priority: 'low'
      });
    }
    
    return actions.slice(0, 4); // Return top 4 actions
  };

  // Don't show if under limit
  if (!isOverLimit) {
    return (
      <Card className="mb-8 shadow-soft overflow-hidden border-emerald-200 dark:border-emerald-800">
        <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-heading text-lg font-semibold text-white">
              Assets Within Range
            </h2>
          </div>
        </div>
        <div className="p-4">
          <div className="flex items-center gap-3 p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0" />
            <div>
              <p className="font-medium text-emerald-900 dark:text-emerald-100">
                Good news! Your assets appear to be within {stateName}'s limit.
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                The asset limit for {isMarried ? 'married couples' : 'individuals'} is {formatCurrency(assetLimit)}.
                {isMarried && " This includes spousal protections."}
              </p>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  const actions = getSpendDownActions();

  return (
    <Card className="mb-8 shadow-soft overflow-hidden border-amber-200 dark:border-amber-800">
      <div className="bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <TrendingDown className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-heading text-lg font-semibold text-white">
              Personalized Spend-Down Plan
            </h2>
          </div>
          <Badge className="bg-white/20 text-white border-0">
            {stateName}
          </Badge>
        </div>
      </div>

      <div className="p-4 space-y-5">
        <p className="text-sm text-amber-700/80 dark:text-amber-400/80 italic">
          🌻 If this section feels stressful, you're not alone. Most families are surprised by asset limits—but there are legal, ethical ways to prepare.
        </p>

        {/* Key Number Alert */}
        <div className="relative overflow-hidden rounded-xl border-2 border-amber-300 dark:border-amber-700 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/40 dark:to-orange-950/30 p-5">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-xl bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-7 h-7 text-amber-600 dark:text-amber-400" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-amber-800 dark:text-amber-200 uppercase tracking-wide mb-1">
                Asset Gap
              </p>
              <p className="text-3xl font-bold text-amber-700 dark:text-amber-300">
                {formatCurrency(assetGap)} over limit
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                You are approximately <span className="font-semibold text-amber-700 dark:text-amber-300">{formatCurrency(assetGap)}</span> over 
                the {formatCurrency(assetLimit)} asset threshold in {stateName}.
                {isMarried && " This accounts for spousal protections."}
              </p>
            </div>
          </div>
          
          {/* Visual progress bar */}
          <div className="mt-4">
            <div className="flex justify-between text-xs text-muted-foreground mb-1">
              <span>Current: {formatCurrency(userAssets)}</span>
              <span>Limit: {formatCurrency(assetLimit)}</span>
            </div>
            <div className="h-3 bg-amber-200 dark:bg-amber-900 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full transition-all"
                style={{ width: `${Math.min((assetLimit / userAssets) * 100, 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Plain language intro */}
        <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-800">
          <Lightbulb className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-blue-900 dark:text-blue-100">Don't panic—there are legal ways to reduce countable assets.</p>
            <p className="text-sm text-muted-foreground mt-1">
              "Spending down" doesn't mean wasting money. It means using assets for your benefit in ways Medicaid allows. Here are personalized actions based on your situation:
            </p>
          </div>
        </div>

        {/* Action Steps */}
        <div className="space-y-3">
          <h3 className="font-semibold text-base flex items-center gap-2">
            <span className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center text-xs font-bold text-primary">
              {actions.length}
            </span>
            Recommended Actions
          </h3>
          
          {actions.map((action, index) => (
            <div 
              key={index}
              className={`flex items-start gap-4 p-4 rounded-lg border transition-all hover:shadow-sm ${
                action.priority === 'high' 
                  ? 'bg-amber-50/50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800' 
                  : 'bg-muted/30 border-border'
              }`}
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                action.priority === 'high'
                  ? 'bg-amber-100 dark:bg-amber-900/50'
                  : 'bg-muted'
              }`}>
                <action.icon className={`w-5 h-5 ${
                  action.priority === 'high' 
                    ? 'text-amber-600 dark:text-amber-400' 
                    : 'text-muted-foreground'
                }`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-medium">{action.title}</h4>
                  {action.priority === 'high' && (
                    <Badge variant="outline" className="text-xs bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300 border-amber-300">
                      Priority
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{action.description}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-1" />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="p-4 bg-gradient-to-r from-primary/5 to-primary/10 rounded-lg border border-primary/20">
          <p className="text-sm text-center">
            <span className="font-medium">Next step:</span> Scroll down to find local Medicaid planners and elder law attorneys who can create a detailed spend-down plan for your situation.
          </p>
        </div>
      </div>
    </Card>
  );
};
