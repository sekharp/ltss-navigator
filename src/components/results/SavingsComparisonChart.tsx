import { Card } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell } from "recharts";
import { TrendingUp, Info } from "lucide-react";
import careCostsData from "@/data/care_costs.json";

interface SavingsComparisonChartProps {
  intakeData: any;
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-background border rounded-lg shadow-lg p-3">
        <p className="font-semibold mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: {formatCurrency(entry.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export const SavingsComparisonChart = ({ intakeData }: SavingsComparisonChartProps) => {
  const stateCode = intakeData?.state || 'FL';
  const setting = intakeData?.setting || 'nursing_facility';
  
  // Get state-specific care costs
  const stateCosts = (careCostsData.states as Record<string, any>)[stateCode] || careCostsData.national_median;
  
  // Calculate monthly cost based on care setting
  let monthlyCost = 0;
  let costType = '';
  
  switch (setting) {
    case 'nursing_facility':
      monthlyCost = stateCosts.nursing_home_semi_private || careCostsData.national_median.nursing_home_semi_private;
      costType = 'Nursing Home';
      break;
    case 'assisted_living':
      monthlyCost = stateCosts.assisted_living || careCostsData.national_median.assisted_living;
      costType = 'Assisted Living';
      break;
    case 'home':
      monthlyCost = stateCosts.home_health_aide || careCostsData.national_median.home_health_aide;
      costType = 'Home Care';
      break;
    default:
      monthlyCost = stateCosts.nursing_home_semi_private || careCostsData.national_median.nursing_home_semi_private;
      costType = 'Long-Term Care';
  }
  
  const annualCost = monthlyCost * 12;
  
  // Generate 5-year data with some variance for realism
  const chartData = [
    { year: 'Year 1', outOfPocket: annualCost, medicaidCovered: annualCost * 0.05 },
    { year: 'Year 2', outOfPocket: annualCost * 1.03, medicaidCovered: annualCost * 0.05 },
    { year: 'Year 3', outOfPocket: annualCost * 1.06, medicaidCovered: annualCost * 0.05 },
    { year: 'Year 4', outOfPocket: annualCost * 1.09, medicaidCovered: annualCost * 0.05 },
    { year: 'Year 5', outOfPocket: annualCost * 1.12, medicaidCovered: annualCost * 0.05 },
  ];
  
  const totalOutOfPocket = chartData.reduce((sum, d) => sum + d.outOfPocket, 0);
  const totalMedicaidCovered = chartData.reduce((sum, d) => sum + d.medicaidCovered, 0);
  const totalSavings = totalOutOfPocket - totalMedicaidCovered;

  return (
    <Card className="mb-8 shadow-soft overflow-hidden border-primary/20 w-full max-w-full">
      <div className="bg-gradient-to-r from-primary to-primary/80 px-3 sm:px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <h2 className="font-heading text-lg font-semibold text-white">
            5-Year Savings Projection
          </h2>
        </div>
      </div>

      <div className="p-3 sm:p-4 space-y-4">
        <p className="text-sm text-muted-foreground">
          See how Medicaid can protect your family's finances compared to paying out-of-pocket for {costType.toLowerCase()}.
        </p>

        {/* Big Numbers Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
          <div className="p-3 sm:p-4 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800">
            <p className="text-xs font-medium text-rose-600 dark:text-rose-400 uppercase mb-1">Without Medicaid</p>
            <p className="text-xl sm:text-2xl font-bold text-rose-700 dark:text-rose-300">{formatCurrency(totalOutOfPocket)}</p>
            <p className="text-xs text-muted-foreground">5-year out-of-pocket cost</p>
          </div>
          <div className="p-3 sm:p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
            <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400 uppercase mb-1">With Medicaid</p>
            <p className="text-xl sm:text-2xl font-bold text-emerald-700 dark:text-emerald-300">{formatCurrency(totalMedicaidCovered)}</p>
            <p className="text-xs text-muted-foreground">Your estimated cost share</p>
          </div>
        </div>

        {/* Savings Highlight */}
        <div className="text-center p-3 sm:p-4 rounded-xl bg-gradient-to-r from-primary/10 to-secondary/10 border-2 border-primary/20">
          <p className="text-sm text-muted-foreground mb-1">Potential 5-Year Savings</p>
          <p className="text-2xl sm:text-4xl font-bold text-primary">{formatCurrency(totalSavings)}</p>
        </div>

        {/* Chart */}
        <div className="h-64 mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis 
                dataKey="year" 
                tick={{ fontSize: 12 }}
                className="fill-muted-foreground"
              />
              <YAxis 
                tickFormatter={(value) => `$${Math.round(value / 1000)}k`}
                tick={{ fontSize: 12 }}
                className="fill-muted-foreground"
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar 
                dataKey="outOfPocket" 
                name="Out-of-Pocket" 
                fill="hsl(0, 84%, 60%)"
                radius={[4, 4, 0, 0]}
              />
              <Bar 
                dataKey="medicaidCovered" 
                name="With Medicaid" 
                fill="hsl(142, 76%, 36%)"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Disclaimer */}
        <div className="flex items-start gap-2 p-3 bg-muted/30 rounded-lg text-xs text-muted-foreground">
          <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <p>
            Projections based on current {costType.toLowerCase()} costs in your state with 3% annual inflation. 
            Actual coverage depends on eligibility and program type. The "With Medicaid" column shows 
            estimated personal cost contribution (patient share of income).
          </p>
        </div>
      </div>
    </Card>
  );
};
