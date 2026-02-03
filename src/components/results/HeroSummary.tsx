import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Home, Shield, Heart, Users, Share2, Bookmark } from "lucide-react";
import { toast } from "sonner";
import { t } from "@/lib/i18n";

interface HeroSummaryProps {
  shareUrl?: string;
}

export const HeroSummary = ({ shareUrl }: HeroSummaryProps) => {
  const copyShareUrl = async () => {
    if (shareUrl) {
      await navigator.clipboard.writeText(shareUrl);
      toast.success('Link copied! Bookmark this page to return anytime.');
    }
  };

  return (
    <div className="mb-6">
      <Card className="p-4 md:p-5 bg-gradient-to-br from-primary/10 via-secondary/5 to-background border-2 border-primary/20 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Left: Title and subtitle */}
          <div className="flex-1">
            <h1 className="font-heading text-xl md:text-2xl font-bold text-foreground mb-1">
              {t('results.hero.title')}
            </h1>
            <p className="text-sm text-muted-foreground">
              {t('results.hero.subtitle')}
            </p>
          </div>
          
          {/* Center: Savings highlight */}
          <div className="flex items-center gap-3 px-4 py-2 bg-secondary/10 rounded-xl border border-secondary/20">
            <DollarSign className="w-5 h-5 text-secondary flex-shrink-0" />
            <div>
              <span className="font-heading text-2xl md:text-3xl font-bold text-secondary">{t('results.hero.savingsAmount')}</span>
              <span className="text-muted-foreground text-xs ml-1.5">{t('results.hero.savingsPeriod')}</span>
            </div>
          </div>
          
          {/* Right: Actions */}
          {shareUrl && (
            <div className="flex items-center gap-2 bg-muted/30 border rounded-lg px-3 py-2 text-sm">
              <Bookmark className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground hidden lg:inline">{t('results.hero.bookmark')}</span>
              <button
                onClick={copyShareUrl}
                className="inline-flex items-center gap-1.5 bg-primary text-primary-foreground px-2.5 py-1 rounded text-xs hover:bg-primary/90"
              >
                <Share2 className="w-3 h-3" />
                {t('results.hero.copyLink')}
              </button>
            </div>
          )}
        </div>
        
        {/* Compact benefit icons row */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-4 pt-3 border-t border-border/50">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Home className="w-4 h-4 text-primary" />
            <span>{t('results.hero.homeProtected')}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Shield className="w-4 h-4 text-primary" />
            <span>{t('results.hero.spouseAssets')}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Heart className="w-4 h-4 text-secondary" />
            <span>{t('results.hero.careCovered')}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Users className="w-4 h-4 text-primary" />
            <span>{t('results.hero.helpForYou')}</span>
          </div>
        </div>
      </Card>
    </div>
  );
};
