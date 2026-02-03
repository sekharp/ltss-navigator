import { useState, useEffect, useCallback, type CSSProperties } from "react";
import {
  LayoutDashboard,
  DollarSign,
  ClipboardList,
  Users,
  ChevronLeft,
  ChevronRight,
  Home,
  Heart,
  Scale,
  Download,
  MessageSquare,
  TrendingUp,
  Calendar,
  Shield,
  Pencil,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";
import stateProfiles from "@/data/state_profiles.json";
import careCosts from "@/data/care_costs.json";
import { t } from "@/lib/i18n";

interface ResultsSidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  intakeData: any;
  onEditPlan?: () => void;
}

const getTabs = () => [
  { 
    id: 'overview', 
    label: t('results.sidebar.overview'), 
    icon: LayoutDashboard,
    description: t('results.sidebar.overviewDesc')
  },
  { 
    id: 'benefits', 
    label: t('results.sidebar.benefits'), 
    icon: DollarSign,
    description: t('results.sidebar.benefitsDesc')
  },
  { 
    id: 'careplan', 
    label: t('results.sidebar.careplan'), 
    icon: Heart,
    description: t('results.sidebar.careplanDesc')
  },
  { 
    id: 'actions', 
    label: t('results.sidebar.actions'), 
    icon: ClipboardList,
    description: t('results.sidebar.actionsDesc')
  },
  { 
    id: 'resources', 
    label: t('results.sidebar.resources'), 
    icon: Users,
    description: t('results.sidebar.resourcesDesc')
  },
];

