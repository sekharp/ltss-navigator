import { useState, useEffect } from "react";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Phone, 
  ExternalLink, 
  Copy, 
  Users, 
  Building2, 
  Shield, 
  Heart,
  Scale,
  MapPin,
  DollarSign,
  Calendar,
  Stethoscope,
  Home,
  FileCheck,
  Star,
  TrendingUp,
  User,
  CheckCircle2
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { t } from "@/lib/i18n";

// Analytics tracking
const trackEvent = (event: string, data?: any) => {
  try {
    const existingData = JSON.parse(localStorage.getItem('analytics') || '[]');
    existingData.push({
      event,
      timestamp: new Date().toISOString(),
      data: data || {}
    });
    localStorage.setItem('analytics', JSON.stringify(existingData));
  } catch (error) {
    console.error('Error tracking event:', error);
  }
};

const getBenefitsPrograms = () => [
  {
    id: "ssdi-ssi",
    title: t('benefits.ssdi.title'),
    icon: DollarSign,
    category: t('benefits.ssdi.category'),
    description: t('benefits.ssdi.desc'),
    keyPoints: [
      t('benefits.ssdi.point1'),
      t('benefits.ssdi.point2'),
      t('benefits.ssdi.point3'),
      t('benefits.ssdi.point4'),
      t('benefits.ssdi.point5')
    ],
    ltssConnection: t('benefits.ssdi.connection'),
    navigators: [
      { name: t('benefits.ssdi.nav1'), phone: "(800) 772-1213", website: "https://www.ssa.gov" },
      { name: t('benefits.ssdi.nav2'), phone: "(202) 408-9514", website: "https://www.ndrn.org" }
    ],
    callScript: t('benefits.ssdi.script')
  },
  {
    id: "medicare",
    title: t('benefits.medicare.title'),
    icon: Stethoscope,
    category: t('benefits.medicare.category'),
    description: t('benefits.medicare.desc'),
    keyPoints: [
      t('benefits.medicare.point1'),
      t('benefits.medicare.point2'),
      t('benefits.medicare.point3'),
      t('benefits.medicare.point4'),
      t('benefits.medicare.point5')
    ],
    ltssConnection: t('benefits.medicare.connection'),
    navigators: [
      { name: t('benefits.medicare.nav1'), phone: "Call your state SHIP", website: "https://www.shiphelp.org" },
      { name: t('benefits.medicare.nav2'), phone: "(800) 633-4227", website: "https://www.medicare.gov" }
    ],
    callScript: t('benefits.medicare.script')
  },
  {
    id: "medicaid-standard", 
    title: t('benefits.medicaidStd.title'),
    icon: Shield,
    category: t('benefits.medicaidStd.category'),
    description: t('benefits.medicaidStd.desc'),
    keyPoints: [
      t('benefits.medicaidStd.point1'),
      t('benefits.medicaidStd.point2'),
      t('benefits.medicaidStd.point3'),
      t('benefits.medicaidStd.point4'),
      t('benefits.medicaidStd.point5')
    ],
    ltssConnection: t('benefits.medicaidStd.connection'),
    navigators: [
      { name: t('benefits.medicaidStd.nav1'), phone: "Call your state", website: "https://www.medicaid.gov/state-overviews/" },
      { name: t('benefits.medicaidStd.nav2'), phone: "(800) 318-2596", website: "https://www.healthcare.gov" }
    ],
    callScript: t('benefits.medicaidStd.script')
  },
  {
    id: "medicaid-ltss",
    title: t('benefits.medicaidLTSS.title'),
    icon: Home,
    category: t('benefits.medicaidLTSS.category'),
    description: t('benefits.medicaidLTSS.desc'),
    keyPoints: [
      t('benefits.medicaidLTSS.point1'),
      t('benefits.medicaidLTSS.point2'),
      t('benefits.medicaidLTSS.point3'),
      t('benefits.medicaidLTSS.point4'),
      t('benefits.medicaidLTSS.point5'),
      t('benefits.medicaidLTSS.point6')
    ],
    ltssConnection: t('benefits.medicaidLTSS.connection'),
    navigators: [
      { name: t('benefits.medicaidLTSS.nav1'), phone: "Call your local ADRC", website: "https://acl.gov/programs/aging-and-disability-topic-areas/aging-and-disability-resource-centers" },
      { name: t('benefits.medicaidLTSS.nav2'), phone: "Call your local AAA", website: "https://www.usaging.org" }
    ],
    callScript: t('benefits.medicaidLTSS.script')
  },
  {
    id: "social-security-retirement",
    title: t('benefits.ssRetirement.title'),
    icon: Calendar,
    category: t('benefits.ssRetirement.category'), 
    description: t('benefits.ssRetirement.desc'),
    keyPoints: [
      t('benefits.ssRetirement.point1'),
      t('benefits.ssRetirement.point2'),
      t('benefits.ssRetirement.point3'),
      t('benefits.ssRetirement.point4'),
      t('benefits.ssRetirement.point5')
    ],
    ltssConnection: t('benefits.ssRetirement.connection'),
    navigators: [
      { name: t('benefits.ssRetirement.nav1'), phone: "(800) 772-1213", website: "https://www.ssa.gov" },
      { name: t('benefits.ssRetirement.nav2'), phone: "(888) 227-7669", website: "https://www.aarp.org/money/taxes/aarp_taxaide/" }
    ],
    callScript: t('benefits.ssRetirement.script')
  },
  {
    id: "va-benefits",
    title: t('benefits.va.title'),
    icon: Star,
    category: t('benefits.va.category'),
    description: t('benefits.va.desc'),
    keyPoints: [
      t('benefits.va.point1'),
      t('benefits.va.point2'),
      t('benefits.va.point3'),
      t('benefits.va.point4'),
      t('benefits.va.point5')
    ],
    ltssConnection: t('benefits.va.connection'),
    navigators: [
      { name: t('benefits.va.nav1'), phone: "(800) 827-1000", website: "https://www.va.gov/resources/" },
      { name: t('benefits.va.nav2'), phone: "(877) 426-2838", website: "https://www.dav.org" },
      { name: t('benefits.va.nav3'), phone: "(317) 630-1200", website: "https://www.legion.org" },
      { name: t('benefits.va.nav4'), phone: "(816) 756-3390", website: "https://www.vfw.org" }
    ],
    callScript: t('benefits.va.script')
  },
  {
    id: "other-programs",
    title: t('benefits.other.title'),
    icon: FileCheck,
    category: t('benefits.other.category'),
    description: t('benefits.other.desc'),
    keyPoints: [
      t('benefits.other.point1'),
      t('benefits.other.point2'),
      t('benefits.other.point3'),
      t('benefits.other.point4'),
      t('benefits.other.point5')
    ],
    ltssConnection: t('benefits.other.connection'),
    navigators: [
      { name: t('benefits.other.nav1'), phone: "No phone", website: "https://www.benefits.gov" },
      { name: t('benefits.other.nav2'), phone: "211", website: "https://www.211.org" },
      { name: t('benefits.other.nav3'), phone: "Varies by state", website: "Contact your state human services office" }
    ],
    callScript: t('benefits.other.script')
  }
];

