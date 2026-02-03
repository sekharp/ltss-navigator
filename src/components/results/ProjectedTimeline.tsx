import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar, Clock, ArrowRight, CheckCircle2, Bell, Mail, TrendingUp, Target, Sparkles } from "lucide-react";
import { toast } from "sonner";
import stateProfiles from "@/data/state_profiles.json";

interface ProjectedTimelineProps {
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

// Parse exact value if provided
const parseExactValue = (amount: number | string | undefined): number | null => {
  if (typeof amount === 'number') return amount;
  if (typeof amount === 'string') {
    const cleaned = amount.replace(/[$,]/g, '');
    const parsed = parseFloat(cleaned);
    return isNaN(parsed) ? null : parsed;
  }
  return null;
};

// Parse limit from state profile string
const parseLimit = (limitStr: string): number => {
  const match = limitStr.match(/\$?([\d,]+)/);
  if (match) {
    return parseInt(match[1].replace(/,/g, ''), 10);
  }
  return 2000;
};

interface TimelineStep {
  id: string;
  title: string;
  description: string;
  duration: string;
  durationWeeks: number;
  icon: any;
  priority: 'critical' | 'important' | 'optional';
}

export const ProjectedTimeline = ({ intakeData }: ProjectedTimelineProps) => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  
  const stateCode = intakeData?.state || 'FL';
  const stateProfile = stateProfiles.find(s => s.state_code === stateCode);
  const stateName = stateProfile?.state_name || stateCode;
  const isMarried = intakeData?.marital_status === 'married_community_spouse';
  const hasTransfers = intakeData?.transfers_60mo;
  const isHomeowner = intakeData?.homeowner;
  
  // Get limits
  const baseAssetLimit = parseLimit(stateProfile?.asset_limit || '$2,000');
  const assetLimit = isMarried ? 154140 : baseAssetLimit;
  const incomeLimit = parseLimit(stateProfile?.income_limit || '$2,742');
  const hasQIT = stateProfile?.has_qit;
  
  // Calculate user values
  const exactAssets = parseExactValue(intakeData?.exact_assets);
  const estimatedAssets = parseAssetBucket(intakeData?.assets_bucket || '<2k');
  const userAssets = exactAssets ?? estimatedAssets;
  
  const exactIncome = parseExactValue(intakeData?.exact_income);
  const estimatedIncome = parseIncomeBucket(intakeData?.income_bucket || '<1k');
  const userIncome = exactIncome ?? estimatedIncome;
  
  // Calculate gaps
  const assetGap = Math.max(0, userAssets - assetLimit);
  const incomeGap = Math.max(0, userIncome - incomeLimit);
  const isOverAssetLimit = assetGap > 0;
  const isOverIncomeLimit = incomeGap > 0;
  
