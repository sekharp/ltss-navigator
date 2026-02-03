import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { HeroButton } from "@/components/ui/button-variants";
import { AlertTriangle, Shield, FileText } from "lucide-react";
import { t } from "@/lib/i18n";

const Disclaimer = () => {
  const [hasAgreed, setHasAgreed] = useState(false);
  const navigate = useNavigate();

  const handleContinue = () => {
    if (hasAgreed) {
      // Mark disclaimer as accepted
      sessionStorage.setItem('ltss-disclaimer-accepted', 'true');
      
      // Track acceptance
      const event = {
        event_type: 'disclaimer_accepted',
        timestamp: new Date().toISOString(),
        state: 'unknown',
        metadata: {}
      };
      
      // Save to analytics
      const existingEvents = localStorage.getItem('ltss-analytics-events');
      let events = [];
      
      try {
        events = existingEvents ? JSON.parse(existingEvents) : [];
      } catch (error) {
        console.error('Error parsing existing events:', error);
        events = [];
      }
      
      events.push(event);
      localStorage.setItem('ltss-analytics-events', JSON.stringify(events));
      
      // Navigate to results
      navigate('/results');
    }
  };

  return (
    <Layout showBackButton backTo="/start">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <Shield className="w-16 h-16 text-warning mx-auto mb-4" />
          <h1 className="font-heading text-3xl font-bold mb-4">
            {t('disclaimer.title')}
          </h1>
          <p className="text-lg text-muted-foreground">
            {t('disclaimer.subtitle')}
          </p>
        </div>

        <Card className="p-8 mb-8">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <AlertTriangle className="w-8 h-8 text-warning flex-shrink-0 mt-2" />
              <div>
                <h3 className="font-semibold text-xl mb-3">{t('disclaimer.educational.title')}</h3>
                <div className="space-y-3 text-muted-foreground">
                  <p>{t('disclaimer.educational.text1')}</p>
                  <p>{t('disclaimer.educational.text2')}</p>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FileText className="w-8 h-8 text-primary flex-shrink-0 mt-2" />
              <div>
                <h3 className="font-semibold text-xl mb-3">{t('disclaimer.verification.title')}</h3>
                <div className="space-y-3 text-muted-foreground">
                  <p>{t('disclaimer.verification.text')}</p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>{t('disclaimer.verification.medicaid')}</li>
                    <li>{t('disclaimer.verification.ssa')}</li>
                    <li>{t('disclaimer.verification.attorneys')}</li>
                    <li>{t('disclaimer.verification.websites')}</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Shield className="w-8 h-8 text-secondary flex-shrink-0 mt-2" />
              <div>
                <h3 className="font-semibold text-xl mb-3">{t('disclaimer.liability.title')}</h3>
                <div className="space-y-3 text-muted-foreground">
                  <p>{t('disclaimer.liability.text')}</p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>{t('disclaimer.liability.outcomes')}</li>
                    <li>{t('disclaimer.liability.losses')}</li>
                    <li>{t('disclaimer.liability.errors')}</li>
                    <li>{t('disclaimer.liability.changes')}</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-warning/5 border-warning/20">
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id="disclaimer-agreement"
              checked={hasAgreed}
              onChange={(e) => setHasAgreed(e.target.checked)}
              className="mt-1 rounded border-gray-300"
            />
            <label htmlFor="disclaimer-agreement" className="text-sm flex-1 cursor-pointer">
              {t('disclaimer.agreement')}
            </label>
          </div>
        </Card>

        <div className="text-center mt-8">
          <HeroButton 
            onClick={handleContinue}
            disabled={!hasAgreed}
            className={!hasAgreed ? 'opacity-50 cursor-not-allowed' : ''}
          >
            {t('disclaimer.button')}
          </HeroButton>
          <p className="text-xs text-muted-foreground mt-3">
            {t('disclaimer.required')}
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default Disclaimer;
