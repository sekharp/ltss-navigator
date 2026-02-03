import { Badge } from "@/components/ui/badge";
import { Heart, AlertTriangle } from "lucide-react";
import { CONDITION_TAXONOMY, formatConditionsForDisplay } from "@/data/condition_taxonomy";

interface ConditionsSummaryProps {
  conditions: string[];
  variant?: 'chips' | 'compact' | 'inline';
  className?: string;
}

export const ConditionsSummary = ({ conditions, variant = 'chips', className = '' }: ConditionsSummaryProps) => {
  // Filter out none/not_sure
  const validConditions = conditions.filter(c => c !== 'none' && c !== 'not_sure');
  
  if (validConditions.length === 0) {
    return null;
  }

  const getConditionName = (key: string) => {
    return CONDITION_TAXONOMY[key]?.name || key;
  };

  if (variant === 'inline') {
    return (
      <span className={`text-sm ${className}`}>
        {formatConditionsForDisplay(validConditions)}
      </span>
    );
  }

  if (variant === 'compact') {
    return (
      <div className={`flex items-center gap-2 text-sm ${className}`}>
        <Heart className="w-4 h-4 text-primary flex-shrink-0" />
        <span className="text-muted-foreground">Conditions:</span>
        <span className="font-medium">{formatConditionsForDisplay(validConditions)}</span>
      </div>
    );
  }

  // Default: chips variant
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <Heart className="w-4 h-4 text-primary flex-shrink-0" />
      {validConditions.map((condition) => (
        <Badge 
          key={condition} 
          variant="secondary" 
          className="bg-primary/10 text-primary border-0 text-xs"
        >
          {getConditionName(condition)}
        </Badge>
      ))}
      {validConditions.length > 1 && (
        <Badge 
          variant="outline" 
          className="text-xs border-amber-300 bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-700"
        >
          <AlertTriangle className="w-3 h-3 mr-1" />
          Multiple conditions
        </Badge>
      )}
    </div>
  );
};
