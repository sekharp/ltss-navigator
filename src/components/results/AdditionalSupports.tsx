import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronDown, Shield, Heart, Users, ExternalLink, Package } from "lucide-react";

interface AdditionalSupportsProps {
  intakeData: any;
}

// Dementia-related diagnoses that qualify for GUIDE
const DEMENTIA_CONDITIONS = [
  'alzheimers',
  'lewy_body',
  'ftd_bvftd',
  'ftd_ppa',
  'vascular_dementia',
  'dementia_other',
  'psp',
  'cbd',
  'huntingtons'
];

export const AdditionalSupports = ({ intakeData }: AdditionalSupportsProps) => {
  // All items expanded by default
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());

  // Check veteran status
  const isVeteran = intakeData?.veteran_status === 'yes';
  
  // Check Medicare status
  const hasMedicare = intakeData?.medicare_status === 'yes';
  
  // Check for dementia - multiple detection methods
  const conditionsSelected = intakeData?.conditions_selected || [];
  const primaryDiagnosis = intakeData?.primary_diagnosis;
  const hasCognitiveImpairment = intakeData?.cognitive_impairment === true;
  const secondaryConditions = intakeData?.health_conditions?.secondary_conditions || [];
  
  const hasDementia = 
    DEMENTIA_CONDITIONS.some(c => conditionsSelected.includes(c)) ||
    DEMENTIA_CONDITIONS.includes(primaryDiagnosis) ||
    DEMENTIA_CONDITIONS.some(c => secondaryConditions.includes(c)) ||
    hasCognitiveImpairment;

  const supports = [];

  // VA Benefits - for veterans or spouses of veterans
  if (isVeteran) {
    supports.push({
      id: 'va',
      title: 'VA Long-Term Care Benefits',
      icon: <Shield className="w-5 h-5 text-blue-600" />,
      color: 'border-blue-200 bg-blue-50/50 dark:bg-blue-950/20',
      content: (
        <div className="space-y-3 text-sm">
          <p className="text-muted-foreground">
            Veterans and their spouses may qualify for VA programs that help pay for long-term care at home or in a facility.
          </p>
          
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 flex-shrink-0" />
              <div>
                <strong>Aid & Attendance Pension:</strong>
                <span className="text-muted-foreground"> Up to $2,700/month for veterans (or $1,800/month for surviving spouses) who need regular help with daily activities.</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 flex-shrink-0" />
              <div>
                <strong>VA Community Care:</strong>
                <span className="text-muted-foreground"> Home health aides, adult day health care, and homemaker services.</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 flex-shrink-0" />
              <div>
                <strong>State Veterans Homes:</strong>
                <span className="text-muted-foreground"> Nursing home care at reduced cost through VA-partnered facilities.</span>
              </div>
            </div>
          </div>

          <div className="bg-blue-100 dark:bg-blue-900/30 rounded p-2 text-xs">
            <strong>Good to know:</strong> VA benefits can often be combined with Medicaid LTSS for more comprehensive coverage.
          </div>

          <div className="pt-2 space-y-1">
            <p className="font-medium text-xs">Who qualifies:</p>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>• Wartime veterans with 90+ days active duty</li>
              <li>• Surviving spouses of eligible veterans</li>
              <li>• Must meet income and asset limits (varies by program)</li>
            </ul>
          </div>
          
          <a 
            href="https://www.va.gov/health-care/about-va-health-benefits/long-term-care/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-blue-600 hover:underline mt-2 font-medium"
          >
            <ExternalLink className="w-3 h-3" />
            Learn about VA long-term care options
          </a>
        </div>
      )
    });
  }

  // Medicare Short-Term Help
  if (hasMedicare) {
    supports.push({
      id: 'medicare',
      title: 'Medicare Skilled Nursing Coverage',
      icon: <Heart className="w-5 h-5 text-emerald-600" />,
      color: 'border-emerald-200 bg-emerald-50/50 dark:bg-emerald-950/20',
      content: (
        <div className="space-y-3 text-sm">
          <p className="text-muted-foreground">
            Medicare covers short-term nursing home stays after a hospital stay—but only for a limited time. Understanding these limits helps you plan ahead.
          </p>
          
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1.5 flex-shrink-0" />
              <div>
                <strong>Days 1–20:</strong>
                <span className="text-muted-foreground"> Fully covered after a qualifying 3-day hospital stay.</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1.5 flex-shrink-0" />
              <div>
                <strong>Days 21–100:</strong>
                <span className="text-muted-foreground"> You pay about $204/day copay (2024 rate).</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-1.5 flex-shrink-0" />
              <div>
                <strong>After 100 days:</strong>
                <span className="text-muted-foreground"> Medicare coverage ends. This is when Medicaid LTSS becomes essential.</span>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 dark:bg-amber-900/20 rounded p-2 text-xs border border-amber-200 dark:border-amber-800">
            <strong>Important:</strong> Medicare does NOT cover long-term custodial care. Start your Medicaid application early—ideally before the 100 days run out.
          </div>
          
          <a 
            href="https://www.medicare.gov/coverage/skilled-nursing-facility-snf-care"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-emerald-600 hover:underline mt-2 font-medium"
          >
            <ExternalLink className="w-3 h-3" />
            Medicare nursing home coverage details
          </a>
        </div>
      )
    });
  }

  // GUIDE Program - for Medicare beneficiaries with dementia
  if (hasDementia && hasMedicare) {
    supports.push({
      id: 'guide',
      title: 'Medicare GUIDE Program',
      subtitle: 'Dementia Care & Caregiver Support',
      icon: <Users className="w-5 h-5 text-purple-600" />,
      color: 'border-purple-200 bg-purple-50/50 dark:bg-purple-950/20',
      badge: 'New Program',
      content: (
        <div className="space-y-3 text-sm">
          <p className="text-muted-foreground">
            GUIDE (Guiding an Improved Dementia Experience) is a new Medicare program that provides comprehensive support for people with dementia and their caregivers.
          </p>
          
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-1.5 flex-shrink-0" />
              <div>
                <strong>Care Navigator:</strong>
                <span className="text-muted-foreground"> A dedicated person who helps coordinate doctors, services, and resources—so you're not doing it alone.</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-1.5 flex-shrink-0" />
              <div>
                <strong>Respite Care:</strong>
                <span className="text-muted-foreground"> Up to $2,500+ per year to pay for someone to give you a break from caregiving.</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-1.5 flex-shrink-0" />
              <div>
                <strong>24/7 Support Line:</strong>
                <span className="text-muted-foreground"> Call anytime for urgent help with behavioral issues or care questions.</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-1.5 flex-shrink-0" />
              <div>
                <strong>Caregiver Training:</strong>
                <span className="text-muted-foreground"> Learn skills to manage symptoms, reduce stress, and provide better care.</span>
              </div>
            </div>
          </div>

          <div className="bg-purple-100 dark:bg-purple-900/30 rounded p-2 text-xs">
            <strong>How to enroll:</strong> Ask your doctor if they're part of a GUIDE participant organization. If not, you can search for participating providers in your area.
          </div>

          <div className="pt-2 space-y-1">
            <p className="font-medium text-xs">Who qualifies:</p>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>• Must have Medicare (not just Medicare Advantage)</li>
              <li>• Diagnosed with dementia (any type)</li>
              <li>• Have an unpaid caregiver (family member or friend)</li>
              <li>• Not currently in a nursing home</li>
            </ul>
          </div>
          
          <a 
            href="https://www.cms.gov/priorities/innovation/innovation-models/guide"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-purple-600 hover:underline mt-2 font-medium"
          >
            <ExternalLink className="w-3 h-3" />
            Learn more about GUIDE
          </a>
        </div>
      )
    });
  }

  if (supports.length === 0) return null;

  return (
    <Card className="mb-8 shadow-soft overflow-hidden">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
            <Package className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-heading text-lg font-semibold text-white">
              Additional Benefits You May Qualify For
            </h2>
            <p className="text-white/80 text-xs">
              Based on your answers, these programs may also help
            </p>
          </div>
        </div>
      </div>

      <div className="p-4">
        <p className="text-sm text-muted-foreground mb-4">
          💜 Most families don't know these programs exist. You're already ahead by exploring your options.
        </p>

        <div className="space-y-3">
          {supports.map((support) => {
            const isOpen = !collapsed.has(support.id);
            const toggleCollapsed = () => {
              setCollapsed(prev => {
                const next = new Set(prev);
                if (next.has(support.id)) {
                  next.delete(support.id);
                } else {
                  next.add(support.id);
                }
                return next;
              });
            };
            return (
              <div key={support.id} className={`border rounded-lg overflow-hidden ${support.color}`}>
                <button
                  onClick={toggleCollapsed}
                  className="w-full flex items-center justify-between p-3 hover:bg-black/5 transition-colors text-left"
                >
                  <div className="flex items-center gap-2">
                    {support.icon}
                    <div>
                      <span className="font-medium">{support.title}</span>
                      {support.subtitle && (
                        <span className="text-xs text-muted-foreground ml-2">— {support.subtitle}</span>
                      )}
                    </div>
                    {support.badge && (
                      <Badge className="bg-purple-600 text-white text-xs">{support.badge}</Badge>
                    )}
                  </div>
                  <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 border-t">
                    <div className="pt-3">
                      {support.content}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
};