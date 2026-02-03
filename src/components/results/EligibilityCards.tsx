import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, DollarSign, Users, Home, FileCheck, Shield, TrendingUp, Wallet, ExternalLink } from "lucide-react";
import stateProfiles from "@/data/state_profiles.json";

interface EligibilityCardsProps {
  intakeData: any;
}

// Helper to extract just the dollar amount from limit strings
const extractDollarAmount = (limitStr: string): string => {
  const match = limitStr.match(/~?\$[\d,]+(?:\/mo)?/);
  return match ? match[0] : limitStr;
};

// Helper to extract the descriptive note from limit strings
const extractLimitNote = (limitStr: string): string | null => {
  // Remove the dollar amount part and clean up
  const withoutAmount = limitStr.replace(/~?\$[\d,]+(?:\/mo)?\s*/, '').trim();
  // Remove leading punctuation like ( or –
  const cleaned = withoutAmount.replace(/^[\(\–\-–]\s*/, '').replace(/\)$/, '').trim();
  return cleaned.length > 3 ? cleaned : null;
};

// Key number tile component for visual anchors
const KeyNumberTile = ({ 
  icon: Icon, 
  value, 
  label, 
  explainer, 
  colorClass 
}: { 
  icon: any; 
  value: string; 
  label: string; 
  explainer: string; 
  colorClass: string;
}) => (
  <div className={`relative overflow-hidden rounded-xl border-2 ${colorClass} p-3 sm:p-4 transition-all hover:shadow-lg`}>
    <div className="flex items-start gap-3">
      <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${colorClass.includes('emerald') ? 'bg-emerald-100 dark:bg-emerald-900/50' : colorClass.includes('blue') ? 'bg-blue-100 dark:bg-blue-900/50' : 'bg-amber-100 dark:bg-amber-900/50'}`}>
        <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${colorClass.includes('emerald') ? 'text-emerald-600 dark:text-emerald-400' : colorClass.includes('blue') ? 'text-blue-600 dark:text-blue-400' : 'text-amber-600 dark:text-amber-400'}`} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">{label}</p>
        <p className={`text-lg sm:text-xl font-bold leading-tight ${colorClass.includes('emerald') ? 'text-emerald-700 dark:text-emerald-300' : colorClass.includes('blue') ? 'text-blue-700 dark:text-blue-300' : 'text-amber-700 dark:text-amber-300'}`}>
          {value}
        </p>
      </div>
    </div>
    <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-muted-foreground leading-snug">
      {explainer}
    </p>
  </div>
);

