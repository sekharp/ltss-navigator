import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { HeroButton } from "@/components/ui/button-variants";
import {
  Briefcase,
  HandHeart,
  Heart,
  ArrowRight,
  Clock,
  TrendingUp,
  AlertCircle,
  ShowerHead,
  Shirt,
  UtensilsCrossed,
  PersonStanding,
  Brain,
  Eye,
  HelpCircle,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { t } from "@/lib/i18n";

const RecognizingCaregiving = () => {
  return (
    <Layout showBackButton backTo="/">
      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <section className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-200 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <HandHeart className="w-4 h-4" />
            For Family Caregivers
          </div>
          <h1 className="font-heading text-2xl sm:text-4xl font-bold mb-4 text-foreground">
            Caregiving Comes in Stages
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            If you're helping a loved one with everyday tasks, you're already a caregiver—even if it doesn't feel like it yet. Here's how to understand where you are and what might come next.
          </p>
        </section>

        {/* Visual Progression Diagram */}
        <Card className="p-6 sm:p-8 mb-8 bg-gradient-to-r from-amber-50 via-orange-50 to-primary/5 dark:from-amber-950/20 dark:via-orange-950/20 dark:to-primary/10 border-2 border-muted">
          <h2 className="font-heading font-semibold text-lg mb-6 text-center">
            How Care Needs Often Grow
          </h2>
          
          <div className="grid sm:grid-cols-3 gap-4">
            {/* Stage 1: IADLs */}
            <div className="relative">
              <div className="bg-amber-100 dark:bg-amber-900/40 rounded-xl p-4 h-full border-2 border-amber-300 dark:border-amber-700">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center text-sm font-bold">1</div>
                  <span className="font-semibold text-amber-800 dark:text-amber-200 text-sm">Early Stage</span>
                </div>
                <h3 className="font-heading font-bold text-amber-900 dark:text-amber-100 mb-1">IADLs</h3>
                <p className="text-xs text-amber-700 dark:text-amber-300">Managing daily life</p>
              </div>
              <div className="hidden sm:block absolute top-1/2 -right-2 transform -translate-y-1/2 text-amber-400">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>

            {/* Stage 2: Supervision */}
            <div className="relative">
              <div className="bg-orange-100 dark:bg-orange-900/40 rounded-xl p-4 h-full border-2 border-orange-300 dark:border-orange-700">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded-full bg-orange-500 text-white flex items-center justify-center text-sm font-bold">2</div>
                  <span className="font-semibold text-orange-800 dark:text-orange-200 text-sm">Middle Stage</span>
                </div>
                <h3 className="font-heading font-bold text-orange-900 dark:text-orange-100 mb-1">Supervision</h3>
                <p className="text-xs text-orange-700 dark:text-orange-300">Safety & cognitive support</p>
              </div>
              <div className="hidden sm:block absolute top-1/2 -right-2 transform -translate-y-1/2 text-orange-400">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>

            {/* Stage 3: ADLs */}
            <div className="relative">
              <div className="bg-primary/10 dark:bg-primary/20 rounded-xl p-4 h-full border-2 border-primary/40">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">3</div>
                  <span className="font-semibold text-primary text-sm">Later Stage</span>
                </div>
                <h3 className="font-heading font-bold text-primary mb-1">ADLs</h3>
                <p className="text-xs text-primary/80">Hands-on personal care</p>
              </div>
            </div>
          </div>
          
          <p className="text-center text-sm text-muted-foreground mt-4">
            Many caregiving journeys follow this path—but not all. Some people need ADL or supervision help right away.
          </p>
        </Card>

        {/* Section 1: IADLs - Early Stage */}
        <Card className="p-6 sm:p-8 mb-6 bg-amber-50/50 dark:bg-amber-950/10 border border-amber-200/50 dark:border-amber-800/30">
          <div className="flex items-start gap-3 mb-4">
            <div className="p-2 bg-amber-100 dark:bg-amber-900/50 rounded-lg">
              <Briefcase className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium bg-amber-200 dark:bg-amber-800 text-amber-800 dark:text-amber-200 px-2 py-0.5 rounded">Early Stage</span>
              </div>
              <h2 className="font-heading font-semibold text-lg text-amber-900 dark:text-amber-100 mt-1">
                Instrumental Activities of Daily Living (IADLs)
              </h2>
            </div>
          </div>
          
          <p className="text-muted-foreground mb-4 leading-relaxed">
            These are the "invisible" tasks that keep life running—often the first things a caregiver starts helping with:
          </p>
          
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-0.5">•</span>
                Managing money and paying bills
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-0.5">•</span>
                Handling medications and refills
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-0.5">•</span>
                Grocery shopping and cooking
              </li>
            </ul>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-0.5">•</span>
                Driving to appointments
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-0.5">•</span>
                Coordinating medical care
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-0.5">•</span>
                Housekeeping and laundry
              </li>
            </ul>
          </div>
          
          {/* Important note about IADLs */}
          <div className="bg-white/80 dark:bg-background/60 rounded-lg p-4 border border-amber-200 dark:border-amber-800">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-amber-900 dark:text-amber-100 mb-1">
                  Good to know
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong>IADLs alone usually don't qualify for Medicaid long-term care.</strong> But they're often an early sign of growing needs—and recognizing them now helps you plan ahead.
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Section 2: Medicaid LTSS Triggers - Main Focus */}
        <Card className="p-6 sm:p-8 mb-6 bg-gradient-to-br from-primary/5 to-secondary/5 dark:from-primary/10 dark:to-secondary/10 border-2 border-primary/30">
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="w-6 h-6 text-primary" />
            <h2 className="font-heading font-bold text-xl text-foreground">
              What Qualifies for Medicaid Long-Term Care?
            </h2>
          </div>
          
          <p className="text-muted-foreground mb-6 leading-relaxed">
            To receive Medicaid long-term care services (also called LTSS), a person typically needs to meet <strong>one of these two criteria</strong>—beyond just financial eligibility:
          </p>

          {/* ADL Section */}
          <div className="bg-card rounded-xl p-5 mb-4 border-2 border-primary/20 shadow-sm">
            <div className="flex items-start gap-3 mb-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                <HandHeart className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-lg text-primary">
                  Path A: Help with Activities of Daily Living (ADLs)
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Hands-on help with basic personal care tasks
                </p>
              </div>
            </div>
            
            {/* What is an ADL box */}
            <div className="bg-muted/30 rounded-lg p-3 mb-4 border">
              <div className="flex items-center gap-2 mb-2">
                <HelpCircle className="w-4 h-4 text-muted-foreground" />
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">What is an ADL?</span>
              </div>
              <p className="text-sm text-muted-foreground">
                ADLs are basic self-care tasks most healthy adults do without help. When someone needs hands-on assistance with these, it signals a higher level of care need.
              </p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="flex items-center gap-2 bg-primary/5 rounded-lg p-3">
                <ShowerHead className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-sm font-medium">Bathing</span>
              </div>
              <div className="flex items-center gap-2 bg-primary/5 rounded-lg p-3">
                <Shirt className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-sm font-medium">Dressing</span>
              </div>
              <div className="flex items-center gap-2 bg-primary/5 rounded-lg p-3">
                <PersonStanding className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-sm font-medium">Toileting</span>
              </div>
              <div className="flex items-center gap-2 bg-primary/5 rounded-lg p-3">
                <UtensilsCrossed className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-sm font-medium">Eating</span>
              </div>
              <div className="flex items-center gap-2 bg-primary/5 rounded-lg p-3">
                <ArrowRight className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-sm font-medium">Transferring</span>
              </div>
              <div className="flex items-center gap-2 bg-primary/5 rounded-lg p-3">
                <PersonStanding className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-sm font-medium">Walking</span>
              </div>
            </div>
            
            <p className="text-sm text-muted-foreground mt-4">
              Most states require needing help with <strong>2 or more ADLs</strong> to qualify, though this varies.
            </p>
          </div>

          {/* Supervision Section */}
          <div className="bg-card rounded-xl p-5 border-2 border-orange-300 dark:border-orange-700 shadow-sm">
            <div className="flex items-start gap-3 mb-4">
              <div className="p-2 bg-orange-100 dark:bg-orange-900/50 rounded-lg">
                <Brain className="w-5 h-5 text-orange-600 dark:text-orange-400" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-lg text-orange-700 dark:text-orange-300">
                  Path B: Supervision for Cognitive Impairment
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Needing someone present for safety due to memory, judgment, or behavioral issues
                </p>
              </div>
            </div>
            
            {/* Validation callout */}
            <div className="bg-orange-50 dark:bg-orange-950/30 rounded-lg p-3 mb-4 border border-orange-200 dark:border-orange-800">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-orange-600 dark:text-orange-400 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-orange-800 dark:text-orange-200 font-medium">
                  This is a valid Medicaid eligibility path in most states—even if the person can physically do ADLs on their own.
                </p>
              </div>
            </div>
            
            <p className="text-sm text-muted-foreground mb-3">
              Common situations that qualify:
            </p>
            
            <div className="grid sm:grid-cols-2 gap-2">
              <div className="flex items-start gap-2 text-sm">
                <Eye className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">Wandering or getting lost</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <Eye className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">Leaving the stove on, fire risk</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <Eye className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">Forgetting to take medications</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <Eye className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">Poor judgment or impulsive behavior</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <Eye className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">Needing cueing or reminders</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <Eye className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">Unsafe if left alone</span>
              </div>
            </div>
            
            <p className="text-sm text-muted-foreground mt-4">
              This path is especially relevant for people with <strong>dementia, Alzheimer's, traumatic brain injury, or developmental disabilities</strong>.
            </p>
          </div>
        </Card>

        {/* CTA Box */}
        <Card className="p-5 mb-8 bg-secondary/10 border-2 border-secondary/30">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex-1 text-center sm:text-left">
              <h3 className="font-heading font-semibold text-lg mb-1">
                Curious if your loved one qualifies?
              </h3>
              <p className="text-sm text-muted-foreground">
                Answer a few questions and get a personalized plan with next steps.
              </p>
            </div>
            <Link to="/start">
              <HeroButton className="gap-2 whitespace-nowrap">
                Get Your Plan
                <ArrowRight className="w-4 h-4" />
              </HeroButton>
            </Link>
          </div>
        </Card>

        {/* What You Can Do Now */}
        <Card className="p-6 sm:p-8 mb-8 bg-muted/30 border">
          <h2 className="font-heading font-semibold text-lg mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-secondary" />
            What You Can Do Today
          </h2>
          
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-secondary/20 text-secondary flex items-center justify-center text-sm font-medium flex-shrink-0">1</span>
              <div>
                <strong className="text-foreground">Plan ahead.</strong>
                <span className="text-muted-foreground ml-1">Even if you don't need Medicaid now, learning the rules can help you protect assets later.</span>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-secondary/20 text-secondary flex items-center justify-center text-sm font-medium flex-shrink-0">2</span>
              <div>
                <strong className="text-foreground">Watch for changes.</strong>
                <span className="text-muted-foreground ml-1">Notice when IADL tasks become harder or when safety becomes a concern.</span>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-secondary/20 text-secondary flex items-center justify-center text-sm font-medium flex-shrink-0">3</span>
              <div>
                <strong className="text-foreground">Document care needs.</strong>
                <span className="text-muted-foreground ml-1">Keep notes on what help is needed and when. This helps with applications later.</span>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-secondary/20 text-secondary flex items-center justify-center text-sm font-medium flex-shrink-0">4</span>
              <div>
                <strong className="text-foreground">Take care of yourself.</strong>
                <span className="text-muted-foreground ml-1">Caregiver burnout is real. Your health matters too.</span>
              </div>
            </li>
          </ul>
        </Card>

        {/* Final CTA */}
        <div className="text-center">
          <p className="text-muted-foreground mb-4">
            Ready to see what Medicaid planning could look like for your situation?
          </p>
          <Link to="/start">
            <HeroButton size="lg" className="gap-2">
              Get Your Personalized Plan
              <ArrowRight className="w-4 h-4" />
            </HeroButton>
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default RecognizingCaregiving;