  // Check if already eligible (no gaps)
  const isLikelyEligible = !isOverAssetLimit && !isOverIncomeLimit && !hasTransfers;
  
  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Generate timeline steps based on situation
  const generateTimelineSteps = (): TimelineStep[] => {
    const steps: TimelineStep[] = [];
    
    // Always start with gathering documents
    steps.push({
      id: 'documents',
      title: 'Gather Financial Documents',
      description: 'Bank statements (3 months), tax returns, Social Security award letters, and proof of income.',
      duration: '1-2 weeks',
      durationWeeks: 2,
      icon: Target,
      priority: 'critical'
    });
    
    // Asset spend-down if needed
    if (isOverAssetLimit) {
      const spendDownWeeks = Math.ceil(assetGap / 5000) + 2; // Rough estimate: $5k per week spend-down
      steps.push({
        id: 'spend-down',
        title: 'Complete Asset Spend-Down',
        description: `Reduce countable assets by ${formatCurrency(assetGap)} through allowed methods (prepaid burial, home repairs, debt payoff).`,
        duration: `${Math.min(spendDownWeeks, 12)}-${Math.min(spendDownWeeks + 4, 16)} weeks`,
        durationWeeks: Math.min(spendDownWeeks + 2, 14),
        icon: TrendingUp,
        priority: 'critical'
      });
    }
    
    // QIT setup if needed
    if (isOverIncomeLimit && hasQIT) {
      steps.push({
        id: 'qit',
        title: 'Establish Qualified Income Trust (QIT)',
        description: 'Work with an elder law attorney to set up a Miller Trust for excess income.',
        duration: '2-4 weeks',
        durationWeeks: 3,
        icon: Target,
        priority: 'critical'
      });
    }
    
    // Transfer penalty wait if applicable
    if (hasTransfers) {
      steps.push({
        id: 'lookback',
        title: 'Address Transfer Penalty Period',
        description: `Recent asset transfers may create a penalty period. Consult with an elder law attorney about options.`,
        duration: 'Varies (potentially months)',
        durationWeeks: 12, // Conservative estimate
        icon: Clock,
        priority: 'critical'
      });
    }
    
    // Spousal protections if married
    if (isMarried) {
      steps.push({
        id: 'spousal',
        title: 'Calculate Spousal Protections',
        description: 'Determine Community Spouse Resource Allowance (CSRA) and Monthly Maintenance Needs Allowance.',
        duration: '1-2 weeks',
        durationWeeks: 2,
        icon: Target,
        priority: 'important'
      });
    }
    
    // Home equity assessment if homeowner
    if (isHomeowner) {
      steps.push({
        id: 'home',
        title: 'Assess Home Equity Exemption',
        description: 'Verify your home qualifies for exemption and document intent to return or spouse residence.',
        duration: '1 week',
        durationWeeks: 1,
        icon: Target,
        priority: 'important'
      });
    }
    
    // Application submission
    steps.push({
      id: 'apply',
      title: 'Submit Medicaid Application',
      description: `Apply through ${stateName} Medicaid or your local ADRC. Include all required documentation.`,
      duration: '1-2 weeks',
      durationWeeks: 2,
      icon: Target,
      priority: 'critical'
    });
    
    // Processing time
    steps.push({
      id: 'processing',
      title: 'Application Processing',
      description: 'State review typically takes 45-90 days. You may need to provide additional documentation.',
      duration: '6-12 weeks',
      durationWeeks: 9,
      icon: Clock,
      priority: 'important'
    });
    
    return steps;
  };
  
  const timelineSteps = generateTimelineSteps();
  
  // Calculate total timeline
  const totalWeeks = timelineSteps.reduce((sum, step) => sum + step.durationWeeks, 0);
  const totalMonths = Math.ceil(totalWeeks / 4);
  const minMonths = Math.max(2, Math.floor(totalMonths * 0.7));
  const maxMonths = Math.ceil(totalMonths * 1.3);
  
  // Handle reminder subscription
  const handleSubscribe = () => {
    if (!email || !email.includes('@')) {
      toast.error("Please enter a valid email address");
      return;
    }
    
    // In a real app, this would save to backend
    setIsSubscribed(true);
    toast.success("Reminder set! We'll check in with you in 30 days.", {
      description: "Check your email for confirmation and next steps."
    });
  };
  
  // Calculate simplified timeline for those already eligible
  const eligibleMinMonths = 2;
  const eligibleMaxMonths = 4;

