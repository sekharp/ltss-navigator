import { DollarSign, Home, Heart, Phone, ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import careCostsData from "@/data/care_costs.json";
import stateProfiles from "@/data/state_profiles.json";

interface StickySummaryBarProps {
  intakeData: any;
  isVisible: boolean;
}

export const StickySummaryBar = ({ intakeData, isVisible }: StickySummaryBarProps) => {
  const stateCode = intakeData?.state || 'FL';
  const setting = intakeData?.setting || 'nursing_facility';
  const isMarried = intakeData?.marital_status === 'married_community_spouse';
  const isHomeowner = intakeData?.homeowner === true;
  
  const stateProfile = stateProfiles.find(s => s.state_code === stateCode);
  const stateName = stateProfile?.state_name || stateCode;
  
  // Get state-specific care costs
  const stateCosts = (careCostsData.states as Record<string, any>)[stateCode] || careCostsData.national_median;
  
  // Calculate annual savings based on care setting
  let monthlyCost = 0;
  switch (setting) {
    case 'nursing_facility':
      monthlyCost = stateCosts.nursing_home_semi_private || careCostsData.national_median.nursing_home_semi_private;
      break;
    case 'assisted_living':
      monthlyCost = stateCosts.assisted_living || careCostsData.national_median.assisted_living;
      break;
    case 'home':
      monthlyCost = stateCosts.home_health_aide || careCostsData.national_median.home_health_aide;
      break;
    default:
      monthlyCost = stateCosts.nursing_home_semi_private || careCostsData.national_median.nursing_home_semi_private;
  }
  
  const annualSavings = monthlyCost * 12;
  
  const formatCurrency = (amount: number) => {
    if (amount >= 1000) {
      return `$${Math.round(amount / 1000)}k`;
    }
    return `$${amount.toLocaleString()}`;
  };

  const items = [
    {
      icon: DollarSign,
      value: `Up to ${formatCurrency(annualSavings)}/yr`,
      label: "Potential Savings",
      color: "text-emerald-600 dark:text-emerald-400",
      bgColor: "bg-emerald-100 dark:bg-emerald-900/50"
    },
    ...(isHomeowner ? [{
      icon: Home,
      value: "Protected",
      label: "Your Home",
      color: "text-amber-600 dark:text-amber-400",
      bgColor: "bg-amber-100 dark:bg-amber-900/50"
    }] : []),
    ...((stateProfile?.setting_notes?.home) ? [{
      icon: Heart,
      value: "Available",
      label: "Paid Family Care",
      color: "text-rose-600 dark:text-rose-400",
      bgColor: "bg-rose-100 dark:bg-rose-900/50"
    }] : []),
    {
      icon: Phone,
      value: "Ready",
      label: "Local Resources",
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-100 dark:bg-blue-900/50"
    }
  ];

  return (
    <div 
      className={`fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b shadow-md transition-transform duration-300 ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Key Stats */}
          <div className="flex items-center gap-1.5 sm:gap-3 overflow-x-auto pb-1 scrollbar-hide w-full">
            {items.map((item, index) => (
              <div 
                key={index}
                className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full border bg-card whitespace-nowrap flex-shrink-0"
              >
                <div className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center ${item.bgColor}`}>
                  <item.icon className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${item.color}`} />
                </div>
                <div className="flex flex-col">
                  <span className={`text-xs sm:text-sm font-bold ${item.color}`}>{item.value}</span>
                  <span className="text-[9px] sm:text-[10px] text-muted-foreground leading-none">{item.label}</span>
                </div>
              </div>
            ))}
          </div>
          
          {/* State Badge */}
          <Badge variant="outline" className="hidden sm:flex shrink-0">
            {stateName}
          </Badge>
        </div>
      </div>
    </div>
  );
};
