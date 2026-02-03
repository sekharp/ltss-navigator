import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { HeroButton } from "@/components/ui/button-variants";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  DollarSign, 
  Home, 
  Heart, 
  TrendingUp, 
  Shield, 
  Users, 
  Calculator,
  ArrowRight,
  CheckCircle,
  AlertTriangle
} from "lucide-react";
import { t } from "@/lib/i18n";

const SavingsExplained = () => {
  return (
    <Layout showBackButton={true}>
      <div className="space-y-12">
        {/* Hero Section */}
        <section className="text-center space-y-6">
          <div className="space-y-4">
            <h1 className="text-4xl font-heading font-bold text-foreground">
              {t('savings.hero.title')}
              <span className="text-primary"> {t('savings.hero.amount')}</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              {t('savings.hero.subtitle')}
            </p>
          </div>
        </section>

        {/* The Cost Crisis */}
        <section className="space-y-8">
          <Card className="border-destructive/20 bg-red-50 dark:bg-red-950/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-destructive">
                <AlertTriangle className="w-6 h-6" />
                {t('savings.crisis.title')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-destructive">$75,000</div>
                  <div className="text-sm font-medium">{t('savings.crisis.homeCare')}</div>
                  <div className="text-xs text-muted-foreground">{t('savings.crisis.homeCareNote')}</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-destructive">$108,000</div>
                  <div className="text-sm font-medium">{t('savings.crisis.nursingHome')}</div>
                  <div className="text-xs text-muted-foreground">{t('savings.crisis.nursingNote')}</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-destructive">$600B</div>
                  <div className="text-sm font-medium">{t('savings.crisis.unpaidCare')}</div>
                  <div className="text-xs text-muted-foreground">{t('savings.crisis.unpaidNote')}</div>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-900 p-4 rounded-lg border">
                <p className="text-sm text-muted-foreground text-center">
                  {t('savings.crisis.reality')}
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Case Study: The Johnson Family */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-heading font-bold mb-4">{t('savings.case.title')}</h2>
            <p className="text-muted-foreground">{t('savings.case.subtitle')}</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Without Planning */}
            <Card className="border-destructive/20">
              <CardHeader>
                <CardTitle className="text-destructive flex items-center gap-2">
                  <Calculator className="w-5 h-5" />
                  {t('savings.without.title')}
                </CardTitle>
                <CardDescription>{t('savings.without.subtitle')}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-red-50 dark:bg-red-950/20 rounded">
                    <span className="text-sm">{t('savings.without.assisted')}</span>
                    <span className="font-bold text-destructive">$162,000</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-red-50 dark:bg-red-950/20 rounded">
                    <span className="text-sm">{t('savings.without.homeCare')}</span>
                    <span className="font-bold text-destructive">$150,000</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-red-50 dark:bg-red-950/20 rounded">
                    <span className="text-sm">{t('savings.without.wages')}</span>
                    <span className="font-bold text-destructive">$85,000</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-red-50 dark:bg-red-950/20 rounded">
                    <span className="text-sm">{t('savings.without.home')}</span>
                    <span className="font-bold text-destructive">$240,000</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between items-center p-3 bg-destructive text-destructive-foreground rounded font-bold">
                    <span>{t('savings.without.total')}</span>
                    <span>$637,000</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* With Planning */}
            <Card className="border-success/20 bg-green-50 dark:bg-green-950/20">
              <CardHeader>
                <CardTitle className="text-success flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  {t('savings.with.title')}
                </CardTitle>
                <CardDescription>{t('savings.with.subtitle')}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-green-100 dark:bg-green-950/40 rounded">
                    <span className="text-sm">{t('savings.with.dadCare')}</span>
                    <span className="font-bold text-success">$0</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-green-100 dark:bg-green-950/40 rounded">
                    <span className="text-sm">{t('savings.with.momCare')}</span>
                    <span className="font-bold text-success">$0</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-green-100 dark:bg-green-950/40 rounded">
                    <span className="text-sm">{t('savings.with.working')}</span>
                    <span className="font-bold text-success">+$85,000</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-green-100 dark:bg-green-950/40 rounded">
                    <span className="text-sm">{t('savings.with.homeProtected')}</span>
                    <span className="font-bold text-success">+$240,000</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-green-100 dark:bg-green-950/40 rounded">
                    <span className="text-sm">{t('savings.with.attorney')}</span>
                    <span className="font-bold text-muted-foreground">-$8,000</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between items-center p-3 bg-success text-success-foreground rounded font-bold">
                    <span>{t('savings.with.totalSavings')}</span>
                    <span>$629,000</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-primary/20 bg-primary-soft/30 text-center p-6">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary">{t('savings.protected.amount')}</div>
              <div className="text-lg font-medium">{t('savings.protected.title')}</div>
              <div className="text-sm text-muted-foreground">
                {t('savings.protected.note')}
              </div>
            </div>
          </Card>
        </section>

        {/* Key Protection Strategies */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-heading font-bold mb-4">{t('savings.strategies.title')}</h2>
            <p className="text-muted-foreground">{t('savings.strategies.subtitle')}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center p-6">
              <Home className="w-8 h-8 text-primary mx-auto mb-4" />
              <h3 className="font-semibold mb-2">{t('savings.strategy.home')}</h3>
              <p className="text-sm text-muted-foreground">
                {t('savings.strategy.homeDesc')}
              </p>
              <Badge variant="secondary" className="mt-2">{t('savings.strategy.homeAmount')}</Badge>
            </Card>

            <Card className="text-center p-6">
              <Heart className="w-8 h-8 text-primary mx-auto mb-4" />
              <h3 className="font-semibold mb-2">{t('savings.strategy.prevent')}</h3>
              <p className="text-sm text-muted-foreground">
                {t('savings.strategy.preventDesc')}
              </p>
              <Badge variant="secondary" className="mt-2">{t('savings.strategy.preventAmount')}</Badge>
            </Card>

            <Card className="text-center p-6">
              <Users className="w-8 h-8 text-primary mx-auto mb-4" />
              <h3 className="font-semibold mb-2">{t('savings.strategy.spousal')}</h3>
              <p className="text-sm text-muted-foreground">
                {t('savings.strategy.spousalDesc')}
              </p>
              <Badge variant="secondary" className="mt-2">{t('savings.strategy.spousalAmount')}</Badge>
            </Card>

            <Card className="text-center p-6">
              <TrendingUp className="w-8 h-8 text-primary mx-auto mb-4" />
              <h3 className="font-semibold mb-2">{t('savings.strategy.early')}</h3>
              <p className="text-sm text-muted-foreground">
                {t('savings.strategy.earlyDesc')}
              </p>
              <Badge variant="secondary" className="mt-2">{t('savings.strategy.earlyAmount')}</Badge>
            </Card>
          </div>
        </section>

        {/* Common Savings Ranges */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-heading font-bold mb-4">{t('savings.ranges.title')}</h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <Card className="p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg">{t('savings.range.single')}</CardTitle>
                <CardDescription>{t('savings.range.singleDesc')}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{t('savings.range.singleAmount')}</div>
                  <div className="text-sm text-muted-foreground">{t('savings.range.singleNote')}</div>
                </div>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                    {t('savings.range.singleItem1')}
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                    {t('savings.range.singleItem2')}
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                    {t('savings.range.singleItem3')}
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6 border-primary/20 bg-primary-soft/20">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg">{t('savings.range.married')}</CardTitle>
                <CardDescription>{t('savings.range.marriedDesc')}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{t('savings.range.marriedAmount')}</div>
                  <div className="text-sm text-muted-foreground">{t('savings.range.singleNote')}</div>
                </div>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                    {t('savings.range.marriedItem1')}
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                    {t('savings.range.marriedItem2')}
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                    {t('savings.range.marriedItem3')}
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg">{t('savings.range.high')}</CardTitle>
                <CardDescription>{t('savings.range.highDesc')}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{t('savings.range.highAmount')}</div>
                  <div className="text-sm text-muted-foreground">{t('savings.range.singleNote')}</div>
                </div>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                    {t('savings.range.highItem1')}
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                    {t('savings.range.highItem2')}
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                    {t('savings.range.highItem3')}
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <Card className="p-12 gradient-soft shadow-medium">
            <div className="space-y-6">
              <h2 className="font-heading text-2xl font-bold">
                {t('savings.cta.title')}
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {t('savings.cta.description')}
              </p>
              
              <Link to="/start">
                <HeroButton size="lg" className="gap-3">
                  {t('savings.cta.button')}
                  <ArrowRight className="w-5 h-5" />
                </HeroButton>
              </Link>
              
              <p className="text-sm text-muted-foreground">
                {t('savings.cta.note')}
              </p>
            </div>
          </Card>
        </section>
      </div>
    </Layout>
  );
};

export default SavingsExplained;
