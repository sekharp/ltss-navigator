import { useState, useEffect } from "react";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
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
  CheckCircle,
  PhoneCall,
  Clock
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import stateNavigatorData from "@/data/state_navigator_resources.json";
import { t } from "@/lib/i18n";

const navigatorTypes = [
  {
    title: "Area Agencies on Aging (AAAs)",
    description: "622 AAAs nationwide, part of the Older Americans Act network",
    icon: Heart,
    scope: "Local aging services, information & referral, LTSS planning",
    website: "https://www.usaging.org",
    contactInfo: "Find your local AAA through the USAging directory"
  },
  {
    title: "Aging & Disability Resource Centers (ADRCs)",
    description: "Often co-located with AAAs; provide Medicaid LTSS entry points",
    icon: Building2,
    scope: "Single point of entry for LTSS, Medicaid pre-screening",
    website: "https://www.acl.gov/programs/aging-and-disability-topic-areas/aging-and-disability-resource-centers",
    contactInfo: "56 statewide programs + many local offices"
  },
  {
    title: "State Health Insurance Assistance Programs (SHIP)",
    description: "Unbiased Medicare counseling; often handle Medicaid crossover questions",
    icon: Shield,
    scope: "Medicare guidance, dual-eligible support, appeals assistance",
    website: "https://www.shiphelp.org",
    contactInfo: "54 state programs + 1,300 local offices"
  },
  {
    title: "Protection & Advocacy / Legal Aid",
    description: "Elder law, disability rights, income maintenance advocacy",
    icon: Scale,
    scope: "Legal assistance, benefits appeals, rights protection",
    website: "https://www.ndrn.org",
    contactInfo: "Protection & Advocacy offices in every state + territory"
  },
  {
    title: "National Academy of Elder Law Attorneys (NAELA)",
    description: "Directory for private elder law professionals",
    icon: Users,
    scope: "Private legal counsel, estate planning, Medicaid planning",
    website: "https://www.naela.org",
    contactInfo: "Attorney directory search by location and specialty"
  }
];

const callScripts = {
  aaa: "Hi, I'm calling about long-term care planning for [myself/my family member]. Can you help me understand what Medicaid LTSS options might be available in our area and what the application process looks like?",
  adrc: "Hello, I'd like to speak with someone about Medicaid long-term services and supports. I understand you provide entry points for LTSS - can you help me understand eligibility and next steps?",
  ship: "Hi, I have questions about Medicare and Medicaid coordination for long-term care. Can you help me understand how these programs work together and what my options might be?",
  legal: "Hello, I'm looking for assistance with Medicaid planning for long-term care. Can you help me understand the eligibility requirements and application process?",
  medicaid: "Hi, I'm calling to learn about Medicaid long-term care services in [state]. Can you provide information about eligibility requirements and how to apply?"
};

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