export const ResultsSidebar = ({ activeTab, onTabChange, intakeData, onEditPlan }: ResultsSidebarProps) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [footerInset, setFooterInset] = useState<number>(16);
  const [isLockedCollapsed, setIsLockedCollapsed] = useState(false);
  const { toast } = useToast();

  const [sidebarTop, setSidebarTop] = useState(120);

  const calculateSidebarConstraints = useCallback(() => {
    const footer = document.querySelector('footer');
    const header = document.querySelector('header');
    const banner = document.querySelector('[data-global-banner]');
    const gapPx = 16;

    // Calculate the initial top offset once (header height + banner if visible)
    // The sidebar should stay fixed at this position, not move with scroll
    const headerHeight = header ? (header as HTMLElement).offsetHeight : 80;
    const bannerHeight = banner ? (banner as HTMLElement).offsetHeight : 0;
    const topPx = headerHeight + bannerHeight + gapPx;
    setSidebarTop(topPx);

    if (!footer) {
      setFooterInset(gapPx);
      setIsLockedCollapsed(false);
      return;
    }

    const footerRect = footer.getBoundingClientRect();

    // When footer enters viewport, push the fixed sidebar up by increasing bottom inset.
    const dynamicInset = footerRect.top < window.innerHeight
      ? Math.max(gapPx, window.innerHeight - footerRect.top + gapPx)
      : gapPx;

    setFooterInset(dynamicInset);

    const availableHeight = window.innerHeight - topPx - dynamicInset;
    const lockThreshold = 280;

    if (availableHeight < lockThreshold) {
      setIsLockedCollapsed(true);
      setIsCollapsed(true);
    } else {
      setIsLockedCollapsed(false);
    }
  }, []);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth < 1024) {
        setIsCollapsed(true);
      }
    };

    checkMobile();
    calculateSidebarConstraints();

    window.addEventListener('resize', checkMobile);
    window.addEventListener('scroll', calculateSidebarConstraints, { passive: true });
    window.addEventListener('resize', calculateSidebarConstraints);

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('scroll', calculateSidebarConstraints);
      window.removeEventListener('resize', calculateSidebarConstraints);
    };
  }, [calculateSidebarConstraints]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);
  };

  const handleDownloadPlan = () => {
    const stateCode = intakeData?.state || 'CA';
    const profile = (stateProfiles as Record<string, any>)[stateCode] || (stateProfiles as Record<string, any>)['CA'];
    const costs = (careCosts as Record<string, any>)[stateCode] || (careCosts as Record<string, any>)['CA'];

    const stateName = {
      'AL': 'Alabama', 'AK': 'Alaska', 'AZ': 'Arizona', 'AR': 'Arkansas', 'CA': 'California',
      'CO': 'Colorado', 'CT': 'Connecticut', 'DE': 'Delaware', 'FL': 'Florida', 'GA': 'Georgia',
      'HI': 'Hawaii', 'ID': 'Idaho', 'IL': 'Illinois', 'IN': 'Indiana', 'IA': 'Iowa',
      'KS': 'Kansas', 'KY': 'Kentucky', 'LA': 'Louisiana', 'ME': 'Maine', 'MD': 'Maryland',
      'MA': 'Massachusetts', 'MI': 'Michigan', 'MN': 'Minnesota', 'MS': 'Mississippi', 'MO': 'Missouri',
      'MT': 'Montana', 'NE': 'Nebraska', 'NV': 'Nevada', 'NH': 'New Hampshire', 'NJ': 'New Jersey',
      'NM': 'New Mexico', 'NY': 'New York', 'NC': 'North Carolina', 'ND': 'North Dakota', 'OH': 'Ohio',
      'OK': 'Oklahoma', 'OR': 'Oregon', 'PA': 'Pennsylvania', 'RI': 'Rhode Island', 'SC': 'South Carolina',
      'SD': 'South Dakota', 'TN': 'Tennessee', 'TX': 'Texas', 'UT': 'Utah', 'VT': 'Vermont',
      'VA': 'Virginia', 'WA': 'Washington', 'WV': 'West Virginia', 'WI': 'Wisconsin', 'WY': 'Wyoming'
    }[stateCode] || stateCode;

    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      toast({
        title: "Pop-up blocked",
        description: "Please allow pop-ups to download your plan.",
        variant: "destructive"
      });
      return;
    }

    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Your Medicaid Long-Term Care Plan</title>
  <style>
    * { box-sizing: border-box; }
    body { 
      font-family: Georgia, 'Times New Roman', serif; 
      line-height: 1.7; 
      margin: 0;
      padding: 40px 50px;
      color: #1a1a1a;
      font-size: 14px;
      max-width: 850px;
      margin: 0 auto;
    }
    .header { 
      text-align: center; 
      border-bottom: 3px solid #1e3a5f; 
      padding-bottom: 20px; 
      margin-bottom: 25px; 
    }
    .header h1 { 
      color: #1e3a5f; 
      margin: 0 0 8px 0;
      font-size: 26px;
      font-weight: bold;
    }
    .header p {
      color: #555;
      margin: 0;
      font-size: 13px;
    }
    .print-instruction {
      background: #e8f4fd;
      border: 1px solid #b3d9f2;
      padding: 12px 16px;
      border-radius: 6px;
      margin-bottom: 20px;
      font-size: 13px;
      color: #1e3a5f;
    }
    h2 { 
      color: #1e3a5f; 
      font-size: 18px;
      margin: 25px 0 12px 0;
      padding-bottom: 6px;
      border-bottom: 2px solid #e0e0e0;
    }
    h3 {
      color: #2c5282;
      font-size: 15px;
      margin: 18px 0 10px 0;
    }
    .summary-box {
      background: #f8fafc;
      border: 1px solid #d0d7de;
      border-radius: 8px;
      padding: 16px 20px;
      margin: 15px 0;
    }
    .summary-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px 30px;
    }
    .summary-item {
      display: flex;
      justify-content: space-between;
      padding: 4px 0;
    }
    .summary-label { color: #555; }
    .summary-value { font-weight: 600; color: #1a1a1a; }
    .highlight-box {
      background: #fffbeb;
      border: 2px solid #f59e0b;
      border-radius: 8px;
      padding: 16px 20px;
      margin: 15px 0;
    }
    .highlight-box h3 {
      color: #92400e;
      margin: 0 0 10px 0;
    }
    .action-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .action-list li {
      padding: 10px 0 10px 32px;
      position: relative;
      border-bottom: 1px solid #eee;
    }
    .action-list li:last-child { border-bottom: none; }
    .action-list li::before {
      content: counter(step);
      counter-increment: step;
      position: absolute;
      left: 0;
      top: 10px;
      width: 22px;
      height: 22px;
      background: #1e3a5f;
      color: white;
      border-radius: 50%;
      font-size: 12px;
      font-weight: bold;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .action-list { counter-reset: step; }
    .checklist {
      list-style: none;
      padding: 0;
      margin: 0;
      columns: 2;
      column-gap: 20px;
    }
    .checklist li {
      padding: 6px 0 6px 26px;
      position: relative;
      break-inside: avoid;
    }
    .checklist li::before {
      content: "☐";
      position: absolute;
      left: 0;
      font-size: 16px;
    }
    .resources-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }
    .resource-item {
      background: #f8fafc;
      padding: 12px;
      border-radius: 6px;
      border: 1px solid #e0e0e0;
    }
    .resource-item strong {
      display: block;
      color: #1e3a5f;
      margin-bottom: 4px;
    }
    .resource-item span {
      font-size: 12px;
      color: #555;
    }
    .disclaimer {
      background: #fef3c7;
      border: 1px solid #fcd34d;
      padding: 14px 18px;
      border-radius: 6px;
      margin-top: 25px;
      font-size: 12px;
      color: #78350f;
    }
    .footer {
      text-align: center;
      margin-top: 30px;
      padding-top: 15px;
      border-top: 1px solid #ddd;
      font-size: 11px;
      color: #888;
    }
    @media print {
      body { padding: 20px; font-size: 12px; }
      .print-instruction { display: none; }
      .summary-box, .highlight-box { break-inside: avoid; }
    }
  </style>
</head>
<body>
  <div class="print-instruction">
    <strong>📄 To save as PDF:</strong> Press Ctrl+P (Windows) or Cmd+P (Mac) and select "Save as PDF"
  </div>

  <div class="header">
    <h1>Your Medicaid Long-Term Care Plan</h1>
    <p>Prepared for ${intakeData?.relationship === 'self' ? 'You' : 'Your Loved One'} • ${stateName} • ${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
  </div>

  <h2>📋 Your Situation Summary</h2>
  <div class="summary-box">
    <div class="summary-grid">
      <div class="summary-item">
        <span class="summary-label">State:</span>
        <span class="summary-value">${stateName}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Marital Status:</span>
        <span class="summary-value">${intakeData?.marital_status === 'married' ? 'Married' : 'Single'}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Monthly Income:</span>
        <span class="summary-value">${formatCurrency(intakeData?.monthly_income || 0)}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Countable Assets:</span>
        <span class="summary-value">${formatCurrency(intakeData?.countable_assets || 0)}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Homeowner:</span>
        <span class="summary-value">${intakeData?.owns_home ? 'Yes' : 'No'}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Care Setting:</span>
        <span class="summary-value">${intakeData?.care_setting === 'nursing_home' ? 'Nursing Home' : intakeData?.care_setting === 'assisted_living' ? 'Assisted Living' : 'Home Care'}</span>
      </div>
    </div>
  </div>

  <h2>💰 ${stateName} Medicaid Limits</h2>
  <div class="summary-box">
    <div class="summary-grid">
      <div class="summary-item">
        <span class="summary-label">Income Limit:</span>
        <span class="summary-value">${formatCurrency(profile?.income_limit || 2901)}/month</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Asset Limit:</span>
        <span class="summary-value">${formatCurrency(profile?.asset_limit || 2000)}</span>
      </div>
      ${intakeData?.marital_status === 'married' ? `
      <div class="summary-item">
        <span class="summary-label">Spousal Asset Allowance:</span>
        <span class="summary-value">Up to ${formatCurrency(profile?.csra_max || 154140)}</span>
      </div>
      ` : ''}
      ${profile?.has_qit ? `
      <div class="summary-item">
        <span class="summary-label">Income Trust (QIT):</span>
        <span class="summary-value">Available in ${stateName}</span>
      </div>
      ` : ''}
    </div>
  </div>

  <h2>✅ Your Next Steps</h2>
  <div class="highlight-box">
    <h3>Take These Actions (In Order)</h3>
    <ol class="action-list">
      <li>
        <strong>Contact Your Local ADRC</strong><br>
        <span style="font-size: 13px; color: #555;">Aging & Disability Resource Center provides free help with applications. Find yours at eldercare.acl.gov or call 1-800-677-1116.</span>
      </li>
      <li>
        <strong>Call SHIP for Medicare Questions</strong><br>
        <span style="font-size: 13px; color: #555;">Free Medicare counseling. Call 1-800-MEDICARE and ask for your state's SHIP program.</span>
      </li>
      ${(intakeData?.countable_assets || 0) > (profile?.asset_limit || 2000) + 50000 || intakeData?.owns_home ? `
      <li>
        <strong>Consult an Elder Law Attorney</strong><br>
        <span style="font-size: 13px; color: #555;">Spending $2-10K on legal fees can protect $100K-$1M+ in assets. Find one at naela.org</span>
      </li>
      ` : ''}
      <li>
        <strong>Gather Required Documents</strong><br>
        <span style="font-size: 13px; color: #555;">Use the checklist below. Most applications require 3-5 years of financial records.</span>
      </li>
      <li>
        <strong>Submit Your Application</strong><br>
        <span style="font-size: 13px; color: #555;">Apply through your local Medicaid office or online at your state's benefits portal.</span>
      </li>
    </ol>
  </div>

  <h2>📁 Document Checklist</h2>
  <p style="font-size: 13px; color: #555; margin-bottom: 12px;">Gather these documents before applying:</p>
  <ul class="checklist">
    <li>Government-issued ID (driver's license, passport)</li>
    <li>Social Security card</li>
    <li>Birth certificate or proof of citizenship</li>
    <li>Medicare/Medicaid cards (if applicable)</li>
    <li>Last 3-5 years of bank statements</li>
    <li>Recent tax returns (2-3 years)</li>
    <li>Proof of income (Social Security, pension statements)</li>
    <li>Life insurance policies</li>
    <li>Investment and retirement account statements</li>
    ${intakeData?.owns_home ? '<li>Property deed and mortgage statements</li>' : ''}
    ${intakeData?.owns_home ? '<li>Property tax statements</li>' : ''}
    ${intakeData?.marital_status === 'married' ? '<li>Marriage certificate</li>' : ''}
    ${intakeData?.marital_status === 'married' ? "<li>Spouse's financial documents</li>" : ''}
    <li>Power of Attorney documents</li>
    <li>Healthcare proxy/advance directive</li>
    <li>Medical records documenting care needs</li>
  </ul>

  <h2>📞 Key Resources</h2>
  <div class="resources-grid">
    <div class="resource-item">
      <strong>Eldercare Locator</strong>
      <span>1-800-677-1116 • eldercare.acl.gov</span>
    </div>
    <div class="resource-item">
      <strong>Medicare Helpline</strong>
      <span>1-800-MEDICARE (1-800-633-4227)</span>
    </div>
    <div class="resource-item">
      <strong>Benefits Checkup</strong>
      <span>benefitscheckup.org</span>
    </div>
    <div class="resource-item">
      <strong>Find Elder Law Attorney</strong>
      <span>naela.org/find-lawyer</span>
    </div>
  </div>

  <h2>💵 Potential Savings</h2>
  <div class="summary-box">
    <p style="margin: 0 0 10px 0;">Average monthly care costs in ${stateName} without Medicaid:</p>
    <div class="summary-grid">
      <div class="summary-item">
        <span class="summary-label">Nursing Home:</span>
        <span class="summary-value">${formatCurrency(costs?.nursing_home_monthly || 9000)}/month</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Assisted Living:</span>
        <span class="summary-value">${formatCurrency(costs?.assisted_living_monthly || 5000)}/month</span>
      </div>
    </div>
    <p style="margin: 10px 0 0 0; font-size: 13px; color: #555;">
      <strong>Medicaid could save you ${formatCurrency((costs?.nursing_home_monthly || 9000) * 12)} or more per year</strong> in long-term care costs.
    </p>
  </div>

  <div class="disclaimer">
    <strong>⚠️ Important Disclaimer:</strong> This document is for educational purposes only and does not constitute legal or financial advice. Medicaid rules vary by state and change frequently. Always verify current requirements with your state Medicaid office or consult with a qualified elder law attorney before making decisions.
  </div>

  <div class="footer">
    Generated by LTSS Coach • ${new Date().toLocaleDateString()} • For personal use only
  </div>
</body>
</html>`;

    printWindow.document.write(htmlContent);
    printWindow.document.close();

    toast({
      title: "Plan ready",
      description: "Use Print (Ctrl/Cmd+P) to save as PDF"
    });
  };

  const handleAskQuestions = () => {
    onTabChange('resources');
    // Scroll to Q&A section after tab change
    setTimeout(() => {
      const qaSection = document.getElementById('qa-section');
      if (qaSection) {
        qaSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  return (
    <>
      {/* Desktop Sidebar (fixed between header + footer; never overlaps footer) */}
      <div className={cn("hidden lg:block shrink-0", isCollapsed || isLockedCollapsed ? "w-16" : "w-64")} />

      <aside
        className={cn(
          "hidden lg:block fixed z-30 transition-all duration-300",
          isCollapsed || isLockedCollapsed ? "w-16" : "w-64"
        )}
        style={{
          top: `${sidebarTop}px`,
          bottom: `${footerInset}px`,
          left: "max(1rem, calc(50% - 40rem + 1rem))",
        } as CSSProperties}
      >
        <div className="bg-card border rounded-xl shadow-soft overflow-hidden h-full flex flex-col">
          {/* Toggle Button */}
          <button
            onClick={() => !isLockedCollapsed && setIsCollapsed(!isCollapsed)}
            className={cn(
              "w-full p-2 flex items-center justify-end border-b",
              isLockedCollapsed ? "cursor-not-allowed opacity-50" : "hover:bg-muted/50"
            )}
            disabled={isLockedCollapsed}
            aria-label={isLockedCollapsed ? "Sidebar locked" : isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isCollapsed || isLockedCollapsed ? (
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            ) : (
              <ChevronLeft className="w-4 h-4 text-muted-foreground" />
            )}
          </button>

          {/* Navigation Items */}
          <ScrollArea type="always" className="flex-1">
            <nav className="p-2 space-y-1">
              {getTabs().map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all text-left",
                    activeTab === tab.id
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-muted/50 text-foreground"
                  )}
                >
                  <tab.icon
                    className={cn(
                      "w-5 h-5 flex-shrink-0",
                      activeTab === tab.id ? "text-primary-foreground" : "text-muted-foreground"
                    )}
                  />
                  {!(isCollapsed || isLockedCollapsed) && (
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm leading-tight">{tab.label}</p>
                      <p
                        className={cn(
                          "text-xs leading-tight mt-0.5",
                          activeTab === tab.id
                            ? "text-primary-foreground/80"
                            : "text-muted-foreground"
                        )}
                      >
                        {tab.description}
                      </p>
                    </div>
                  )}
                </button>
              ))}
            </nav>
          </ScrollArea>

          {/* Quick Actions when expanded */}
          {!(isCollapsed || isLockedCollapsed) && (
            <div className="p-3 border-t">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                {t("results.sidebar.quickActions")}
              </p>
              <div className="space-y-1">
                {onEditPlan && (
                  <button
                    onClick={onEditPlan}
                    className="w-full flex items-center gap-2 px-2 py-1.5 rounded text-xs hover:bg-muted/50 text-left"
                  >
                    <Pencil className="w-3.5 h-3.5 text-muted-foreground" />
                    <span>{t("editPlan.button")}</span>
                  </button>
                )}
                <button
                  onClick={handleDownloadPlan}
                  className="w-full flex items-center gap-2 px-2 py-1.5 rounded text-xs hover:bg-muted/50 text-left"
                >
                  <Download className="w-3.5 h-3.5 text-muted-foreground" />
                  <span>{t("results.sidebar.downloadPlan")}</span>
                </button>
                <button
                  onClick={handleAskQuestions}
                  className="w-full flex items-center gap-2 px-2 py-1.5 rounded text-xs hover:bg-muted/50 text-left"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-muted-foreground" />
                  <span>{t("results.sidebar.askQuestions")}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-t shadow-lg">
        <div className="flex justify-around py-2 px-1">
          {getTabs().map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-all min-w-0",
                activeTab === tab.id 
                  ? "text-primary" 
                  : "text-muted-foreground"
              )}
            >
              <tab.icon className="w-5 h-5" />
              <span className="text-[10px] font-medium truncate">{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </>
  );
};
