import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { CheckCircle, XCircle, AlertTriangle, ChevronDown, ChevronUp } from "lucide-react";
import { t } from "@/lib/i18n";
import { useIsMobile } from "@/hooks/use-mobile";

export const DisclaimerCard = () => {
  const isMobile = useIsMobile();
  const [isExpanded, setIsExpanded] = useState(true);

  // Collapse by default on mobile
  useEffect(() => {
    if (isMobile) {
      setIsExpanded(false);
    }
  }, [isMobile]);

  return (
    <Card className="p-4 sm:p-6 bg-card border-warning/30">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between gap-3"
      >
        <div className="flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 text-warning flex-shrink-0" />
          <h3 className="font-semibold text-base sm:text-lg text-left">{t('results.tool.title')}</h3>
        </div>
        {isExpanded ? (
          <ChevronUp className="w-5 h-5 text-muted-foreground flex-shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0" />
        )}
      </button>
      
      {isExpanded && (
        <>
          <div className="grid md:grid-cols-2 gap-6 mt-4">
            <div>
              <h4 className="font-medium text-success mb-3 flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                {t('results.tool.doTitle')}
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-success rounded-full mt-2 flex-shrink-0" />
                  <span>{t('results.tool.do1')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-success rounded-full mt-2 flex-shrink-0" />
                  <span>{t('results.tool.do2')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-success rounded-full mt-2 flex-shrink-0" />
                  <span>{t('results.tool.do3')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-success rounded-full mt-2 flex-shrink-0" />
                  <span>{t('results.tool.do4')}</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium text-secondary mb-3 flex items-center gap-2">
                <XCircle className="w-5 h-5" />
                {t('results.tool.dontTitle')}
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-secondary rounded-full mt-2 flex-shrink-0" />
                  <span>{t('results.tool.dont1')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-secondary rounded-full mt-2 flex-shrink-0" />
                  <span>{t('results.tool.dont2')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-secondary rounded-full mt-2 flex-shrink-0" />
                  <span>{t('results.tool.dont3')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-secondary rounded-full mt-2 flex-shrink-0" />
                  <span>{t('results.tool.dont4')}</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-warning/10 border border-warning/20 rounded-lg">
            <p className="text-sm text-foreground font-medium">
              {t('results.tool.important')}
            </p>
          </div>
        </>
      )}
    </Card>
  );
};