const ecosystemStats = [
  { label: "Annual Medicaid Long-Term Care Spending", value: "~$250B", description: "Community + facility care" },
  { label: "Annual Medicare Long-Term Care Spending", value: "~$50B", description: "Short-term rehab & home health" },
  { label: "SSDI Recipients", value: "9M", description: "Disabled workers receiving benefits" },
  { label: "SSI Recipients", value: "7.5M", description: "Low-income disabled individuals" },
  { label: "Medicare Enrollees", value: "65M", description: "Covered lives (not just 65+)" },
  { label: "VA Healthcare Enrollees", value: "9M", description: "Veterans receiving VA healthcare" },
  { label: "Dual Eligible Beneficiaries", value: "12M", description: "Have both Medicare & Medicaid" }
];

const trustedNavigators = [
  {
    name: "Area Agencies on Aging (AAAs)",
    count: "622 nationwide",
    description: "Local aging services and LTSS navigation",
    phone: "Find your local AAA",
    website: "https://www.usaging.org"
  },
  {
    name: "Aging & Disability Resource Centers (ADRCs)", 
    count: "56 statewide + many local",
    description: "Single point of entry for LTSS",
    phone: "Find your local ADRC",
    website: "https://acl.gov/programs/aging-and-disability-topic-areas/aging-and-disability-resource-centers"
  },
  {
    name: "State Health Insurance Assistance Programs (SHIP)",
    count: "54 programs, 1,300+ local offices",
    description: "Medicare counseling and dual eligible support",
    phone: "Find your state SHIP",
    website: "https://www.shiphelp.org"
  },
  {
    name: "Veterans Service Organizations (VSOs)",
    count: "National and local chapters",
    description: "Free VA claims assistance",
    phone: "Contact DAV, American Legion, VFW",
    website: "https://www.va.gov/vso/"
  },
  {
    name: "Legal Aid & Protection & Advocacy",
    count: "Offices in every state",
    description: "Benefits appeals and rights protection",
    phone: "Find your local office",
    website: "https://www.lsc.gov/find-legal-aid"
  }
];

