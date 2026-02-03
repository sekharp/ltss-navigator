import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { AlertTriangle, Shield, FileText, Users } from "lucide-react";
import { t } from "@/lib/i18n";

const Terms = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Layout showBackButton>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <FileText className="w-16 h-16 text-primary mx-auto mb-4" />
          <h1 className="font-heading text-3xl font-bold mb-4">
            {t('terms.title')}
          </h1>
          <p className="text-lg text-muted-foreground">
            {t('terms.subtitle')}
          </p>
        </div>

        <div className="space-y-8">
          <Card className="p-8">
            <div className="flex items-start gap-4 mb-6">
              <AlertTriangle className="w-8 h-8 text-warning flex-shrink-0" />
              <div>
                <h2 className="font-semibold text-2xl mb-3">{t('terms.educational.title')}</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>{t('terms.educational.desc')}</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>{t('terms.educational.noLegal')}</li>
                    <li>{t('terms.educational.noSubmit')}</li>
                    <li>{t('terms.educational.noGuarantee')}</li>
                    <li>{t('terms.educational.noReplace')}</li>
                  </ul>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-8">
            <div className="flex items-start gap-4 mb-6">
              <Shield className="w-8 h-8 text-primary flex-shrink-0" />
              <div>
                <h2 className="font-semibold text-2xl mb-3">{t('terms.warranties.title')}</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>{t('terms.warranties.desc')}</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>{t('terms.warranties.accuracy')}</li>
                    <li>{t('terms.warranties.suitability')}</li>
                    <li>{t('terms.warranties.availability')}</li>
                    <li>{t('terms.warranties.compliance')}</li>
                  </ul>
                  <p><strong>{t('terms.warranties.note')}</strong></p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-8">
            <div className="flex items-start gap-4 mb-6">
              <Users className="w-8 h-8 text-secondary flex-shrink-0" />
              <div>
                <h2 className="font-semibold text-2xl mb-3">{t('terms.liability.title')}</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>{t('terms.liability.desc')}</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>{t('terms.liability.use')}</li>
                    <li>{t('terms.liability.decisions')}</li>
                    <li>{t('terms.liability.denials')}</li>
                    <li>{t('terms.liability.losses')}</li>
                    <li>{t('terms.liability.thirdParty')}</li>
                    <li>{t('terms.liability.changes')}</li>
                  </ul>
                  <p><strong>{t('terms.liability.maximum')}</strong></p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-8">
            <h2 className="font-semibold text-2xl mb-4">{t('terms.responsibilities.title')}</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>{t('terms.responsibilities.desc')}</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>{t('terms.responsibilities.verify')}</li>
                <li>{t('terms.responsibilities.consult')}</li>
                <li>{t('terms.responsibilities.responsibility')}</li>
                <li>{t('terms.responsibilities.noHold')}</li>
                <li>{t('terms.responsibilities.lawful')}</li>
                <li>{t('terms.responsibilities.respect')}</li>
              </ul>
            </div>
          </Card>

          <Card className="p-8">
            <h2 className="font-semibold text-2xl mb-4">{t('terms.sources.title')}</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>{t('terms.sources.desc')}</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>{t('terms.sources.medicaid')}</li>
                <li>{t('terms.sources.ssa')}</li>
                <li>{t('terms.sources.cms')}</li>
                <li>{t('terms.sources.ship')}</li>
                <li>{t('terms.sources.legal')}</li>
              </ul>
            </div>
          </Card>

          <Card className="p-8 bg-muted/20">
            <h2 className="font-semibold text-2xl mb-4">{t('terms.changes.title')}</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>{t('terms.changes.desc')}</p>
              <p>
                <strong>{t('terms.changes.updated')}</strong> {new Date().toLocaleDateString()}
              </p>
              <p>
                <strong>{t('terms.changes.contact')}</strong>
              </p>
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Terms;
