import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { DollarSign, Calculator, TrendingUp, RefreshCw } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { t } from '@/lib/i18n';

interface SavingsData {
  withoutPlanning: {
    careCosts: number;
    lostWages: number;
    assetDepletion: number;
    total: number;
  };
  withPlanning: {
    careCosts: number;
    lostWages: number;
    assetDepletion: number;
    total: number;
  };
  totalSavings: number;
  breakdown: {
    medicaidBenefit: number;
    assetProtection: number;
    wageProtection: number;
  };
}

interface SavingsSimulationProps {
  screenerData: any;
  onSimulationComplete?: (data: any) => void;
}

export const SavingsSimulation = ({ screenerData, onSimulationComplete }: SavingsSimulationProps) => {
  const [savingsData, setSavingsData] = useState<SavingsData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Editable inputs
  const [monthlyIncome, setMonthlyIncome] = useState(4000);
  const [totalAssets, setTotalAssets] = useState(150000);
  const [homeEquity, setHomeEquity] = useState(250000);
  const [yearsOfCare, setYearsOfCare] = useState(5);

  useEffect(() => {
    // Initialize with screener data estimates
    const incomeMap: Record<string, number> = {
      '<1k': 800,
      '1-2k': 1500,
      '2-3k': 2500,
      '3-4k': 3500,
      '>4k': 5000
    };
    
    const assetMap: Record<string, number> = {
      '<10k': 5000,
      '10-50k': 30000,
      '50-100k': 75000,
      '>100k': 200000
    };

    setMonthlyIncome(incomeMap[screenerData.income_bucket] || 4000);
    setTotalAssets(assetMap[screenerData.assets_bucket] || 150000);
    
    runSimulation();
  }, []);

  const runSimulation = async () => {
    setLoading(true);
    setError(null);

    try {
      const { data, error: functionError } = await supabase.functions.invoke('savings-simulation', {
        body: {
          income: monthlyIncome,
          assets: totalAssets,
          homeEquity: homeEquity,
          state: screenerData.state,
          careSetting: screenerData.setting,
          yearsOfCare: yearsOfCare
        }
      });

      if (functionError) {
        throw new Error(functionError.message);
      }

      setSavingsData(data);
      onSimulationComplete?.(data);
    } catch (err) {
      console.error('Error running simulation:', err);
      setError(err instanceof Error ? err.message : 'Failed to run simulation');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <Card className="p-6">
      <div className="flex items-center gap-3 mb-6">
        <Calculator className="w-6 h-6 text-primary" />
        <h2 className="text-xl font-bold">{t('simulation.title')}</h2>
        <Badge variant="secondary" className="bg-primary/10 text-primary">
          {t('simulation.aiCalculator')}
        </Badge>
      </div>

      {/* Input Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div>
          <Label htmlFor="income" className="text-sm font-medium">{t('simulation.monthlyIncome')}</Label>
          <Input
            id="income"
            type="number"
            value={monthlyIncome}
            onChange={(e) => setMonthlyIncome(Number(e.target.value))}
            className="mt-1"
          />
        </div>
        <div>
          <Label htmlFor="assets" className="text-sm font-medium">{t('simulation.totalAssets')}</Label>
          <Input
            id="assets"
            type="number"
            value={totalAssets}
            onChange={(e) => setTotalAssets(Number(e.target.value))}
            className="mt-1"
          />
        </div>
        <div>
          <Label htmlFor="home" className="text-sm font-medium">{t('simulation.homeEquity')}</Label>
          <Input
            id="home"
            type="number"
            value={homeEquity}
            onChange={(e) => setHomeEquity(Number(e.target.value))}
            className="mt-1"
          />
        </div>
        <div>
          <Label htmlFor="years" className="text-sm font-medium">{t('simulation.yearsOfCare')}</Label>
          <Input
            id="years"
            type="number"
            value={yearsOfCare}
            onChange={(e) => setYearsOfCare(Number(e.target.value))}
            min="1"
            max="10"
            className="mt-1"
          />
        </div>
      </div>

      <Button 
        onClick={runSimulation} 
        disabled={loading}
        className="mb-6 w-full md:w-auto"
      >
        {loading ? (
          <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
        ) : (
          <Calculator className="w-4 h-4 mr-2" />
        )}
        {loading ? t('simulation.calculating') : t('simulation.updateSimulation')}
      </Button>

      {error && (
        <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {savingsData && (
        <div className="space-y-6">
          {/* Total Savings Highlight */}
          <div className="text-center p-6 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg border border-primary/20">
            <div className="flex items-center justify-center gap-2 mb-2">
              <TrendingUp className="w-6 h-6 text-primary" />
              <h3 className="text-lg font-semibold">{t('simulation.potentialSavings')}</h3>
            </div>
            <p className="text-3xl font-bold text-primary">
              {formatCurrency(savingsData.totalSavings)}
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              {t('simulation.overYears').replace('{years}', yearsOfCare.toString())}
            </p>
          </div>

          {/* Side-by-Side Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Without Planning */}
            <Card className="p-4 border-destructive/20 bg-destructive/5">
              <h4 className="font-semibold text-destructive mb-3 flex items-center gap-2">
                <DollarSign className="w-4 h-4" />
                {t('simulation.withoutPlanning')}
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>{t('simulation.careCosts')}</span>
                  <span className="font-medium">{formatCurrency(savingsData.withoutPlanning.careCosts)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t('simulation.lostWages')}</span>
                  <span className="font-medium">{formatCurrency(savingsData.withoutPlanning.lostWages)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t('simulation.assetDepletion')}</span>
                  <span className="font-medium">{formatCurrency(savingsData.withoutPlanning.assetDepletion)}</span>
                </div>
                <div className="border-t pt-2 flex justify-between font-bold text-destructive">
                  <span>{t('simulation.totalCost')}</span>
                  <span>{formatCurrency(savingsData.withoutPlanning.total)}</span>
                </div>
              </div>
            </Card>

            {/* With Planning */}
            <Card className="p-4 border-primary/20 bg-primary/5">
              <h4 className="font-semibold text-primary mb-3 flex items-center gap-2">
                <DollarSign className="w-4 h-4" />
                {t('simulation.withPlanning')}
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>{t('simulation.careCosts')}</span>
                  <span className="font-medium">{formatCurrency(savingsData.withPlanning.careCosts)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t('simulation.lostWages')}</span>
                  <span className="font-medium">{formatCurrency(savingsData.withPlanning.lostWages)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t('simulation.assetDepletion')}</span>
                  <span className="font-medium">{formatCurrency(savingsData.withPlanning.assetDepletion)}</span>
                </div>
                <div className="border-t pt-2 flex justify-between font-bold text-primary">
                  <span>{t('simulation.totalCost')}</span>
                  <span>{formatCurrency(savingsData.withPlanning.total)}</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Savings Breakdown */}
          <Card className="p-4 bg-background/50">
            <h4 className="font-semibold mb-3">{t('simulation.savingsBreakdown')}</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="text-center">
                <p className="text-muted-foreground">{t('simulation.medicaidBenefit')}</p>
                <p className="font-bold text-lg text-primary">
                  {formatCurrency(savingsData.breakdown.medicaidBenefit)}
                </p>
              </div>
              <div className="text-center">
                <p className="text-muted-foreground">{t('simulation.assetProtection')}</p>
                <p className="font-bold text-lg text-primary">
                  {formatCurrency(savingsData.breakdown.assetProtection)}
                </p>
              </div>
              <div className="text-center">
                <p className="text-muted-foreground">{t('simulation.wageProtection')}</p>
                <p className="font-bold text-lg text-primary">
                  {formatCurrency(savingsData.breakdown.wageProtection)}
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}

      <div className="mt-6 p-4 bg-background/80 rounded-lg border border-warning/20">
        <p className="text-xs text-muted-foreground">
          <strong>{t('disclaimers.title')}</strong> {t('simulation.disclaimer')}
        </p>
      </div>
    </Card>
  );
};