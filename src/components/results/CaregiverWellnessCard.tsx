import { Card } from "@/components/ui/card";
import { Heart, Users, Shield, Sparkles, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface CaregiverWellnessCardProps {
  variant?: 'full' | 'compact';
  showStats?: boolean;
}

export const CaregiverWellnessCard = ({ 
  variant = 'full',
  showStats = true 
}: CaregiverWellnessCardProps) => {
  
  if (variant === 'compact') {
    return (
      <Card className="p-4 sm:p-5 bg-gradient-to-br from-rose-50 via-pink-50/50 to-background dark:from-rose-950/30 dark:via-pink-950/20 dark:to-background border-rose-200/50 dark:border-rose-800/30">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-rose-100 dark:bg-rose-900/50 flex items-center justify-center flex-shrink-0">
            <Heart className="w-5 h-5 text-rose-600 dark:text-rose-400" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-heading font-semibold text-foreground mb-1.5">
              Support for Caregivers = Support for the Whole Family
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Accessing Medicaid long-term care, paid caregiving programs, and respite services 
              helps your family reduce burnout and stay healthier together.
            </p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden border-2 border-rose-200/50 dark:border-rose-800/30 shadow-lg">
      {/* Header gradient band */}
      <div className="bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 p-4 sm:p-5">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
            <Heart className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-white">
              Why This Plan Matters for You, Too
            </h2>
            <p className="text-rose-100 text-sm">
              Caregivers need support just as much as care recipients
            </p>
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-6 bg-gradient-to-br from-rose-50/80 via-pink-50/40 to-background dark:from-rose-950/20 dark:via-pink-950/10 dark:to-background">
        {/* Main message */}
        <div className="mb-6">
          <p className="text-foreground leading-relaxed mb-4">
            Research shows that many family caregivers—especially spouses over age 70—experience 
            serious physical and emotional strain, and may even pass away before the person they care for.
          </p>
          <p className="text-foreground leading-relaxed font-medium">
            By accessing Medicaid long-term care services, paid caregiving programs, and respite care, 
            your family can reduce burnout and stay healthier together.
          </p>
        </div>

        {/* Statistics callout */}
        {showStats && (
          <div className="mb-6 p-4 rounded-xl bg-white/80 dark:bg-background/50 border border-rose-200/50 dark:border-rose-800/30">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-rose-100 dark:bg-rose-900/50 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Sparkles className="w-4 h-4 text-rose-600 dark:text-rose-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground mb-1">
                  Did you know?
                </p>
                <p className="text-sm text-muted-foreground mb-2">
                  A landmark study found that spousal caregivers who experience strain have a 
                  <span className="font-semibold text-rose-600 dark:text-rose-400"> 63% higher mortality risk </span>
                  than non-caregiving spouses of the same age.
                </p>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <span>Source: Schulz & Beach, JAMA 1999</span>
                  <a 
                    href="https://pubmed.ncbi.nlm.nih.gov/10617376/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 text-primary hover:underline"
                  >
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Benefits grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          <div className="flex items-start gap-2.5 p-3 rounded-lg bg-white/60 dark:bg-background/40 border border-rose-100 dark:border-rose-900/30">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center flex-shrink-0">
              <Shield className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Respite Care</p>
              <p className="text-xs text-muted-foreground">Time to rest and recharge</p>
            </div>
          </div>
          
          <div className="flex items-start gap-2.5 p-3 rounded-lg bg-white/60 dark:bg-background/40 border border-rose-100 dark:border-rose-900/30">
            <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center flex-shrink-0">
              <Users className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Paid Caregiving</p>
              <p className="text-xs text-muted-foreground">Income for family care</p>
            </div>
          </div>
          
          <div className="flex items-start gap-2.5 p-3 rounded-lg bg-white/60 dark:bg-background/40 border border-rose-100 dark:border-rose-900/30">
            <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center flex-shrink-0">
              <Heart className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Reduced Burnout</p>
              <p className="text-xs text-muted-foreground">Share the caregiving load</p>
            </div>
          </div>
        </div>

        {/* Additional context */}
        <div className="p-3 rounded-lg bg-muted/30 border">
          <p className="text-sm text-muted-foreground leading-relaxed">
            <strong className="text-foreground">Beyond financial savings:</strong> Support programs 
            help prevent unpaid caregivers from leaving work, suffering health crises, or losing 
            their own independence—protecting the whole family's future.
          </p>
        </div>

        {/* Empowering badge */}
        <div className="mt-4 flex justify-center">
          <Badge variant="secondary" className="bg-rose-100 dark:bg-rose-900/50 text-rose-700 dark:text-rose-300 border-0">
            <Heart className="w-3 h-3 mr-1" />
            You deserve support, too
          </Badge>
        </div>
      </div>
    </Card>
  );
};