export default function NavigatorResources() {
  const [selectedState, setSelectedState] = useState<string>("");
  const { toast } = useToast();

  useEffect(() => {
    trackEvent('navigator_tab_opened');
  }, []);

  const copyCallScript = (type: keyof typeof callScripts) => {
    navigator.clipboard.writeText(callScripts[type]);
    toast({
      title: "Call script copied",
      description: "The call script has been copied to your clipboard.",
    });
  };

  const handleStateChange = (state: string) => {
    setSelectedState(state);
    trackEvent('state_navigator_selected', { state });
  };

  const handleCallClick = (type: string, organization: string, state?: string) => {
    trackEvent('navigator_call_clicked', { type, organization, state });
  };

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-heading font-bold text-foreground">
            {t('navigators.title')}
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {t('navigators.subtitle')}
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground bg-muted/30 px-4 py-2 rounded-lg inline-flex">
            <CheckCircle className="w-4 h-4 text-success" />
            {t('navigators.disclaimer')}
          </div>
        </div>

        {/* Infrastructure Stats */}
        <Card className="border-primary/20 bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              Navigator Network Infrastructure
            </CardTitle>
            <CardDescription>
              Every state has a web of navigators; families just don't know how to connect.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">622</div>
                <div className="text-sm text-muted-foreground">AAAs Nationwide</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">56+</div>
                <div className="text-sm text-muted-foreground">ADRC Programs</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">1,300+</div>
                <div className="text-sm text-muted-foreground">SHIP Offices</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">200+</div>
                <div className="text-sm text-muted-foreground">2-1-1 Call Centers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">53</div>
                <div className="text-sm text-muted-foreground">Ombudsman Programs</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">30+</div>
                <div className="text-sm text-muted-foreground">Disease Helplines</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* National Networks */}
        <div className="space-y-6">
          <h2 className="text-2xl font-heading font-semibold text-foreground">
            National Networks
          </h2>
          <div className="grid gap-6">
            {navigatorTypes.map((navigator, index) => (
              <Card key={index} className="hover:shadow-medium transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <navigator.icon className="w-6 h-6 text-primary" />
                    {navigator.title}
                  </CardTitle>
                  <CardDescription>{navigator.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Badge variant="secondary" className="text-xs">
                      {navigator.scope}
                    </Badge>
                    <p className="text-sm text-muted-foreground">
                      {navigator.contactInfo}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2"
                      onClick={() => window.open(navigator.website, '_blank')}
                    >
                      <ExternalLink className="w-4 h-4" />
                      Visit Website
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2"
                      onClick={() => {
                        const scriptType = navigator.title.toLowerCase().includes('aaa') ? 'aaa' :
                                          navigator.title.toLowerCase().includes('adrc') ? 'adrc' :
                                          navigator.title.toLowerCase().includes('ship') ? 'ship' :
                                          'legal';
                        copyCallScript(scriptType as keyof typeof callScripts);
                      }}
                    >
                      <Copy className="w-4 h-4" />
                      Copy Call Script
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Separator />

        {/* State-Specific Resources */}
        <div className="space-y-6">
          <h2 className="text-2xl font-heading font-semibold text-foreground">
            State Medicaid Offices
          </h2>
          <div className="space-y-4">
            <Select value={selectedState} onValueChange={handleStateChange}>
              <SelectTrigger className="w-full max-w-md">
                <SelectValue placeholder="Select your state" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border max-h-60 overflow-y-auto z-50">
                {Object.entries(stateNavigatorData).map(([code, state]: [string, any]) => (
                  <SelectItem key={code} value={code}>
                    {state.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {selectedState && stateNavigatorData[selectedState as keyof typeof stateNavigatorData] && (
              <div className="space-y-6">
                {/* Medicaid Office */}
                <Card className="border-secondary/20 bg-secondary-soft/30">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <Building2 className="w-6 h-6 text-secondary" />
                      {(stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).name} Medicaid Office
                    </CardTitle>
                    <CardDescription>
                      {(stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).medicaid.agency}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      {(stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).medicaid.hours && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          {(stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).medicaid.hours}
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button
                        variant="outline"
                        className="gap-2 justify-start"
                        onClick={() => {
                          const phone = (stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).medicaid.phone;
                          handleCallClick('medicaid', 'State Medicaid Office', selectedState);
                          window.location.href = `tel:${phone}`;
                        }}
                      >
                        <Phone className="w-4 h-4" />
                        {(stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).medicaid.phone}
                      </Button>
                      {(stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).medicaid.ltssPhone && 
                        (stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).medicaid.ltssPhone !== (stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).medicaid.phone && (
                        <Button
                          variant="outline"
                          className="gap-2 justify-start"
                          onClick={() => {
                            const phone = (stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).medicaid.ltssPhone;
                            handleCallClick('medicaid_ltss', 'LTSS Division', selectedState);
                            window.location.href = `tel:${phone}`;
                          }}
                        >
                          <Phone className="w-4 h-4" />
                          LTSS: {(stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).medicaid.ltssPhone}
                        </Button>
                      )}
                      <Button
                        variant="outline"
                        className="gap-2 justify-start"
                        onClick={() => {
                          const website = (stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).medicaid.website;
                          window.open(website, '_blank');
                        }}
                      >
                        <ExternalLink className="w-4 h-4" />
                        Visit Website
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2"
                        onClick={() => copyCallScript('medicaid')}
                      >
                        <Copy className="w-4 h-4" />
                        Copy Call Script
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* AAA Contacts */}
                {(stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).aaa && 
                  (stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).aaa.length > 0 && (
                  <Card className="border-primary/20 bg-primary-soft/30">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3">
                        <Heart className="w-6 h-6 text-primary" />
                        Area Agencies on Aging
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {(stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).aaa.map((aaa: any, index: number) => (
                        <div key={index} className="border rounded-lg p-4 bg-card/50">
                          <div className="space-y-2">
                            <div className="flex items-start justify-between">
                              <div>
                                <h4 className="font-medium text-foreground">{aaa.name}</h4>
                                <p className="text-sm text-muted-foreground">{aaa.coverage}</p>
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                className="gap-2"
                                onClick={() => {
                                  handleCallClick('aaa', aaa.name, selectedState);
                                  window.location.href = `tel:${aaa.phone}`;
                                }}
                              >
                                <Phone className="w-4 h-4" />
                                {aaa.phone}
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                className="gap-2"
                                onClick={() => window.open(aaa.website, '_blank')}
                              >
                                <ExternalLink className="w-4 h-4" />
                                Website
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                className="gap-2"
                                onClick={() => copyCallScript('aaa')}
                              >
                                <Copy className="w-4 h-4" />
                                Call Script
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                )}

                {/* ADRC Contacts */}
                {(stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).adrc && 
                  (stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).adrc.length > 0 && (
                  <Card className="border-accent/20 bg-accent-soft/30">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3">
                        <Building2 className="w-6 h-6 text-accent" />
                        Aging & Disability Resource Centers
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {(stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).adrc.map((adrc: any, index: number) => (
                        <div key={index} className="border rounded-lg p-4 bg-card/50">
                          <div className="space-y-2">
                            <div className="flex items-start justify-between">
                              <div>
                                <h4 className="font-medium text-foreground">{adrc.name}</h4>
                                <p className="text-sm text-muted-foreground">{adrc.coverage}</p>
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                className="gap-2"
                                onClick={() => {
                                  handleCallClick('adrc', adrc.name, selectedState);
                                  window.location.href = `tel:${adrc.phone}`;
                                }}
                              >
                                <Phone className="w-4 h-4" />
                                {adrc.phone}
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                className="gap-2"
                                onClick={() => window.open(adrc.website, '_blank')}
                              >
                                <ExternalLink className="w-4 h-4" />
                                Website
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                className="gap-2"
                                onClick={() => copyCallScript('adrc')}
                              >
                                <Copy className="w-4 h-4" />
                                Call Script
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                )}

                {/* SHIP Contact */}
                {(stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).ship && (
                  <Card className="border-secondary/20 bg-secondary-soft/30">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3">
                        <Shield className="w-6 h-6 text-secondary" />
                        State Health Insurance Assistance Program (SHIP)
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="border rounded-lg p-4 bg-card/50">
                        <div className="space-y-2">
                          <h4 className="font-medium text-foreground">{(stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).ship.name}</h4>
                          <div className="flex flex-wrap gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              className="gap-2"
                              onClick={() => {
                                handleCallClick('ship', (stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).ship.name, selectedState);
                                window.location.href = `tel:${(stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).ship.phone}`;
                              }}
                            >
                              <Phone className="w-4 h-4" />
                              {(stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).ship.phone}
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="gap-2"
                              onClick={() => window.open((stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).ship.website, '_blank')}
                            >
                              <ExternalLink className="w-4 h-4" />
                              Website
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="gap-2"
                              onClick={() => copyCallScript('ship')}
                            >
                              <Copy className="w-4 h-4" />
                              Call Script
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Legal Resources */}
                {(stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).legal && (
                  <Card className="border-primary/20 bg-primary-soft/30">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3">
                        <Scale className="w-6 h-6 text-primary" />
                        Legal Resources
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Legal Aid */}
                      {(stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).legal.legalAid && (
                        <div className="border rounded-lg p-4 bg-card/50">
                          <div className="space-y-2">
                            <h4 className="font-medium text-foreground">{(stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).legal.legalAid.name}</h4>
                            <p className="text-sm text-muted-foreground">Free legal assistance for eligible individuals</p>
                            <div className="flex flex-wrap gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                className="gap-2"
                                onClick={() => {
                                  handleCallClick('legal_aid', (stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).legal.legalAid.name, selectedState);
                                  window.location.href = `tel:${(stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).legal.legalAid.phone}`;
                                }}
                              >
                                <Phone className="w-4 h-4" />
                                {(stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).legal.legalAid.phone}
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                className="gap-2"
                                onClick={() => window.open((stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).legal.legalAid.website, '_blank')}
                              >
                                <ExternalLink className="w-4 h-4" />
                                Website
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                className="gap-2"
                                onClick={() => copyCallScript('legal')}
                              >
                                <Copy className="w-4 h-4" />
                                Call Script
                              </Button>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* NAELA */}
                      <div className="border rounded-lg p-4 bg-card/50">
                        <div className="space-y-2">
                          <h4 className="font-medium text-foreground">National Academy of Elder Law Attorneys (NAELA)</h4>
                          <p className="text-sm text-muted-foreground">Private elder law attorney directory</p>
                          <div className="flex flex-wrap gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              className="gap-2"
                              onClick={() => window.open((stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).legal.naela, '_blank')}
                            >
                              <ExternalLink className="w-4 h-4" />
                              Find Attorney
                            </Button>
                          </div>
                        </div>
                      </div>

                      {/* State Bar */}
                      {(stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).legal.stateBar && (
                        <div className="border rounded-lg p-4 bg-card/50">
                          <div className="space-y-2">
                            <h4 className="font-medium text-foreground">{(stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).legal.stateBar.name}</h4>
                            <p className="text-sm text-muted-foreground">State bar lawyer referral service</p>
                            <div className="flex flex-wrap gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                className="gap-2"
                                onClick={() => window.open((stateNavigatorData[selectedState as keyof typeof stateNavigatorData] as any).legal.stateBar.website, '_blank')}
                              >
                                <ExternalLink className="w-4 h-4" />
                                Lawyer Referral
                              </Button>
                            </div>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}

                {/* Fallback Message */}
                <Card className="border-muted bg-muted/20">
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground">
                      <strong>Can't find the right contact?</strong> Try calling the national hotlines: 
                      <br />• Eldercare Locator: <a href="tel:1-800-677-1116" className="text-primary hover:underline">(800) 677-1116</a>
                      <br />• or visit your state's official website for additional local resources.
                    </p>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>

        {/* Care Plan Navigators */}
        <div className="space-y-6">
          <h2 className="text-2xl font-heading font-semibold text-foreground">
            Care Plan Navigators
          </h2>
          <Card className="border-accent/20 bg-accent-soft/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <PhoneCall className="w-6 h-6 text-accent" />
                Managed Care Plan Coordinators
              </CardTitle>
              <CardDescription>
                In many states, Medicaid LTSS is delivered through managed care plans or waiver programs
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="font-medium text-foreground">Managed Care States</h4>
                  <p className="text-sm text-muted-foreground">
                    If enrolled in a Medicaid managed care plan, call the "member services" number on your card. 
                    Ask to speak with a care coordinator about long-term services and supports.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium text-foreground">Fee-for-Service States</h4>
                  <p className="text-sm text-muted-foreground">
                    Contact your state Medicaid office directly for LTSS information and waiver program details. 
                    Some states have dedicated care coordination hotlines.
                  </p>
                </div>
              </div>
              <div className="bg-muted/50 p-4 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <strong>Note:</strong> State variations exist. Some states use fully managed care, others are fee-for-service, 
                  and many use hybrid models. The navigator networks above can help you understand your state's specific structure.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}