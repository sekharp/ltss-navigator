import { AlertTriangle, X } from "lucide-react";
import { useState, useEffect } from "react";
import { t } from "@/lib/i18n";

const BANNER_DISMISSED_KEY = 'ltss-banner-dismissed';

export const GlobalBanner = () => {
  const [isDismissed, setIsDismissed] = useState(() => {
    return sessionStorage.getItem(BANNER_DISMISSED_KEY) === 'true';
  });

  const handleDismiss = () => {
    setIsDismissed(true);
    sessionStorage.setItem(BANNER_DISMISSED_KEY, 'true');
  };

  if (isDismissed) return null;

  return (
    <div 
      data-global-banner
      className="bg-amber-50 border-b border-amber-200 py-3"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <p className="text-sm text-amber-800 leading-relaxed">
              {t('banner.fullDisclaimer')}
            </p>
          </div>
          <button
            onClick={handleDismiss}
            className="text-amber-700 hover:text-amber-900 p-1 rounded hover:bg-amber-100 transition-colors flex-shrink-0"
            aria-label="Dismiss banner"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};