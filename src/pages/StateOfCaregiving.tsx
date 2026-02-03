import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Users, Heart, DollarSign, Brain, Clock, AlertTriangle, 
  TrendingUp, Home, Briefcase, HeartPulse, ArrowRight,
  BarChart3, Percent, UserCheck
} from "lucide-react";

const StateOfCaregiving = () => {
  return (
    <Layout showBackButton backTo="/">
      <div className="max-w-5xl mx-auto space-y-8 sm:space-y-12">
        
        {/* Hero Section */}
        <section className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
            <BarChart3 className="w-4 h-4" />
            2025 Research Report
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
            The State of Caregiving in the US
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            63 million Americans are family caregivers—that's <strong>1 in 4 adults</strong>. 
            Most do it without pay, training, or support. Here's what the data shows.
          </p>
        </section>

        {/* Dramatic Increase Banner */}
        <Card className="bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 border-primary/20 p-6 sm:p-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-primary" />
              </div>
              <div>
                <p className="text-3xl sm:text-4xl font-bold text-primary">+20 Million</p>
                <p className="text-muted-foreground">More caregivers since 2015</p>
              </div>
            </div>
            <div className="text-center md:text-right">
              <p className="text-5xl sm:text-6xl font-bold text-secondary">45%</p>
              <p className="text-muted-foreground">Increase in 10 years</p>
            </div>
          </div>
        </Card>

        {/* Key National Stats Grid */}
        <section>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8">
            Who Are America's Family Caregivers?
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard 
              icon={<Users className="w-6 h-6" />}
              value="63M"
              label="Family caregivers"
              sublabel="1 in 4 adults"
              color="primary"
            />
            <StatCard 
              icon={<UserCheck className="w-6 h-6" />}
              value="61%"
              label="Are women"
              sublabel="39% are men"
              color="secondary"
            />
            <StatCard 
              icon={<Clock className="w-6 h-6" />}
              value="51"
              label="Average age"
              sublabel="47% under 50"
              color="primary"
            />
            <StatCard 
              icon={<Heart className="w-6 h-6" />}
              value="29%"
              label="Sandwich generation"
              sublabel="Caring for kids + adults"
              color="secondary"
            />
          </div>
        </section>

        {/* What Caregivers Do */}
        <section>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8">
            What Caregivers Are Doing
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6 border-2 border-primary/20">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <HeartPulse className="w-5 h-5 text-primary" />
                Medical & Nursing Tasks
              </h3>
              <p className="text-4xl font-bold text-primary mb-2">8 in 10</p>
              <p className="text-muted-foreground mb-4">
                Caregivers help with medical or nursing tasks—like managing medications, 
                wound care, injections, or monitoring vital signs.
              </p>
              <div className="bg-muted/50 rounded-lg p-4">
                <p className="text-sm">
                  <strong>Yet only 22%</strong> received any training for these tasks.
                </p>
              </div>
            </Card>
            
            <Card className="p-6 border-2 border-secondary/20">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-secondary" />
                Time & Intensity
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="text-4xl font-bold text-secondary">27 hrs</p>
                  <p className="text-muted-foreground">Average hours per week</p>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-muted/50 rounded-lg p-3">
                    <p className="font-bold text-lg">24%</p>
                    <p className="text-muted-foreground">40+ hours/week</p>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-3">
                    <p className="font-bold text-lg">30%</p>
                    <p className="text-muted-foreground">5+ years caregiving</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Dementia & Cognitive Care */}
        <Card className="p-6 sm:p-8 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950/30 dark:to-blue-950/30 border-purple-200 dark:border-purple-800">
          <div className="flex flex-col md:flex-row items-start gap-6">
            <div className="w-16 h-16 rounded-full bg-purple-100 dark:bg-purple-900/50 flex items-center justify-center flex-shrink-0">
              <Brain className="w-8 h-8 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold mb-3 text-purple-900 dark:text-purple-100">
                Dementia & Cognitive Impairment Care
              </h3>
              <p className="text-lg mb-4 text-purple-800 dark:text-purple-200">
                <strong>27% of all caregivers</strong> are caring for someone with dementia, 
                Alzheimer's, or another cognitive impairment.
              </p>
              <p className="text-sm text-purple-700 dark:text-purple-300">
                These caregivers face unique challenges: supervision for safety, managing behavioral changes, 
                and coordinating with multiple healthcare providers. This is a valid Medicaid LTSS eligibility 
                pathway in most states—even if physical help isn't needed.
              </p>
            </div>
          </div>
        </Card>

        {/* Financial & Work Impact */}
        <section>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8">
            The Financial & Work Toll
          </h2>
          <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
            <Card className="p-6 text-center border-2 border-red-200 dark:border-red-800 bg-red-50/50 dark:bg-red-950/20">
              <DollarSign className="w-10 h-10 text-red-500 mx-auto mb-3" />
              <p className="text-3xl sm:text-4xl font-bold text-red-600 dark:text-red-400">47%</p>
              <p className="text-muted-foreground mt-2">
                Report at least one negative financial impact
              </p>
            </Card>
            
            <Card className="p-6 text-center border-2 border-orange-200 dark:border-orange-800 bg-orange-50/50 dark:bg-orange-950/20">
              <Home className="w-10 h-10 text-orange-500 mx-auto mb-3" />
              <p className="text-3xl sm:text-4xl font-bold text-orange-600 dark:text-orange-400">1 in 5</p>
              <p className="text-muted-foreground mt-2">
                Can't afford basic needs like food and housing
              </p>
            </Card>
            
            <Card className="p-6 text-center border-2 border-amber-200 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/20">
              <Briefcase className="w-10 h-10 text-amber-500 mx-auto mb-3" />
              <p className="text-3xl sm:text-4xl font-bold text-amber-600 dark:text-amber-400">7 in 10</p>
              <p className="text-muted-foreground mt-2">
                Working-age caregivers also hold a job
              </p>
            </Card>
          </div>
          
          <Card className="mt-6 p-6 bg-muted/30">
            <h4 className="font-semibold mb-4">Common Financial Hardships:</h4>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 text-sm">
              {[
                "Stopped saving for retirement",
                "Used up personal savings",
                "Left bills unpaid or paid late",
                "Took on more debt",
                "Borrowed from family/friends",
                "Had to work more hours"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </Card>
        </section>

        {/* Emotional & Health Toll */}
        <section>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8">
            The Emotional & Health Toll
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6 border-l-4 border-l-red-500">
              <div className="flex items-start gap-4">
                <AlertTriangle className="w-8 h-8 text-red-500 flex-shrink-0" />
                <div>
                  <p className="text-2xl font-bold text-red-600 dark:text-red-400 mb-2">40%</p>
                  <p className="font-medium mb-2">Report high emotional stress</p>
                  <p className="text-sm text-muted-foreground">
                    Caregiving can lead to burnout, anxiety, and depression—especially when 
                    support systems are lacking.
                  </p>
                </div>
              </div>
            </Card>
            
            <Card className="p-6 border-l-4 border-l-orange-500">
              <div className="flex items-start gap-4">
                <HeartPulse className="w-8 h-8 text-orange-500 flex-shrink-0" />
                <div>
                  <p className="text-2xl font-bold text-orange-600 dark:text-orange-400 mb-2">23%</p>
                  <p className="font-medium mb-2">Find it difficult to care for their own health</p>
                  <p className="text-sm text-muted-foreground">
                    Caregivers often skip their own doctor appointments, skip meals, 
                    or don't get enough sleep.
                  </p>
                </div>
              </div>
            </Card>
          </div>
          
          <Card className="mt-6 p-6 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 border-green-200 dark:border-green-800">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/50 flex items-center justify-center">
                <Heart className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-green-700 dark:text-green-300">51%</p>
                <p className="text-green-800 dark:text-green-200">
                  Still find a sense of purpose in their caregiving role
                </p>
              </div>
            </div>
          </Card>
        </section>

        {/* Equity Lens */}
        <section>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8">
            Caregiving Isn't Evenly Distributed
          </h2>
          <Card className="p-6 sm:p-8">
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-4">By Race & Ethnicity</h4>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary mt-1.5" />
                    <span>
                      <strong>African American/Black and Hispanic/Latino caregivers</strong> more 
                      often live with care recipients and provide higher-intensity care
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary mt-1.5" />
                    <span>
                      <strong>AANHPI caregivers</strong> most likely to care for multiple recipients (31%)
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary mt-1.5" />
                    <span>
                      Cultural expectations often mean less outside help is sought
                    </span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">By Income & Access</h4>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 rounded-full bg-secondary mt-1.5" />
                    <span>
                      <strong>Lower-income caregivers</strong> (under $50k) more often live with 
                      care recipients—providing more hours with less help
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 rounded-full bg-secondary mt-1.5" />
                    <span>
                      <strong>20% of caregivers live in rural areas</strong> with limited access 
                      to services and respite care
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 rounded-full bg-secondary mt-1.5" />
                    <span>
                      <strong>LGBTQ+ caregivers</strong> less often have help of any kind
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </Card>
        </section>

        {/* The Gap */}
        <Card className="p-6 sm:p-8 bg-gradient-to-br from-primary/5 to-secondary/5 border-2 border-primary/20">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-center mb-6">
            The Support Gap
          </h2>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-4xl sm:text-5xl font-bold text-primary">89%</p>
              <p className="text-muted-foreground mt-2">
                Received <strong>no formal training</strong> for ADL/IADL tasks
              </p>
            </div>
            <div>
              <p className="text-4xl sm:text-5xl font-bold text-secondary">39%</p>
              <p className="text-muted-foreground mt-2">
                Say respite care would be helpful—but <strong>only 13% use it</strong>
              </p>
            </div>
            <div>
              <p className="text-4xl sm:text-5xl font-bold text-primary">82%</p>
              <p className="text-muted-foreground mt-2">
                Are <strong>unpaid</strong> for the critical care they provide
              </p>
            </div>
          </div>
        </Card>

        {/* CTA Section */}
        <Card className="p-6 sm:p-10 text-center bg-gradient-to-r from-primary to-secondary text-primary-foreground">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-4">
            You're Not Alone—And Help May Be Available
          </h2>
          <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto">
            Medicaid Long-Term Care benefits can pay for home care, respite, and even compensate 
            family caregivers in some states. Find out what you might qualify for.
          </p>
          <Link to="/start">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              Get Your Personalized Plan
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </Card>

        {/* Source */}
        <div className="text-center text-sm text-muted-foreground space-y-2">
          <p>
            <strong>Source:</strong> Caregiving in the US 2025, National Alliance for Caregiving and AARP
          </p>
          <p>
            Based on a nationally representative survey of 6,858 family caregivers, August–October 2024.
          </p>
        </div>
      </div>
    </Layout>
  );
};

interface StatCardProps {
  icon: React.ReactNode;
  value: string;
  label: string;
  sublabel: string;
  color: "primary" | "secondary";
}

const StatCard = ({ icon, value, label, sublabel, color }: StatCardProps) => (
  <Card className={`p-4 sm:p-6 text-center border-2 ${color === "primary" ? "border-primary/20" : "border-secondary/20"}`}>
    <div className={`w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center ${
      color === "primary" ? "bg-primary/10 text-primary" : "bg-secondary/10 text-secondary"
    }`}>
      {icon}
    </div>
    <p className={`text-2xl sm:text-3xl font-bold ${color === "primary" ? "text-primary" : "text-secondary"}`}>
      {value}
    </p>
    <p className="font-medium text-sm mt-1">{label}</p>
    <p className="text-xs text-muted-foreground">{sublabel}</p>
  </Card>
);

export default StateOfCaregiving;
