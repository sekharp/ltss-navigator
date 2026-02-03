import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { HeroButton, SecondaryButton } from "@/components/ui/button-variants";
import { Card } from "@/components/ui/card";
import { Heart, Shield, Users, FileText, Phone, Clock, AlertTriangle, CheckCircle, Star } from "lucide-react";
import { t } from "@/lib/i18n";

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="text-center mb-8 sm:mb-16">
        <div className="bg-card rounded-xl sm:rounded-2xl p-6 sm:p-12 mb-6 sm:mb-8 border-2 border-primary/20">
          <div className="max-w-4xl mx-auto">
            <h1 className="font-heading text-2xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-foreground leading-tight">
              <span className="text-primary">{t('home.hero.medicareWontCover')}</span> Aging & Disability Care.
              <span className="text-secondary block mt-2">{t('home.hero.medicaidCanHelp')}.</span>
            </h1>
            
            <p className="text-base sm:text-xl text-muted-foreground mb-4 sm:mb-6 leading-relaxed">
              {t('home.hero.elderCareCosts').split('. ')[0]}. <strong>{t('home.hero.elderCareCosts').split('. ')[1]}</strong>. {t('home.hero.elderCareCosts').split('. ')[2]}
            </p>

            <p className="text-base sm:text-xl text-muted-foreground mb-4 leading-relaxed">
              70% of people over 65 will need long-term care. Get a plan for Medicaid long-term care that can <strong>protect your money, save your home, and help you get quality care</strong>—based on your state's rules and your situation.
            </p>
            
            {/* Caregiver stat callout */}
            <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-4 mb-6 sm:mb-8">
              <p className="text-sm sm:text-base text-muted-foreground">
                <strong className="text-secondary">1 in 4 adults in the US is a caregiver.</strong> Most don't know they may qualify for Medicaid Long-Term Care now or in the future.{" "}
                <Link to="/state-of-caregiving" className="text-secondary hover:underline font-medium">
                  See the 2025 caregiving data →
                </Link>
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Link to="/start" className="w-full sm:w-auto">
                <HeroButton size="lg" className="w-full sm:w-auto">
                  {t('home.hero.mainCTA')}
                </HeroButton>
              </Link>
              
              <Link to="/savings-explained" className="w-full sm:w-auto">
                <SecondaryButton size="lg" className="w-full sm:w-auto">
                  {t('home.hero.secondaryCTA')}
                </SecondaryButton>
              </Link>
            </div>

            <p className="text-xs sm:text-sm text-muted-foreground mt-4">
              {t('home.hero.quickInfo')}
            </p>
          </div>
        </div>

        {/* Value Props */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-center">
          <div className="flex flex-col items-center p-4 sm:p-6 rounded-lg bg-card border">
            <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-secondary mb-2 sm:mb-3" />
            <h3 className="font-semibold mb-2 text-primary text-sm sm:text-base">{t('home.valueProps.protectHome')}</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {t('home.valueProps.protectHomeDesc')}
            </p>
          </div>
          
          <div className="flex flex-col items-center p-4 sm:p-6 rounded-lg bg-card border">
            <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-secondary mb-2 sm:mb-3" />
            <h3 className="font-semibold mb-2 text-primary text-sm sm:text-base">{t('home.valueProps.preventCare')}</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {t('home.valueProps.preventCareDesc')}
            </p>
          </div>
          
          <div className="flex flex-col items-center p-4 sm:p-6 rounded-lg bg-card border">
            <Users className="w-6 h-6 sm:w-8 sm:h-8 text-secondary mb-2 sm:mb-3" />
            <h3 className="font-semibold mb-2 text-primary text-sm sm:text-base">{t('home.valueProps.accessMedicaid')}</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {t('home.valueProps.accessMedicaidDesc')}
            </p>
          </div>
        </div>
      </section>

      {/* What is Long-Term Care */}
      <section className="mb-8 sm:mb-16">
        <Card className="p-4 sm:p-8 border-2 border-primary/20 bg-card">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-heading text-xl sm:text-3xl font-bold text-center mb-4 sm:mb-8">
              {t('home.whatIs.title')}
            </h2>
            
            <p className="text-sm sm:text-lg text-muted-foreground text-center mb-4 sm:mb-8">
              {t('home.whatIs.description')}
            </p>
            
            <div className="grid md:grid-cols-2 gap-4 sm:gap-8">
              <Card className="p-4 sm:p-6 bg-muted/30 border-muted">
                <h3 className="font-semibold text-base sm:text-lg mb-3 sm:mb-4 flex items-center gap-2">
                  <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-secondary" />
                  {t('home.whatIs.adl.title')}
                </h3>
                <p className="text-xs text-muted-foreground mb-3 italic">
                  Physical tasks that require hands-on assistance
                </p>
                <ul className="space-y-1.5 sm:space-y-2 text-sm text-muted-foreground">
                  <li>{t('home.whatIs.adlBathing')}</li>
                  <li>{t('home.whatIs.adlDressing')}</li>
                  <li>{t('home.whatIs.adlEating')}</li>
                  <li>{t('home.whatIs.adlToileting')}</li>
                  <li>{t('home.whatIs.adlTransferring')}</li>
                  <li>{t('home.whatIs.adlMedication')}</li>
                </ul>
              </Card>
              
              <Card className="p-4 sm:p-6 bg-muted/30 border-muted">
                <h3 className="font-semibold text-base sm:text-lg mb-3 sm:mb-4 flex items-center gap-2">
                  <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-secondary" />
                  {t('home.whatIs.cognitive.title')}
                </h3>
                <p className="text-xs text-muted-foreground mb-3 italic">
                  Supervision needs for safety and decision-making
                </p>
                <ul className="space-y-1.5 sm:space-y-2 text-sm text-muted-foreground">
                  <li>{t('home.whatIs.cogMemory')}</li>
                  <li>{t('home.whatIs.cogSafety')}</li>
                  <li>{t('home.whatIs.cogBehavioral')}</li>
                  <li>{t('home.whatIs.cogSpeech')}</li>
                  <li>{t('home.whatIs.cogImpulsivity')}</li>
                  <li>{t('home.whatIs.cogHallucinations')}</li>
                </ul>
              </Card>
            </div>
            
            {/* Link to Recognizing Caregiving page */}
            <div className="mt-6 sm:mt-8 text-center">
              <Link to="/recognizing-caregiving" className="inline-flex items-center gap-2 text-sm text-secondary hover:text-secondary/80 font-medium transition-colors">
                Already helping with everyday tasks like bills, medications, or appointments?
                <span className="underline">Learn about recognizing caregiving →</span>
              </Link>
            </div>
            <div className="mt-4 sm:mt-8 p-4 sm:p-6 bg-card rounded-lg border">
              <h3 className="font-semibold mb-3 sm:mb-4 text-center text-sm sm:text-base">{t('home.whatIs.conditionsTitle')}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
                <div>
                  <strong>{t('home.whatIs.condDementia')}</strong>
                  <ul className="mt-2 space-y-1 text-muted-foreground">
                    <li>{t('home.whatIs.condAlzheimers')}</li>
                    <li>{t('home.whatIs.condFTD')}</li>
                    <li>{t('home.whatIs.condVascular')}</li>
                    <li>{t('home.whatIs.condLewyBody')}</li>
                  </ul>
                </div>
                <div>
                  <strong>{t('home.whatIs.condMovement')}</strong>
                  <ul className="mt-2 space-y-1 text-muted-foreground">
                    <li>{t('home.whatIs.condParkinsons')}</li>
                    <li>{t('home.whatIs.condHuntingtons')}</li>
                    <li>{t('home.whatIs.condALS')}</li>
                    <li>{t('home.whatIs.condMSA')}</li>
                    <li>{t('home.whatIs.condStroke')}</li>
                  </ul>
                </div>
                <div>
                  <strong>{t('home.whatIs.condPhysical')}</strong>
                  <ul className="mt-2 space-y-1 text-muted-foreground">
                    <li>{t('home.whatIs.condArthritis')}</li>
                    <li>{t('home.whatIs.condHeart')}</li>
                    <li>{t('home.whatIs.condCOPD')}</li>
                    <li>{t('home.whatIs.condMobility')}</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="mt-4 sm:mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                <strong>{t('home.whatIs.statistic')}</strong>
              </p>
            </div>
          </div>
        </Card>
      </section>
      <section className="mb-8 sm:mb-16">
        <Card className="p-4 sm:p-8 bg-card border-2 border-primary/20">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-xl sm:text-2xl font-bold mb-4 sm:mb-6">
              {t('home.story.title')}
            </h2>
            
            <div className="text-left bg-card rounded-lg p-4 sm:p-6 mb-4 sm:mb-6 border">
              <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4">
                <strong>{t('home.story.challenge')}</strong>
              </p>
              
              {/* Visual Before vs After Comparison */}
              <div className="grid md:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                {/* Without Planning - Red themed */}
                <div className="relative bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/30 dark:to-orange-950/30 rounded-xl p-4 sm:p-5 border-2 border-red-200 dark:border-red-800">
                  <div className="absolute -top-3 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                    WITHOUT PLANNING
                  </div>
                  <div className="mt-3">
                    <div className="flex items-center gap-2 mb-3">
                      <AlertTriangle className="w-5 h-5 text-red-500" />
                      <h4 className="font-bold text-red-700 dark:text-red-400 text-sm sm:text-base">{t('home.story.withoutTitle')}</h4>
                    </div>
                    <ul className="text-xs sm:text-sm space-y-2">
                      <li className="flex items-start gap-2">
                        <span className="text-red-500 mt-0.5">✗</span>
                        <span>{t('home.story.withoutHomeCare')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-red-500 mt-0.5">✗</span>
                        <span>{t('home.story.withoutMemoryCare')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-red-500 mt-0.5">✗</span>
                        <span>{t('home.story.withoutLostWages')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-red-500 mt-0.5">✗</span>
                        <span>{t('home.story.withoutHomeRecovery')}</span>
                      </li>
                    </ul>
                    <div className="mt-4 pt-3 border-t border-red-200 dark:border-red-800">
                      <p className="text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">{t('home.story.withoutTotal')}</p>
                    </div>
                  </div>
                </div>
                
                {/* With Planning - Green themed */}
                <div className="relative bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 rounded-xl p-4 sm:p-5 border-2 border-green-200 dark:border-green-800">
                  <div className="absolute -top-3 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                    WITH MEDICAID PLANNING
                  </div>
                  <div className="mt-3">
                    <div className="flex items-center gap-2 mb-3">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <h4 className="font-bold text-green-700 dark:text-green-400 text-sm sm:text-base">{t('home.story.withTitle')}</h4>
                    </div>
                    <ul className="text-xs sm:text-sm space-y-2">
                      <li className="flex items-start gap-2">
                        <span className="text-green-500 mt-0.5">✓</span>
                        <span>{t('home.story.withMedicaid')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-500 mt-0.5">✓</span>
                        <span>{t('home.story.withFacility')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-500 mt-0.5">✓</span>
                        <span>{t('home.story.withHome')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-500 mt-0.5">✓</span>
                        <span>{t('home.story.withWages')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-500 mt-0.5">✓</span>
                        <span>{t('home.story.withQIT')}</span>
                      </li>
                    </ul>
                    <div className="mt-4 pt-3 border-t border-green-200 dark:border-green-800">
                      <p className="text-lg sm:text-xl font-bold text-green-600 dark:text-green-400">{t('home.story.withTotal')}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Savings highlight */}
              <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-4 text-center border border-primary/20">
                <p className="text-lg sm:text-xl font-bold text-primary">
                  {t('home.story.difference')}
                </p>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* Caregiver Testimonials */}
      <section className="mb-8 sm:mb-16">
        <h2 className="font-heading text-xl sm:text-3xl font-bold text-center mb-6 sm:mb-8">
          What Families Are Saying
        </h2>
        <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
          <Card className="p-5 sm:p-6 bg-card border shadow-soft">
            <div className="flex items-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground mb-4 italic">
              "I had no idea my mom could keep the house. This tool helped us understand our options before it was too late."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-primary font-bold">SJ</span>
              </div>
              <div>
                <p className="font-medium text-sm">Sarah J.</p>
                <p className="text-xs text-muted-foreground">Daughter & Caregiver, Florida</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-5 sm:p-6 bg-card border shadow-soft">
            <div className="flex items-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground mb-4 italic">
              "We were about to spend down everything. The referrals here connected us with a legal aid attorney who saved us $80,000."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-primary font-bold">MT</span>
              </div>
              <div>
                <p className="font-medium text-sm">Michael T.</p>
                <p className="text-xs text-muted-foreground">Son & Power of Attorney, Texas</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-5 sm:p-6 bg-card border shadow-soft">
            <div className="flex items-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground mb-4 italic">
              "Finally, something that explains Medicaid in plain English. I shared this with everyone in my support group."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-primary font-bold">RL</span>
              </div>
              <div>
                <p className="font-medium text-sm">Rita L.</p>
                <p className="text-xs text-muted-foreground">Spouse & Caregiver, New York</p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className="mb-8 sm:mb-16">
        <h2 className="font-heading text-xl sm:text-3xl font-bold text-center mb-6 sm:mb-12">
          {t('home.youllGet.title')}
        </h2>
        
        <div className="grid md:grid-cols-2 gap-4 sm:gap-8">
          <Card className="p-4 sm:p-8 shadow-soft">
            <div className="flex items-start gap-3 sm:gap-4">
              <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-secondary mt-0.5 sm:mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-base sm:text-lg mb-2 sm:mb-3">
                  {t('home.youllGet.personalized')}
                </h3>
                <p className="text-sm text-muted-foreground mb-3 sm:mb-4">
                  {t('home.youllGet.personalizedDesc')}
                </p>
                <ul className="text-xs sm:text-sm text-muted-foreground space-y-1.5 sm:space-y-2">
                  <li>{t('home.youllGet.personalizedItem1')}</li>
                  <li>{t('home.youllGet.personalizedItem2')}</li>
                  <li>{t('home.youllGet.personalizedItem3')}</li>
                </ul>
              </div>
            </div>
          </Card>

          <Card className="p-4 sm:p-8 shadow-soft">
            <div className="flex items-start gap-3 sm:gap-4">
              <Phone className="w-6 h-6 sm:w-8 sm:h-8 text-secondary mt-0.5 sm:mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-base sm:text-lg mb-2 sm:mb-3">
                  {t('home.youllGet.resources')}
                </h3>
                <p className="text-sm text-muted-foreground mb-3 sm:mb-4">
                  {t('home.youllGet.resourcesDesc')}
                </p>
                <ul className="text-xs sm:text-sm text-muted-foreground space-y-1.5 sm:space-y-2">
                  <li>{t('home.youllGet.resourcesItem1')}</li>
                  <li>{t('home.youllGet.resourcesItem2')}</li>
                  <li>{t('home.youllGet.resourcesItem3')}</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* How It Works */}
      <section className="mb-8 sm:mb-16">
        <h2 className="font-heading text-xl sm:text-3xl font-bold text-center mb-6 sm:mb-12">
          {t('home.howItWorks.title')}
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          <div className="flex flex-col items-center p-4 sm:p-6 rounded-lg bg-card border">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center mb-3 sm:mb-4 text-lg sm:text-xl font-bold">
              1
            </div>
            <h3 className="font-semibold text-base sm:text-lg mb-2 sm:mb-3 text-primary">{t('home.howItWorks.step1.title')}</h3>
            <p className="text-xs sm:text-sm text-muted-foreground text-center leading-relaxed">
              {t('home.howItWorks.step1.desc')}
            </p>
          </div>
          
          <div className="flex flex-col items-center p-4 sm:p-6 rounded-lg bg-card border">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center mb-3 sm:mb-4 text-lg sm:text-xl font-bold">
              2
            </div>
            <h3 className="font-semibold text-base sm:text-lg mb-2 sm:mb-3 text-primary">{t('home.howItWorks.step2.title')}</h3>
            <p className="text-xs sm:text-sm text-muted-foreground text-center leading-relaxed">
              {t('home.howItWorks.step2.desc')}
            </p>
          </div>
          
          <div className="flex flex-col items-center p-4 sm:p-6 rounded-lg bg-card border">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center mb-3 sm:mb-4 text-lg sm:text-xl font-bold">
              3
            </div>
            <h3 className="font-semibold text-base sm:text-lg mb-2 sm:mb-3 text-primary">{t('home.howItWorks.step3.title')}</h3>
            <p className="text-xs sm:text-sm text-muted-foreground text-center leading-relaxed">
              {t('home.howItWorks.step3.desc')}
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center">
        <Card className="p-6 sm:p-12 bg-card border-2 border-primary/20 shadow-medium">
          <Clock className="w-10 h-10 sm:w-12 sm:h-12 text-secondary mx-auto mb-4 sm:mb-6" />
          <h2 className="font-heading text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
            {t('home.cta.title')}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto">
            {t('home.cta.description')}
          </p>
          
          {/* Typical Family Saves Card */}
          <div className="text-center mb-6 sm:mb-8">
            <div className="bg-secondary/10 rounded-lg p-4 sm:p-6 inline-block border border-secondary/20">
              <p className="text-base sm:text-lg font-semibold">
                <span className="text-muted-foreground">{t('home.cta.typicalSaves')}</span>
                <span className="text-secondary block text-2xl sm:text-3xl font-bold">{t('home.ctaBottom.savingsAmount')}</span>
                <span className="text-xs sm:text-sm text-muted-foreground">{t('home.ctaBottom.savingsNote')}</span>
              </p>
            </div>
          </div>
          
          <Link to="/start" className="inline-block w-full sm:w-auto">
            <HeroButton size="lg" className="w-full sm:w-auto">
              {t('home.hero.mainCTA')}
            </HeroButton>
          </Link>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mt-4">
            <Link to="/navigator-resources" className="w-full sm:w-auto">
              <SecondaryButton size="lg" className="gap-2 sm:gap-3 w-full sm:w-auto">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                {t('home.ctaBottom.findNavigators')}
              </SecondaryButton>
            </Link>
            <Link to="/benefits-ecosystem" className="w-full sm:w-auto">
              <SecondaryButton size="lg" className="gap-2 sm:gap-3 w-full sm:w-auto">
                <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
                {t('home.ctaBottom.ecosystem')}
              </SecondaryButton>
            </Link>
          </div>
          
          <p className="text-xs sm:text-sm text-muted-foreground mt-4">
            {t('home.cta.timeEstimate')}
          </p>
        </Card>
      </section>
    </Layout>
  );
};

export default Index;
