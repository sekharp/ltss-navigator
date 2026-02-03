import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Shield, Eye, Lock, UserCheck, Database, FileText } from "lucide-react";
import { t } from "@/lib/i18n";

const Privacy = () => {
  return (
    <Layout showBackButton>
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <Shield className="w-16 h-16 text-primary mx-auto mb-4" />
          <h1 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            {t('privacy.title')}
          </h1>
          <p className="text-xl text-muted-foreground">
            {t('privacy.subtitle')}
          </p>
        </div>

        {/* Privacy Principles */}
        <Card className="p-8 mb-8 shadow-soft">
          <h2 className="font-heading text-2xl font-semibold mb-6">{t('privacy.principles')}</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <Eye className="w-6 h-6 text-secondary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-2">{t('privacy.minimal.title')}</h3>
                <p className="text-sm text-muted-foreground">
                  {t('privacy.minimal.desc')}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Lock className="w-6 h-6 text-secondary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-2">{t('privacy.noStorage.title')}</h3>
                <p className="text-sm text-muted-foreground">
                  {t('privacy.noStorage.desc')}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <UserCheck className="w-6 h-6 text-secondary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-2">{t('privacy.anonymous.title')}</h3>
                <p className="text-sm text-muted-foreground">
                  {t('privacy.anonymous.desc')}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Database className="w-6 h-6 text-secondary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-2">{t('privacy.analytics.title')}</h3>
                <p className="text-sm text-muted-foreground">
                  {t('privacy.analytics.desc')}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* What We Collect */}
        <Card className="p-8 mb-8 shadow-soft">
          <h2 className="font-heading text-2xl font-semibold mb-6">{t('privacy.whatWeCollect')}</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-3">{t('privacy.assessment.title')}</h3>
              <p className="text-muted-foreground mb-3">
                {t('privacy.assessment.desc')}
              </p>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1 ml-4">
                <li>{t('privacy.assessment.state')}</li>
                <li>{t('privacy.assessment.care')}</li>
                <li>{t('privacy.assessment.family')}</li>
                <li>{t('privacy.assessment.financial')}</li>
                <li>{t('privacy.assessment.needs')}</li>
                <li>{t('privacy.assessment.optional')}</li>
              </ul>
              <div className="bg-warning/10 border border-warning/20 p-4 rounded-lg mt-4">
                <p className="text-sm font-medium text-foreground">
                  {t('privacy.assessment.note')}
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-3">{t('privacy.analytics2.title')}</h3>
              <p className="text-muted-foreground mb-3">
                {t('privacy.analytics2.desc')}
              </p>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1 ml-4">
                <li>{t('privacy.analytics2.views')}</li>
                <li>{t('privacy.analytics2.regions')}</li>
                <li>{t('privacy.analytics2.feedback')}</li>
                <li>{t('privacy.analytics2.technical')}</li>
              </ul>
              <div className="bg-muted p-4 rounded-lg mt-4">
                <p className="text-sm text-muted-foreground">
                  <strong>{t('common.note')}:</strong> {t('privacy.analytics2.note')}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Optional Features */}
        <Card className="p-8 mb-8 shadow-soft">
          <h2 className="font-heading text-2xl font-semibold mb-6">{t('privacy.optionalFeatures')}</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-3">{t('privacy.save.title')}</h3>
              <p className="text-muted-foreground mb-3">
                {t('privacy.save.desc')}
              </p>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1 ml-4">
                <li>{t('privacy.save.encrypt')}</li>
                <li>{t('privacy.save.link')}</li>
                <li>{t('privacy.save.delete')}</li>
                <li>{t('privacy.save.request')}</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-3">{t('privacy.pdf.title')}</h3>
              <p className="text-muted-foreground mb-3">
                {t('privacy.pdf.desc')}
              </p>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1 ml-4">
                <li>{t('privacy.pdf.generate')}</li>
                <li>{t('privacy.pdf.noRetain')}</li>
                <li>{t('privacy.pdf.content')}</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Data Protection */}
        <Card className="p-8 mb-8 shadow-soft">
          <h2 className="font-heading text-2xl font-semibold mb-6">{t('privacy.dataProtection')}</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-3">{t('privacy.technical.title')}</h3>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2">
                <li>{t('privacy.technical.https')}</li>
                <li>{t('privacy.technical.storage')}</li>
                <li>{t('privacy.technical.audits')}</li>
                <li>{t('privacy.technical.tracking')}</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-3">{t('privacy.access.title')}</h3>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2">
                <li>{t('privacy.access.limited')}</li>
                <li>{t('privacy.access.noSharing')}</li>
                <li>{t('privacy.access.noSale')}</li>
                <li>{t('privacy.access.deletion')}</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Legal & Compliance */}
        <Card className="p-8 mb-8 shadow-soft">
          <h2 className="font-heading text-2xl font-semibold mb-6">{t('privacy.legalInfo')}</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-3">{t('privacy.disclaimer.title')}</h3>
              <div className="bg-warning-soft p-4 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  {t('privacy.disclaimer.text')}
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-3">{t('privacy.noGov.title')}</h3>
              <p className="text-muted-foreground text-sm">
                {t('privacy.noGov.text')}
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-3">{t('privacy.contact.title')}</h3>
              <p className="text-muted-foreground text-sm mb-3">
                {t('privacy.contact.desc')}
              </p>
              <div className="bg-muted p-4 rounded-lg">
                <p className="text-sm">
                  <strong>{t('privacy.contact.email')}</strong> legal@myfriendben.org<br />
                  <strong>{t('privacy.contact.response')}</strong>
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Updates */}
        <Card className="p-6 border-l-4 border-l-primary">
          <div className="flex items-start gap-3">
            <FileText className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold mb-2">{t('privacy.updates.title')}</h3>
              <p className="text-sm text-muted-foreground">
                <strong>{t('privacy.updates.last')}</strong>
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                {t('privacy.updates.notify')}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default Privacy;
