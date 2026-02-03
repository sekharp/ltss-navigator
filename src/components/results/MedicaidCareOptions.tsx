import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Home, 
  Building, 
  Building2, 
  Heart, 
  Users, 
  Sun, 
  HandHeart, 
  DollarSign, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles,
  ExternalLink,
  TrendingDown,
  Wallet
} from "lucide-react";
import stateProfiles from "@/data/state_profiles.json";
import careCosts from "@/data/care_costs.json";

interface MedicaidCareOptionsProps {
  intakeData: any;
}

export const MedicaidCareOptions = ({ intakeData }: MedicaidCareOptionsProps) => {
  const stateCode = intakeData?.state || 'FL';
  const stateProfile = stateProfiles.find(s => s.state_code === stateCode);
  const stateName = stateProfile?.state_name || stateCode;
  
  // Get state-specific care costs from the states object
  const stateCareCosts = careCosts.states[stateCode as keyof typeof careCosts.states];
  const nationalCosts = careCosts.national_median;
  
  // Get state-specific care setting notes
  const homeNote = stateProfile?.setting_notes?.home || "HCBS waivers available through your state Medicaid office.";
  
  // Calculate potential monthly savings from care costs data
  const monthlyHomeCare = stateCareCosts?.home_health_aide || nationalCosts.home_health_aide;
  const annualSavings = monthlyHomeCare * 12;
  
  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const careOptions = [
    {
      icon: Home,
      title: "Home Health Aides",
      description: "Trained caregivers who come to your home to help with bathing, dressing, meals, and daily activities.",
      highlight: "Stay in your own home"
    },
    {
      icon: Sun,
      title: "Adult Day Care",
      description: "Daytime programs that provide activities, meals, and supervision while family caregivers work or rest.",
      highlight: "Respite for family"
    },
    {
      icon: HandHeart,
      title: "Paid Family Caregiving",
      description: "In many states, Medicaid can pay a family member to provide care—allowing loved ones to be compensated for caregiving.",
      highlight: "Family can be paid"
    },
    {
      icon: Users,
      title: "Caregiver Support Services",
      description: "Training, counseling, and respite care to help family caregivers avoid burnout and continue providing care.",
      highlight: "Support for caregivers"
    }
  ];

  return (
    <Card className="mb-8 shadow-soft overflow-hidden border-primary/20 w-full max-w-full">
      <div className="bg-gradient-to-r from-teal-500 to-emerald-500 px-4 sm:px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <Heart className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-heading text-lg font-semibold text-white">
              Medicaid Supports More Than Just Nursing Homes
            </h2>
            <p className="text-white/80 text-sm">
              Discover all the ways Medicaid can help your family
            </p>
          </div>
        </div>
      </div>

      <div className="p-5 space-y-6">
        {/* Empathetic intro */}
        <div className="flex items-start gap-3 p-4 bg-teal-50 dark:bg-teal-950/30 rounded-xl border border-teal-200 dark:border-teal-800">
          <Sparkles className="w-5 h-5 text-teal-600 dark:text-teal-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-teal-900 dark:text-teal-100">
              <span className="font-medium">Good news:</span> Most people think Medicaid only covers nursing home care—but that's not true!
            </p>
            <p className="text-sm text-teal-700 dark:text-teal-300 mt-2">
              Medicaid's <strong>Home and Community-Based Services (HCBS)</strong> help millions of families receive care at home, 
              stay connected to their communities, and avoid or delay moving to a facility.
            </p>
          </div>
        </div>

        {/* Care options grid */}
        <div>
          <h3 className="font-semibold text-base mb-4 flex items-center gap-2">
            <Home className="w-5 h-5 text-primary" />
            Home & Community Care Options
          </h3>
          
          <div className="grid gap-3 sm:grid-cols-2">
            {careOptions.map((option, index) => (
              <div 
                key={index}
                className="p-4 rounded-xl border border-border bg-gradient-to-br from-muted/30 to-muted/50 hover:shadow-sm transition-all"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <option.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <h4 className="font-medium text-sm">{option.title}</h4>
                      <Badge variant="secondary" className="text-xs bg-primary/10 text-primary border-0">
                        {option.highlight}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{option.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Paid family caregiver spotlight */}
        <div className="relative overflow-hidden rounded-xl border-2 border-amber-300 dark:border-amber-700 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/40 dark:to-orange-950/30 p-5">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center flex-shrink-0">
              <HandHeart className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-amber-900 dark:text-amber-200 mb-2">
                Can a Family Member Be Paid to Provide Care?
              </h4>
              <p className="text-sm text-amber-800 dark:text-amber-300 mb-3">
                <strong>Yes, in many states!</strong> Medicaid programs like <em>Consumer-Directed Care</em> or 
                <em> Self-Directed Services</em> allow you to hire a family member (sometimes a spouse, sometimes not) as your paid caregiver.
              </p>
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-amber-700 dark:text-amber-400">
                    The family member receives payment (typically hourly) for providing care
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-amber-700 dark:text-amber-400">
                    You choose who provides your care—giving you more control
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-amber-700 dark:text-amber-400">
                    Rules vary by state—some allow spouses, others only non-spouse relatives
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Other care settings */}
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="p-4 rounded-xl border border-border bg-muted/30">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                <Building className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              </div>
              <h4 className="font-medium text-sm">Assisted Living</h4>
            </div>
            <p className="text-xs text-muted-foreground">
              Some states cover assisted living through Medicaid waivers. You get help with daily activities 
              in a community setting while maintaining independence.
            </p>
          </div>
          
          <div className="p-4 rounded-xl border border-border bg-muted/30">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-900/50 flex items-center justify-center">
                <Building2 className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              </div>
              <h4 className="font-medium text-sm">Nursing Home Care</h4>
            </div>
            <p className="text-xs text-muted-foreground">
              When 24/7 skilled nursing care is needed, Medicaid covers nursing facility costs. 
              This remains an important option for those who need intensive care.
            </p>
          </div>
        </div>

        {/* Financial coaching box */}
        <div className="relative overflow-hidden rounded-xl border-2 border-emerald-300 dark:border-emerald-700 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/40 dark:to-teal-950/30 p-5">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center flex-shrink-0">
              <Wallet className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h4 className="font-semibold text-emerald-900 dark:text-emerald-200">
                  What This Could Mean for Your Finances
                </h4>
                <Badge className="bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 border-0 text-xs">
                  <TrendingDown className="w-3 h-3 mr-1" />
                  Savings
                </Badge>
              </div>
              
              <p className="text-sm text-emerald-800 dark:text-emerald-300 mb-4">
                If you're currently paying out-of-pocket for home care, Medicaid could significantly reduce or eliminate that cost.
              </p>
              
              <div className="p-4 bg-white/50 dark:bg-emerald-950/50 rounded-lg border border-emerald-200 dark:border-emerald-800">
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  <p className="text-sm font-medium text-emerald-900 dark:text-emerald-100">
                    Example for {stateName}:
                  </p>
                </div>
                <p className="text-sm text-emerald-700 dark:text-emerald-300">
                  If you're paying <span className="font-bold">{formatCurrency(monthlyHomeCare)}/month</span> for home care today, 
                  Medicaid could cover some or all of that—saving you up to{' '}
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">{formatCurrency(annualSavings)}/year</span>.
                </p>
              </div>
              
              <p className="text-xs text-emerald-600 dark:text-emerald-500 mt-3 italic">
                Actual coverage depends on your eligibility and the specific programs available in your state.
              </p>
            </div>
          </div>
        </div>

        {/* State-specific CTA */}
        <div className="p-5 bg-gradient-to-r from-primary/5 to-primary/10 rounded-xl border border-primary/20">
          <div className="flex items-center gap-2 mb-3">
            <Badge className="bg-primary/20 text-primary border-0">
              {stateName}
            </Badge>
            <span className="text-sm font-medium">Your State's Programs</span>
          </div>
          
          <p className="text-sm text-muted-foreground mb-4">
            <strong>These options are state-specific.</strong> {stateName} has its own HCBS waiver programs with unique 
            eligibility rules and services. Here's what's available in your state:
          </p>
          
          <div className="p-3 bg-muted/50 rounded-lg text-sm text-muted-foreground mb-4">
            <p className="font-medium text-foreground mb-1">Home & Community Care in {stateName}:</p>
            <p>{homeNote}</p>
          </div>
          
          {stateProfile?.links?.ltss_overview && (
            <Button variant="outline" className="gap-2" asChild>
              <a href={stateProfile.links.ltss_overview} target="_blank" rel="noopener noreferrer">
                Explore {stateName} Medicaid Programs
                <ExternalLink className="w-4 h-4" />
              </a>
            </Button>
          )}
        </div>

        {/* Supportive closing */}
        <div className="text-center p-5 bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-teal-950/30 dark:to-emerald-950/30 rounded-xl border border-teal-200 dark:border-teal-800">
          <div className="w-12 h-12 bg-teal-100 dark:bg-teal-900/50 rounded-full flex items-center justify-center mx-auto mb-3">
            <Users className="w-6 h-6 text-teal-600 dark:text-teal-400" />
          </div>
          <p className="font-medium text-teal-900 dark:text-teal-100 mb-2">
            You're not alone.
          </p>
          <p className="text-sm text-teal-700 dark:text-teal-300 max-w-md mx-auto">
            Thousands of families use Medicaid to stay in their homes with the care they need. 
            Whatever path you choose, support is available.
          </p>
        </div>
      </div>
    </Card>
  );
};
