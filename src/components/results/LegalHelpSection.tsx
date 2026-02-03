import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Scale, Phone, ExternalLink, AlertCircle, Users, FileText, MapPin, Building } from "lucide-react";
import { EvaluationResponse } from "@/types/schemas";
import stateProfiles from "@/data/state_profiles.json";

interface LegalHelpSectionProps {
  intakeData: any;
  evaluation: EvaluationResponse | null;
}

export const LegalHelpSection = ({ intakeData, evaluation }: LegalHelpSectionProps) => {
  const isMarried = intakeData?.marital_status === 'married_community_spouse';
  const isHomeowner = intakeData?.homeowner === true;
  const hasTransfers = intakeData?.transfers_60mo === true;
  const stateCode = intakeData?.state || 'FL';

  // Get state-specific data
  const stateProfile = stateProfiles.find(s => s.state_code === stateCode);
  const stateName = stateProfile?.state_name || stateCode;

  // When legal help may be valuable
  const legalReasons = [
    ...(isMarried ? ['You are married and may want to learn about spouse protections'] : []),
    ...(isHomeowner ? ['You own a home and may want to plan ahead'] : []),
    ...(hasTransfers ? ['There were recent gifts or transfers to discuss'] : []),
    ...(evaluation?.blocking_factors?.length ? ['Some parts of the situation may be complex'] : [])
  ];

  // Key free resources - combine with state-specific data
  const freeResources = [
    {
      name: 'Your Local Aging Office (AAA)',
      description: 'Free help with applications and questions',
      icon: <Users className="w-4 h-4 text-primary" />,
      link: stateProfile?.links?.find_local_office || 'https://eldercare.acl.gov/',
      isStateSpecific: !!stateProfile?.links?.find_local_office
    },
    {
      name: 'Legal Aid',
      description: 'Free legal help for those who qualify',
      icon: <Scale className="w-4 h-4 text-primary" />,
      link: 'https://www.lawhelp.org/'
    },
    {
      name: 'SHIP Counselor',
      description: 'Free Medicare and Medicaid guidance',
      icon: <FileText className="w-4 h-4 text-primary" />,
      link: 'https://www.shiphelp.org/'
    }
  ];

  return (
    <Card className="mb-8 shadow-soft overflow-hidden">
      <div className="bg-amber-600 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <Scale className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-heading text-lg font-semibold text-white">
              Free Help & Resources
            </h2>
          </div>
          <Badge variant="secondary" className="bg-white/20 text-white border-0">
            {stateName}
          </Badge>
        </div>
      </div>

      <div className="p-4 space-y-6">
        <p className="text-sm text-amber-700/80 dark:text-amber-400/80 italic">
          🧡 Asking for help is a sign of strength, not weakness. These free resources exist because families like yours deserve support.
        </p>
        {/* State-specific referral agencies */}
        {stateProfile?.key_referral_agencies && (
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <Building className="w-4 h-4 text-primary" />
              {stateName} Resources
            </h3>
            <p className="text-sm text-muted-foreground">
              {stateProfile.key_referral_agencies}
            </p>
          </div>
        )}

        {/* When a lawyer may help */}
        {legalReasons.length > 0 && (
          <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
            <h3 className="font-semibold text-amber-900 dark:text-amber-100 mb-2 flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              When You May Consider Legal Help
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              You don't always need a lawyer, but it may help in cases like these:
            </p>
            <ul className="space-y-1.5 text-sm">
              {legalReasons.map((reason, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-1.5 flex-shrink-0" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Free Help First */}
        <div>
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Badge variant="secondary" className="bg-secondary/20">Start Here</Badge>
            Free Help—No Cost
          </h3>
          <p className="text-sm text-muted-foreground mb-3">
            These groups help families like yours every day—for free.
          </p>
          <div className="grid gap-3">
            {freeResources.map((resource, i) => (
              <a
                key={i}
                href={resource.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 border rounded-lg hover:bg-muted/30 transition-colors group"
              >
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  {resource.icon}
                </div>
                <div className="flex-1">
                  <div className="font-medium group-hover:text-primary flex items-center gap-2">
                    {resource.name}
                    {resource.isStateSpecific && (
                      <Badge variant="outline" className="text-xs">{stateName}</Badge>
                    )}
                  </div>
                  <div className="text-sm text-muted-foreground">{resource.description}</div>
                </div>
                <ExternalLink className="w-4 h-4 text-muted-foreground" />
              </a>
            ))}
          </div>
        </div>

        {/* Local referrals from evaluation */}
        {evaluation?.referrals && (
          <div>
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              Near You in {stateName}
            </h3>
            <div className="grid gap-2">
              {evaluation.referrals.adrc_or_aaa?.slice(0, 2).map((ref, i) => (
                <div key={i} className="flex items-center justify-between p-3 border rounded-lg bg-muted/20">
                  <div>
                    <div className="font-medium text-sm">{ref.name}</div>
                    {ref.phone && (
                      <a href={`tel:${ref.phone}`} className="text-xs text-primary hover:underline flex items-center gap-1">
                        <Phone className="w-3 h-3" />
                        {ref.phone}
                      </a>
                    )}
                  </div>
                  {ref.url && (
                    <a href={ref.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* State Medicaid link */}
        {stateProfile?.links?.apply_or_contact && (
          <a
            href={stateProfile.links.apply_or_contact}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 border-2 border-primary/30 rounded-lg hover:bg-primary/5 transition-colors group"
          >
            <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
              <FileText className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <div className="font-medium group-hover:text-primary">{stateName} Medicaid Website</div>
              <div className="text-sm text-muted-foreground">Official state information and applications</div>
            </div>
            <ExternalLink className="w-4 h-4 text-primary" />
          </a>
        )}

        {/* Elder Law Attorney Section - Expanded by default */}
        <div className="border-t pt-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Scale className="w-5 h-5 text-amber-600" />
              <h3 className="font-semibold text-foreground">Elder Law Attorney</h3>
            </div>
            
            {/* Value Proposition */}
            <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
              <p className="text-sm font-medium text-amber-900 dark:text-amber-100 mb-2">
                Why families invest in elder law help:
              </p>
              <p className="text-sm text-amber-800 dark:text-amber-200 mb-3">
                A consultation typically costs <strong>$200–$500</strong>, and full planning runs <strong>$2,000–$10,000</strong>. 
                This investment can help protect:
              </p>
              <ul className="space-y-2 text-sm text-amber-800 dark:text-amber-200">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-1.5 flex-shrink-0" />
                  <span><strong>Your life savings</strong> — proper planning can preserve $100,000 to $1,000,000+ in assets</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-1.5 flex-shrink-0" />
                  <span><strong>Your home</strong> — strategies exist to protect the family home from estate recovery</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-1.5 flex-shrink-0" />
                  <span><strong>Your spouse</strong> — maximize the income and assets your spouse can keep</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-1.5 flex-shrink-0" />
                  <span><strong>Your family</strong> — ensure assets pass to children and grandchildren, not to care costs</span>
                </li>
              </ul>
            </div>

            {/* When it helps most */}
            <div className="text-sm text-muted-foreground">
              <p className="font-medium mb-2">Elder law attorneys specialize in:</p>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-primary rounded-full" />
                  <span>Medicaid planning</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-primary rounded-full" />
                  <span>Asset protection trusts</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-primary rounded-full" />
                  <span>Spousal protections</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-primary rounded-full" />
                  <span>Estate planning</span>
                </div>
              </div>
            </div>

            {/* Find an attorney - using verified NAELA link */}
            <a
              href="https://www.naela.org/findlawyer"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 border-2 border-amber-300 dark:border-amber-700 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-950/30 transition-colors group"
            >
              <div className="w-10 h-10 bg-amber-100 dark:bg-amber-900/50 rounded-full flex items-center justify-center">
                <Scale className="w-5 h-5 text-amber-600" />
              </div>
              <div className="flex-1">
                <div className="font-medium group-hover:text-amber-700 dark:group-hover:text-amber-400">
                  Find an Elder Law Attorney Near You
                </div>
                <div className="text-sm text-muted-foreground">
                  National Academy of Elder Law Attorneys (NAELA) directory
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-amber-600" />
            </a>
          </div>
        </div>

        {/* Estate recovery note */}
        {stateProfile?.estate_recovery_note && (
          <div className="text-xs text-muted-foreground bg-muted/20 p-3 rounded-lg">
            <span className="font-medium">About estate recovery in {stateName}:</span> {stateProfile.estate_recovery_note}
          </div>
        )}
      </div>
    </Card>
  );
};
