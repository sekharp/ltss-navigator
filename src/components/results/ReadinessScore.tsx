import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  CheckCircle2, 
  Circle, 
  TrendingUp, 
  Sparkles, 
  ArrowRight, 
  DollarSign, 
  Users, 
  Home, 
  FileText, 
  Phone, 
  Shield,
  Heart,
  Clock
} from "lucide-react";

interface ReadinessScoreProps {
  intakeData: any;
  evaluation?: any;
}

interface ChecklistItem {
  id: string;
  label: string;
  description: string;
  icon: any;
  completed: boolean;
  priority: 'high' | 'medium' | 'low';
  category: 'financial' | 'family' | 'care' | 'action';
}

// Get encouragement message based on score
const getEncouragement = (score: number): { message: string; emoji: string } => {
  if (score >= 80) {
    return { message: "Excellent progress! You're well-prepared to move forward with confidence.", emoji: "🌟" };
  } else if (score >= 60) {
    return { message: "Great work! You've made significant progress. Just a few more steps to go.", emoji: "💪" };
  } else if (score >= 40) {
    return { message: "You're making progress! Each step brings you closer to securing benefits.", emoji: "📈" };
  } else if (score >= 20) {
    return { message: "Good start! Taking action is the hardest part, and you've begun.", emoji: "🌱" };
  }
  return { message: "Welcome! Let's work through this together, one step at a time.", emoji: "🤝" };
};

// Get score label
const getScoreLabel = (score: number): { label: string; color: string } => {
  if (score >= 80) return { label: "Excellent", color: "text-emerald-600 dark:text-emerald-400" };
  if (score >= 60) return { label: "Good", color: "text-blue-600 dark:text-blue-400" };
  if (score >= 40) return { label: "Progressing", color: "text-amber-600 dark:text-amber-400" };
  if (score >= 20) return { label: "Getting Started", color: "text-orange-600 dark:text-orange-400" };
  return { label: "Just Beginning", color: "text-muted-foreground" };
};