  return (
    <Card className="mb-8 shadow-soft overflow-hidden border-primary/20 w-full max-w-full">
      <div className="bg-gradient-to-r from-primary to-primary/80 px-3 sm:px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-heading text-lg font-semibold text-white">
              Your Projected Timeline
            </h2>
          </div>
          <Badge className="bg-white/20 text-white border-0">
            {isLikelyEligible ? `${eligibleMinMonths}–${eligibleMaxMonths}` : `${minMonths}–${maxMonths}`} months
          </Badge>
        </div>
      </div>

      <div className="p-4 sm:p-5 space-y-6">
        <p className="text-sm text-muted-foreground italic">
          🌱 Every journey starts with a single step. This timeline is your roadmap—not a deadline. Move at your own pace.
        </p>

        {/* Summary Card */}
        <div className={`relative overflow-hidden rounded-xl border-2 p-4 sm:p-5 ${
          isLikelyEligible 
            ? 'border-emerald-300 dark:border-emerald-700 bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-950/30 dark:to-emerald-900/20' 
            : 'border-primary/30 bg-gradient-to-br from-primary/5 to-primary/10'
        }`}>
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <div className={`w-12 sm:w-14 h-12 sm:h-14 rounded-xl flex items-center justify-center flex-shrink-0 ${
              isLikelyEligible ? 'bg-emerald-200 dark:bg-emerald-800' : 'bg-primary/20'
            }`}>
              {isLikelyEligible ? (
                <CheckCircle2 className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Clock className="w-7 h-7 text-primary" />
              )}
            </div>
            <div className="flex-1">
              <p className={`text-sm font-medium uppercase tracking-wide mb-1 ${
                isLikelyEligible ? 'text-emerald-700 dark:text-emerald-300' : 'text-primary'
              }`}>
                {isLikelyEligible ? 'Ready to Apply' : 'Estimated Eligibility Timeline'}
              </p>
              <p className="text-3xl font-bold text-foreground">
                {isLikelyEligible ? `${eligibleMinMonths}–${eligibleMaxMonths}` : `${minMonths}–${maxMonths}`} months
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                {isLikelyEligible ? (
                  <>
                    Based on your answers, <span className="font-semibold text-emerald-600 dark:text-emerald-400">you may already meet eligibility requirements</span>. 
                    Your next step is to gather documents and apply. Processing typically takes 45-90 days.
                  </>
                ) : (
                  <>
                    Based on your situation, you may qualify for Medicaid benefits in approximately{' '}
                    <span className="font-semibold text-primary">{minMonths} to {maxMonths} months</span>{' '}
                    if you take the following actions.
                  </>
                )}
              </p>
            </div>
          </div>
          
          {/* Factors affecting timeline - only show if not already eligible */}
          {!isLikelyEligible && (
            <div className="mt-4 pt-4 border-t border-primary/20">
              <p className="text-xs font-medium text-muted-foreground mb-2">Key factors in your timeline:</p>
              <div className="flex flex-wrap gap-2">
                {isOverAssetLimit && (
                  <Badge variant="secondary" className="text-xs">
                    Asset spend-down: {formatCurrency(assetGap)}
                  </Badge>
                )}
                {isOverIncomeLimit && hasQIT && (
                  <Badge variant="secondary" className="text-xs">
                    QIT setup required
                  </Badge>
                )}
                {hasTransfers && (
                  <Badge variant="secondary" className="text-xs bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300">
                    Transfer review needed
                  </Badge>
                )}
                {isMarried && (
                  <Badge variant="secondary" className="text-xs">
                    Spousal protections
                  </Badge>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Timeline Steps */}
        <div className="space-y-1">
          <h3 className="font-semibold text-base mb-4">Your Action Steps</h3>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-5 top-6 bottom-6 w-0.5 bg-border" />
            
            {timelineSteps.map((step, index) => (
              <div key={step.id} className="relative flex gap-4 pb-4">
                {/* Timeline dot */}
                <div className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  step.priority === 'critical' 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-muted border-2 border-border'
                }`}>
                  <span className="text-sm font-bold">{index + 1}</span>
                </div>
                
                {/* Step content */}
                <div className={`flex-1 min-w-0 p-4 rounded-lg border transition-all ${
                  step.priority === 'critical'
                    ? 'bg-primary/5 border-primary/20'
                    : 'bg-muted/30 border-border'
                }`}>
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h4 className="font-medium">{step.title}</h4>
                    <Badge variant="outline" className="text-xs">
                      <Clock className="w-3 h-3 mr-1" />
                      {step.duration}
                    </Badge>
                    {step.priority === 'critical' && (
                      <Badge className="text-xs bg-primary/20 text-primary border-0">
                        Critical
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reminder CTA */}
        <div className="p-5 bg-gradient-to-br from-muted/50 to-muted rounded-xl border border-border">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Bell className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <h4 className="font-medium mb-1">Set a Reminder to Follow Up</h4>
              <p className="text-sm text-muted-foreground mb-4">
                We can check in with you in 30 days to see how you're progressing and answer any questions.
              </p>
              
              {!isSubscribed ? (
                <div className="flex gap-2 flex-wrap">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="max-w-xs"
                  />
                  <Button onClick={handleSubscribe} className="gap-2">
                    <Mail className="w-4 h-4" />
                    Set Reminder
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="font-medium">Reminder set! We'll be in touch.</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Encouragement */}
        <div className="text-center p-4 bg-primary/5 rounded-lg">
          <p className="text-sm font-medium text-primary">
            You've already taken the hardest step—starting. Keep moving forward! 💪
          </p>
        </div>
      </div>
    </Card>
  );
};
