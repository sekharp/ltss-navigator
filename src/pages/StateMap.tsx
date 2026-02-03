import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { USStateMap } from "@/components/USStateMap";
import { Map, Info } from "lucide-react";
import { t } from "@/lib/i18n";

const StateMap = () => {
  return (
    <Layout showBackButton backTo="/">
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
            <Map className="w-4 h-4" />
            {t('stateMap.badge')}
          </div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold">
            {t('stateMap.title')}
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t('stateMap.subtitle')}
          </p>
        </div>

        {/* Info Card */}
        <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800 p-4">
          <div className="flex gap-3">
            <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-blue-900 dark:text-blue-100 mb-1">
                {t('stateMap.pathways.title')}
              </p>
              <p className="text-blue-800 dark:text-blue-200">
                <strong>{t('stateMap.pathways.incomeCap')}</strong> {t('stateMap.pathways.incomeCapDesc')}
                <br />
                <strong>{t('stateMap.pathways.medicallyNeedy')}</strong> {t('stateMap.pathways.medicallyNeedyDesc')}
              </p>
            </div>
          </div>
        </Card>

        {/* Interactive Map */}
        <USStateMap />

        {/* Disclaimer */}
        <p className="text-xs text-muted-foreground text-center max-w-2xl mx-auto">
          {t('stateMap.disclaimer')}
        </p>
      </div>
    </Layout>
  );
};

export default StateMap;