export const ReadinessScore = ({ intakeData, evaluation }: ReadinessScoreProps) => {
  const [animatedScore, setAnimatedScore] = useState(0);
  
  // Build checklist based on intake data
  const buildChecklist = (): ChecklistItem[] => {
    const items: ChecklistItem[] = [];
    
    // Income verified
    items.push({
      id: 'income',
      label: 'Income Information Gathered',
      description: 'Monthly income from all sources documented',
      icon: DollarSign,
      completed: !!(intakeData?.income_bucket || intakeData?.exact_income),
      priority: 'high',
      category: 'financial'
    });
    
    // Assets known
    items.push({
      id: 'assets',
      label: 'Asset Snapshot Complete',
      description: 'Countable assets identified and estimated',
      icon: DollarSign,
      completed: !!(intakeData?.assets_bucket || intakeData?.exact_assets),
      priority: 'high',
      category: 'financial'
    });
    
    // State selected
    items.push({
      id: 'state',
      label: 'State Eligibility Rules Reviewed',
      description: 'Medicaid rules for your state identified',
      icon: FileText,
      completed: !!intakeData?.state,
      priority: 'high',
      category: 'financial'
    });
    
    // Care needs assessed
    items.push({
      id: 'care_needs',
      label: 'Care Needs Assessed',
      description: 'Level of care and support requirements identified',
      icon: Heart,
      completed: !!intakeData?.need_level,
      priority: 'high',
      category: 'care'
    });
    
    // Spousal protections (if married)
    if (intakeData?.marital_status === 'married_community_spouse') {
      items.push({
        id: 'spouse',
        label: 'Spouse Protected',
        description: 'Community spouse asset allowance understood',
        icon: Users,
        completed: true, // If they've indicated married status, they're aware
        priority: 'high',
        category: 'family'
      });
    }
    
    // Home protection (if homeowner)
    if (intakeData?.homeowner) {
      items.push({
        id: 'home',
        label: 'Home Protection Reviewed',
        description: 'Primary residence exemption rules understood',
        icon: Home,
        completed: true, // They've indicated homeownership
        priority: 'medium',
        category: 'family'
      });
    }
    
    // Transfer history reviewed
    items.push({
      id: 'transfers',
      label: 'Transfer History Reviewed',
      description: '5-year look-back period evaluated',
      icon: Clock,
      completed: intakeData?.transfers_60mo !== undefined,
      priority: 'high',
      category: 'financial'
    });
    
    // Care setting preference
    items.push({
      id: 'setting',
      label: 'Care Setting Preference Set',
      description: 'Home, assisted living, or facility care identified',
      icon: Home,
      completed: !!intakeData?.setting,
      priority: 'medium',
      category: 'care'
    });
    
    // Health conditions documented (if provided)
    if (intakeData?.health_conditions?.secondary_conditions?.length > 0) {
      items.push({
        id: 'health',
        label: 'Health Conditions Documented',
        description: 'Diagnosis and care requirements recorded',
        icon: Heart,
        completed: true,
        priority: 'medium',
        category: 'care'
      });
    }
    
    // Referral/Next action items (these start incomplete as action items)
    items.push({
      id: 'referral',
      label: 'Contact Local Resources',
      description: 'Reach out to ADRC, SHIP, or legal aid',
      icon: Phone,
      completed: false, // Action item
      priority: 'high',
      category: 'action'
    });
    
    items.push({
      id: 'documents',
      label: 'Gather Required Documents',
      description: 'Bank statements, ID, income proof ready',
      icon: FileText,
      completed: false, // Action item
      priority: 'medium',
      category: 'action'
    });
    
    return items;
  };
  
  const checklist = buildChecklist();
  const completedCount = checklist.filter(item => item.completed).length;
  const totalCount = checklist.length;
  const score = Math.round((completedCount / totalCount) * 100);
  
  // Animate score on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setAnimatedScore(prev => {
          if (prev >= score) {
            clearInterval(interval);
            return score;
          }
          return prev + 2;
        });
      }, 20);
      return () => clearInterval(interval);
    }, 300);
    return () => clearTimeout(timer);
  }, [score]);
  
  const encouragement = getEncouragement(score);
  const scoreLabel = getScoreLabel(score);
  
  // Find next best step (first incomplete high-priority item)
  const nextStep = checklist.find(item => !item.completed && item.priority === 'high') 
    || checklist.find(item => !item.completed);
  
  // Group by category for display
  const groupedItems = {
    financial: checklist.filter(i => i.category === 'financial'),
    family: checklist.filter(i => i.category === 'family'),
    care: checklist.filter(i => i.category === 'care'),
    action: checklist.filter(i => i.category === 'action'),
  };

  return (
    <Card className="mb-8 shadow-soft overflow-hidden w-full max-w-full">
      <div className="bg-gradient-to-r from-violet-600 to-indigo-600 px-3 sm:px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-heading text-lg font-semibold text-white">
              Your Readiness Score
            </h2>
          </div>
          <Badge className="bg-white/20 text-white border-0">
            {completedCount}/{totalCount} Complete
          </Badge>
        </div>
      </div>

      <div className="p-3 sm:p-4 space-y-5">
        <p className="text-sm text-violet-600/80 dark:text-violet-400/80 italic">
          💜 Progress isn't about perfection—it's about moving forward. Every item you complete is a victory.
        </p>

        {/* Score Display */}
        <div className="relative overflow-hidden rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-gradient-to-br from-violet-50 to-indigo-50 dark:from-violet-950/30 dark:to-indigo-950/30 p-4 sm:p-5">
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            {/* Circular Progress */}
            <div className="relative w-28 h-28 flex-shrink-0">
              <svg className="w-28 h-28 transform -rotate-90">
                <circle
                  cx="56"
                  cy="56"
                  r="48"
                  className="fill-none stroke-violet-200 dark:stroke-violet-800"
                  strokeWidth="8"
                />
                <circle
                  cx="56"
                  cy="56"
                  r="48"
                  className="fill-none stroke-violet-600 dark:stroke-violet-400 transition-all duration-1000 ease-out"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${(animatedScore / 100) * 301.59} 301.59`}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-violet-700 dark:text-violet-300">
                  {animatedScore}%
                </span>
                <span className={`text-xs font-medium ${scoreLabel.color}`}>
                  {scoreLabel.label}
                </span>
              </div>
            </div>
            
            <div className="flex-1">
              <p className="text-lg font-medium text-violet-900 dark:text-violet-100 mb-2">
                {encouragement.emoji} {encouragement.message}
              </p>
              <Progress value={animatedScore} className="h-2 bg-violet-200 dark:bg-violet-800" />
            </div>
          </div>
        </div>

        {/* Next Best Step */}
        {nextStep && (
          <div className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30 rounded-lg border border-amber-200 dark:border-amber-800">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-amber-100 dark:bg-amber-900/50 rounded-lg flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-medium text-amber-600 dark:text-amber-400 uppercase tracking-wide mb-1">
                  Your Next Best Step
                </p>
                <p className="font-semibold text-amber-900 dark:text-amber-100">
                  {nextStep.label}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {nextStep.description}
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0" />
            </div>
          </div>
        )}

        {/* Checklist by Category */}
        <div className="space-y-4">
          {/* Information Gathered */}
          <div>
            <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3 flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Information Gathered
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[...groupedItems.financial, ...groupedItems.family, ...groupedItems.care].map((item) => (
                <div
                  key={item.id}
                  className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                    item.completed
                      ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800'
                      : 'bg-muted/30 border-border'
                  }`}
                >
                  {item.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                  ) : (
                    <Circle className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium truncate ${
                      item.completed ? 'text-emerald-900 dark:text-emerald-100' : 'text-muted-foreground'
                    }`}>
                      {item.label}
                    </p>
                  </div>
                  {item.priority === 'high' && !item.completed && (
                    <Badge variant="outline" className="text-xs bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300 border-amber-300 flex-shrink-0">
                      Priority
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Action Items */}
          <div>
            <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3 flex items-center gap-2">
              <ArrowRight className="w-4 h-4" />
              Next Actions
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {groupedItems.action.map((item) => (
                <div
                  key={item.id}
                  className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                    item.completed
                      ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800'
                      : 'bg-blue-50/50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800'
                  }`}
                >
                  {item.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                  ) : (
                    <Circle className="w-5 h-5 text-blue-500 flex-shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium ${
                      item.completed ? 'text-emerald-900 dark:text-emerald-100' : 'text-blue-900 dark:text-blue-100'
                    }`}>
                      {item.label}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Motivational Footer */}
        <div className="pt-4 border-t text-center">
          <p className="text-sm text-muted-foreground">
            <span className="font-medium">Remember:</span> Every step you complete brings your family closer to securing the care they deserve.
          </p>
        </div>
      </div>
    </Card>
  );
};