export const EligibilityCards = ({ intakeData }: EligibilityCardsProps) => {
  const isMarried = intakeData?.marital_status === 'married_community_spouse';
  const isHomeowner = intakeData?.homeowner === true;
  const stateCode = intakeData?.state || 'FL';
  
  // Get state-specific data
  const stateProfile = stateProfiles.find(s => s.state_code === stateCode);
  const stateName = stateProfile?.state_name || stateCode;

  // Format number with commas
  const formatNumber = (num: number | string | undefined) => {
    if (typeof num === 'number') {
      return num.toLocaleString();
    }
    if (typeof num === 'string') {
      return num;
    }
    return 'N/A';
  };

  // Calculate percentages for LTSS breakdown
  const ltssTotal = typeof stateProfile?.ltss_users === 'number' ? stateProfile.ltss_users : 0;
  const ltssHcbs = typeof stateProfile?.ltss_hcbs === 'number' ? stateProfile.ltss_hcbs : 0;
  const ltssInstitutional = typeof stateProfile?.ltss_institutional === 'number' ? stateProfile.ltss_institutional : 0;
  const hcbsPercent = ltssTotal > 0 ? Math.round((ltssHcbs / ltssTotal) * 100) : 0;
  const institutionalPercent = ltssTotal > 0 ? Math.round((ltssInstitutional / ltssTotal) * 100) : 0;

  // Extract home equity limit from state profile
  const homeEquityLimit = stateProfile?.home_exemption_note?.match(/\$[\d,]+/)?.[0] || '$713,000';

  return (
    <Card className="mb-8 shadow-soft overflow-hidden w-full max-w-full">
      <div className="bg-primary px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <FileCheck className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-heading text-lg font-semibold text-white">
              What Medicaid Looks At
            </h2>
          </div>
          {stateProfile && (
            <Badge variant="secondary" className="bg-white/20 text-white border-0">
              {stateName}
            </Badge>
          )}
        </div>
      </div>

      <div className="p-4">
        <p className="text-sm text-muted-foreground mb-2">
          Here's a simple view of what Medicaid considers in {stateName}. Don't worry—you may qualify even if it seems complicated.
        </p>
        <p className="text-sm text-primary/80 italic mb-5">
          💙 These rules can feel overwhelming—even professionals find them confusing. You're doing great by learning about them.
        </p>

        {/* Key Number Tiles - Visual Anchors */}
        {stateProfile && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-6">
            <KeyNumberTile
              icon={TrendingUp}
              value={extractDollarAmount(stateProfile.income_limit || '$2,901/mo')}
              label="Income Limit"
              explainer={`${extractLimitNote(stateProfile.income_limit || '') ? extractLimitNote(stateProfile.income_limit || '') + '. ' : ''}This is ${stateName}'s income limit for Medicaid long-term care. ${stateProfile.has_qit ? 'A Miller Trust can help if you exceed this.' : 'Your income must fall below this amount.'}`}
              colorClass="border-emerald-200 dark:border-emerald-800 bg-gradient-to-br from-emerald-50 to-emerald-100/50 dark:from-emerald-950/30 dark:to-emerald-900/20"
            />
            <KeyNumberTile
              icon={Wallet}
              value={extractDollarAmount(stateProfile.asset_limit || '$2,000')}
              label="Asset Limit"
              explainer={`${extractLimitNote(stateProfile.asset_limit || '') ? extractLimitNote(stateProfile.asset_limit || '') + '. ' : ''}This is the maximum countable assets allowed. Your home, one car, and burial funds usually don't count toward this limit.`}
              colorClass="border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/30 dark:to-blue-900/20"
            />
            {isHomeowner && (
              <KeyNumberTile
                icon={Home}
                value={homeEquityLimit}
                label="Protected Home Value"
                explainer="Your home equity is protected up to this amount while you or your spouse lives there. This is a federal safeguard."
                colorClass="border-amber-200 dark:border-amber-800 bg-gradient-to-br from-amber-50 to-amber-100/50 dark:from-amber-950/30 dark:to-amber-900/20"
              />
            )}
            {isMarried && (
              <KeyNumberTile
                icon={Shield}
                value="$154,140"
                label="Spousal Asset Protection"
                explainer="Your healthy spouse can keep up to this amount in savings (2024). This protects them from impoverishment."
                colorClass="border-amber-200 dark:border-amber-800 bg-gradient-to-br from-amber-50 to-amber-100/50 dark:from-amber-950/30 dark:to-amber-900/20"
              />
            )}
          </div>
        )}

        {/* Miller Trust badge if applicable */}
        {stateProfile?.has_qit && (
          <div className="mb-5 p-3 bg-violet-50 dark:bg-violet-950/30 rounded-lg border border-violet-200 dark:border-violet-800 flex items-center gap-3">
            <div className="w-8 h-8 bg-violet-100 dark:bg-violet-900/50 rounded-full flex items-center justify-center flex-shrink-0">
              <FileCheck className="w-4 h-4 text-violet-600 dark:text-violet-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-violet-900 dark:text-violet-100">Miller Trust May Be Needed</p>
              <p className="text-xs text-muted-foreground">{stateName} is an income cap state. A Qualified Income Trust can help you qualify even if income exceeds the limit.</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          {/* Care Needs Card */}
          <div className="border rounded-lg p-4 bg-rose-50/50 dark:bg-rose-950/20 border-rose-200 dark:border-rose-800">
            <div className="flex items-center gap-2 mb-3">
              <Heart className="w-5 h-5 text-rose-600" />
              <h3 className="font-semibold text-rose-900 dark:text-rose-100">Care Needs</h3>
            </div>
            <ul className="space-y-1.5 text-sm">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-rose-500 rounded-full mt-1.5 flex-shrink-0" />
                Help with daily activities (bathing, dressing, eating)
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-rose-500 rounded-full mt-1.5 flex-shrink-0" />
                Supervision for safety or memory issues
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-rose-500 rounded-full mt-1.5 flex-shrink-0" />
                Medical or nursing care needs
              </li>
            </ul>
            {stateProfile?.level_of_care && (
              <p className="mt-3 text-xs text-muted-foreground border-t pt-2">
                <span className="font-medium">{stateName}:</span> {stateProfile.level_of_care}
              </p>
            )}
          </div>

          {/* Financial Card */}
          <div className="border rounded-lg p-4 bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800">
            <div className="flex items-center gap-2 mb-3">
              <DollarSign className="w-5 h-5 text-emerald-600" />
              <h3 className="font-semibold text-emerald-900 dark:text-emerald-100">Money & Assets</h3>
            </div>
            <ul className="space-y-1.5 text-sm">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1.5 flex-shrink-0" />
                <span>
                  <span className="font-medium">Income:</span> {stateProfile?.income_limit || 'Varies by state'}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1.5 flex-shrink-0" />
                <span>
                  <span className="font-medium">Assets:</span> {stateProfile?.asset_limit || '$2,000 typical'}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1.5 flex-shrink-0" />
                Home, one car, and burial funds often don't count
              </li>
            </ul>
            {stateProfile?.special_rules && (
              <p className="mt-3 text-xs text-muted-foreground border-t pt-2">
                <span className="font-medium">Note:</span> {stateProfile.special_rules.slice(0, 150)}...
              </p>
            )}
          </div>

          {/* Spousal Protections Card */}
          {isMarried && (
            <div className="border rounded-lg p-4 bg-blue-50/50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
              <div className="flex items-center gap-2 mb-3">
                <Users className="w-5 h-5 text-blue-600" />
                <h3 className="font-semibold text-blue-900 dark:text-blue-100">If You're Married</h3>
              </div>
              <ul className="space-y-1.5 text-sm">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 flex-shrink-0" />
                  The healthy spouse may keep their own income
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 flex-shrink-0" />
                  They may keep up to ~$148,620 in savings (2023)
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 flex-shrink-0" />
                  Rules protect the spouse from going broke
                </li>
              </ul>
              {stateProfile?.spousal_protections_note && (
                <p className="mt-3 text-xs text-muted-foreground border-t pt-2">
                  <span className="font-medium">{stateName}:</span> {stateProfile.spousal_protections_note}
                </p>
              )}
            </div>
          )}

          {/* Home Protections Card */}
          {isHomeowner && (
            <div className="border rounded-lg p-4 bg-amber-50/50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800">
              <div className="flex items-center gap-2 mb-3">
                <Home className="w-5 h-5 text-amber-600" />
                <h3 className="font-semibold text-amber-900 dark:text-amber-100">If You Own a Home</h3>
              </div>
              <ul className="space-y-1.5 text-sm">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-1.5 flex-shrink-0" />
                  Your home usually doesn't count against you
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-1.5 flex-shrink-0" />
                  It stays protected while spouse or dependent lives there
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-1.5 flex-shrink-0" />
                  You may consider talking with a counselor about long-term plans
                </li>
              </ul>
              {stateProfile?.home_exemption_note && (
                <p className="mt-3 text-xs text-muted-foreground border-t pt-2">
                  <span className="font-medium">{stateName}:</span> {stateProfile.home_exemption_note}
                </p>
              )}
            </div>
          )}

          {/* Single Applicant */}
          {!isMarried && (
            <div className="border rounded-lg p-4 bg-blue-50/50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
              <div className="flex items-center gap-2 mb-3">
                <Users className="w-5 h-5 text-blue-600" />
                <h3 className="font-semibold text-blue-900 dark:text-blue-100">If They're Single</h3>
              </div>
              <ul className="space-y-1.5 text-sm">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 flex-shrink-0" />
                  Most income goes toward care costs
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 flex-shrink-0" />
                  They keep a small personal allowance each month
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 flex-shrink-0" />
                  Simple cases often move quickly
                </li>
              </ul>
            </div>
          )}

          {/* Renter */}
          {!isHomeowner && (
            <div className="border rounded-lg p-4 bg-amber-50/50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800">
              <div className="flex items-center gap-2 mb-3">
                <Home className="w-5 h-5 text-amber-600" />
                <h3 className="font-semibold text-amber-900 dark:text-amber-100">If They Rent</h3>
              </div>
              <ul className="space-y-1.5 text-sm">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-1.5 flex-shrink-0" />
                  No home value to worry about
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-1.5 flex-shrink-0" />
                  Application is often simpler
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-1.5 flex-shrink-0" />
                  Focus is on income and savings
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* LTSS Users breakdown with visual chart */}
        {stateProfile && ltssTotal > 0 && (
          <div className="mt-6 p-4 bg-gradient-to-br from-violet-50 to-indigo-50 dark:from-violet-950/30 dark:to-indigo-950/30 rounded-lg border border-violet-200 dark:border-violet-800">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="font-semibold text-violet-900 dark:text-violet-100 flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  You're Part of a Large Safety Net
                </h4>
                <p className="text-xs text-muted-foreground mt-1">
                  {stateName} residents currently receiving Medicaid long-term care (2022)
                </p>
              </div>
              <a 
                href="https://atiadvisory.com/ltss-users-by-state-and-county" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-xs text-violet-600 dark:text-violet-400 hover:underline flex items-center gap-1"
              >
                Source <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            
            <div className="text-center mb-4">
              <span className="text-3xl font-bold text-violet-700 dark:text-violet-300">
                {formatNumber(ltssTotal)}
              </span>
              <span className="text-sm text-muted-foreground ml-2">total LTSS users</span>
            </div>

            {/* Visual breakdown bar */}
            <div className="mb-3">
              <div className="flex rounded-full overflow-hidden h-6 bg-muted/50">
                <div 
                  className="bg-emerald-500 flex items-center justify-center text-xs font-medium text-white"
                  style={{ width: `${hcbsPercent}%` }}
                >
                  {hcbsPercent >= 15 && `${hcbsPercent}%`}
                </div>
                <div 
                  className="bg-amber-500 flex items-center justify-center text-xs font-medium text-white"
                  style={{ width: `${institutionalPercent}%` }}
                >
                  {institutionalPercent >= 15 && `${institutionalPercent}%`}
                </div>
              </div>
            </div>

            {/* Legend with numbers */}
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-emerald-500 rounded-full flex-shrink-0" />
                <div>
                  <span className="font-medium text-emerald-700 dark:text-emerald-400">Home & Community</span>
                  <p className="text-xs text-muted-foreground">
                    {formatNumber(ltssHcbs)} people ({hcbsPercent}%)
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-amber-500 rounded-full flex-shrink-0" />
                <div>
                  <span className="font-medium text-amber-700 dark:text-amber-400">Nursing Facilities</span>
                  <p className="text-xs text-muted-foreground">
                    {formatNumber(ltssInstitutional)} people ({institutionalPercent}%)
                  </p>
                </div>
              </div>
            </div>

            <p className="text-xs text-muted-foreground mt-3 text-center italic">
              Most people receive care at home. You have many options and are not alone on this journey.
            </p>
          </div>
        )}
      </div>
    </Card>
  );
};