export default function BenefitsEcosystem() {
  const { toast } = useToast();
  const [openAccordions, setOpenAccordions] = useState<string[]>([]);
  const benefitsPrograms = getBenefitsPrograms();

  useEffect(() => {
    trackEvent('benefits_ecosystem_opened');
  }, []);

  const copyCallScript = (script: string) => {
    navigator.clipboard.writeText(script);
    toast({
      title: t('benefits.copyScript'),
      description: t('benefits.scriptCopied'),
    });
  };

  const handleAccordionChange = (value: string) => {
    if (openAccordions.includes(value)) {
      setOpenAccordions(openAccordions.filter(item => item !== value));
    } else {
      setOpenAccordions([...openAccordions, value]);
      trackEvent('benefits_program_opened', { program: value });
    }
  };

  const handleNavigatorClick = (navigatorName: string, contactType: string) => {
    trackEvent('benefits_navigator_clicked', { navigator: navigatorName, contactType });
  };

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-heading font-bold text-foreground">
            {t('benefits.title')}
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {t('benefits.subtitle')}
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Benefits Programs */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="w-6 h-6 text-primary" />
                  {t('benefits.keyPrograms')}
                </CardTitle>
                <CardDescription>
                  {t('benefits.keyProgramsDesc')}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="multiple" value={openAccordions} className="space-y-2">
                  {benefitsPrograms.map((program) => (
                    <AccordionItem key={program.id} value={program.id} className="border rounded-lg px-4">
                      <AccordionTrigger 
                        className="hover:no-underline"
                        onClick={() => handleAccordionChange(program.id)}
                      >
                        <div className="flex items-center gap-3 text-left w-full">
                          <program.icon className="w-5 h-5 text-primary flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <div className="font-medium">{program.title}</div>
                            <div className="text-sm text-muted-foreground">{program.description}</div>
                          </div>
                          <Badge variant="secondary" className="ml-auto flex-shrink-0 bg-secondary text-secondary-foreground">
                            {program.category}
                          </Badge>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-4">
                        <div className="space-y-4 pt-2">
                          {/* Key Points */}
                          <div>
                            <h4 className="font-medium mb-2">{t('benefits.keyPoints')}</h4>
                            <ul className="space-y-1">
                              {program.keyPoints.map((point, index) => (
                                <li key={index} className="flex items-start gap-2 text-sm">
                                  <CheckCircle2 className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* LTSS Connection */}
                          <div className="bg-primary-soft/50 p-4 rounded-lg">
                            <h4 className="font-medium mb-2 flex items-center gap-2">
                              <Heart className="w-4 h-4 text-primary" />
                              {t('benefits.ltssConnection')}
                            </h4>
                            <p className="text-sm text-muted-foreground">{program.ltssConnection}</p>
                          </div>

                          {/* Navigators */}
                          <div>
                            <h4 className="font-medium mb-3">{t('benefits.whoCanHelp')}</h4>
                            <div className="grid gap-3">
                              {program.navigators.map((navigator, index) => (
                                <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                                  <div>
                                    <div className="font-medium text-sm">{navigator.name}</div>
                                    {navigator.phone !== "Call your state" && navigator.phone !== "Call your local AAA" && navigator.phone !== "Call your local ADRC" && navigator.phone !== "Find your local AAA" && navigator.phone !== "Find your local ADRC" && navigator.phone !== "Find your state SHIP" && navigator.phone !== "Contact DAV, American Legion, VFW" && navigator.phone !== "Find your local office" && navigator.phone !== "Varies by state" && navigator.phone !== "No phone" && navigator.phone !== "211" && (
                                      <div className="text-xs text-muted-foreground">{navigator.phone}</div>
                                    )}
                                  </div>
                                  <div className="flex gap-2">
                                    {navigator.phone !== "No phone" && navigator.phone !== "Find your local AAA" && navigator.phone !== "Find your local ADRC" && navigator.phone !== "Find your state SHIP" && navigator.phone !== "Contact DAV, American Legion, VFW" && navigator.phone !== "Find your local office" && navigator.phone !== "Varies by state" && (
                                      <Button
                                        variant="outline"
                                        size="sm"
                                        className="gap-1"
                                        onClick={() => {
                                          handleNavigatorClick(navigator.name, 'phone');
                                          if (navigator.phone !== "Call your state" && navigator.phone !== "Call your local AAA" && navigator.phone !== "Call your local ADRC") {
                                            window.location.href = `tel:${navigator.phone}`;
                                          }
                                        }}
                                      >
                                        <Phone className="w-3 h-3" />
                                        {navigator.phone === "Call your state" || navigator.phone === "Call your local AAA" || navigator.phone === "Call your local ADRC" ? "Call" : ""}
                                      </Button>
                                    )}
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      className="gap-1"
                                      onClick={() => {
                                        handleNavigatorClick(navigator.name, 'website');
                                        window.open(navigator.website, '_blank');
                                      }}
                                    >
                                      <ExternalLink className="w-3 h-3" />
                                      Website
                                    </Button>
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      className="gap-1"
                                      onClick={() => copyCallScript(program.callScript)}
                                    >
                                      <Copy className="w-3 h-3" />
                                      Script
                                    </Button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>

            {/* Trusted Navigators Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-6 h-6 text-primary" />
                  Trusted Navigator Organizations
                </CardTitle>
                <CardDescription>
                  These organizations help navigate multiple benefit programs
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {trustedNavigators.map((navigator, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-medium">{navigator.name}</h4>
                        <p className="text-sm text-muted-foreground mb-1">{navigator.description}</p>
                        <div className="text-xs text-muted-foreground">{navigator.count}</div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-1"
                          onClick={() => {
                            handleNavigatorClick(navigator.name, 'website');
                            window.open(navigator.website, '_blank');
                          }}
                        >
                          <ExternalLink className="w-3 h-3" />
                          Find Local
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Stats Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  By the Numbers
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {ecosystemStats.map((stat, index) => (
                  <div key={index} className="text-center p-3 bg-muted/30 rounded-lg">
                    <div className="text-2xl font-bold text-primary">{stat.value}</div>
                    <div className="text-sm font-medium">{stat.label}</div>
                    <div className="text-xs text-muted-foreground">{stat.description}</div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}