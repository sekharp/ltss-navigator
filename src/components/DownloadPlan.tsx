import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Download, FileText, Sparkles, AlertCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { t } from '@/lib/i18n';

interface DownloadPlanProps {
  screenerData: any;
  roadmap: string;
  savingsData: any;
  referrals: any[];
}

export const DownloadPlan = ({ screenerData, roadmap, savingsData, referrals }: DownloadPlanProps) => {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const generateAndDownloadPDF = async () => {
    setLoading(true);
    
    try {
      const { data, error: functionError } = await supabase.functions.invoke('generate-pdf-plan', {
        body: {
          screenerData,
          roadmap,
          savingsData,
          referrals
        }
      });

      if (functionError) {
        throw new Error(functionError.message);
      }

      // Create a printable HTML page
      const printWindow = window.open('', '_blank');
      if (!printWindow) {
        throw new Error('Please allow pop-ups to download your plan');
      }

      const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <title>Medicaid Long-Term Care Plan</title>
          <style>
            body { 
              font-family: Arial, sans-serif; 
              line-height: 1.6; 
              margin: 40px; 
              color: #333;
              max-width: 800px;
            }
            .header { 
              text-align: center; 
              border-bottom: 3px solid #0066cc; 
              padding-bottom: 20px; 
              margin-bottom: 30px; 
            }
            .header h1 { 
              color: #0066cc; 
              margin: 0;
              font-size: 28px; 
            }
            .section { 
              margin-bottom: 30px;
              page-break-inside: avoid;
            }
            .section h2 { 
              color: #0066cc; 
              border-bottom: 2px solid #ddd; 
              padding-bottom: 8px;
              margin-top: 30px;
            }
            .section h3 {
              color: #0066cc;
              margin-top: 20px;
            }
            .disclaimer { 
              background-color: #fff3cd; 
              border: 2px solid #ffc107; 
              padding: 20px; 
              border-radius: 8px; 
              margin-top: 30px;
              page-break-inside: avoid;
            }
            table { 
              width: 100%; 
              border-collapse: collapse; 
              margin: 20px 0; 
            }
            th, td { 
              border: 1px solid #ddd; 
              padding: 12px; 
              text-align: left; 
            }
            th { 
              background-color: #f8f9fa;
              font-weight: bold;
            }
            ul, ol {
              margin: 10px 0;
              padding-left: 25px;
            }
            li {
              margin: 8px 0;
            }
            @media print {
              body { margin: 20px; }
              .no-print { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="no-print" style="margin-bottom: 20px; padding: 15px; background: #e3f2fd; border-radius: 8px;">
            <strong>To save as PDF:</strong> Use your browser's Print function (Ctrl+P / Cmd+P) and select "Save as PDF"
          </div>
          ${data.pdfContent}
        </body>
        </html>
      `;

      printWindow.document.write(htmlContent);
      printWindow.document.close();

      toast({
        title: t('results.download.toastTitle'),
        description: t('results.download.toastDesc'),
      });

    } catch (error) {
      console.error('Error generating plan:', error);
      toast({
        title: t('results.download.errorTitle'),
        description: error instanceof Error ? error.message : "Failed to generate plan document",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-6 border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="flex items-center gap-3 mb-4">
        <FileText className="w-6 h-6 text-primary" />
        <h2 className="text-xl font-bold">{t('results.download.title')}</h2>
        <Badge variant="secondary" className="bg-primary/10 text-primary">
          {t('results.download.badge')}
        </Badge>
      </div>
      
      <p className="text-muted-foreground mb-6">
        {t('results.download.description')}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="space-y-2">
          <h4 className="font-medium">{t('results.download.includesTitle')}</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>{t('results.download.includes1')}</li>
            <li>{t('results.download.includes2')}</li>
            <li>{t('results.download.includes3')}</li>
            <li>{t('results.download.includes4')}</li>
          </ul>
        </div>
        <div className="space-y-2">
          <h4 className="font-medium">{t('results.download.resourcesTitle')}</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>{t('results.download.resources1')}</li>
            <li>{t('results.download.resources2')}</li>
            <li>{t('results.download.resources3')}</li>
            <li>{t('results.download.resources4')}</li>
          </ul>
        </div>
      </div>

      <Button 
        onClick={generateAndDownloadPDF} 
        disabled={loading}
        className="w-full"
        size="lg"
      >
        {loading ? (
          <>
            <Sparkles className="w-5 h-5 mr-2 animate-pulse" />
            {t('results.download.generating')}
          </>
        ) : (
          <>
            <Download className="w-5 h-5 mr-2" />
            {t('results.download.button')}
          </>
        )}
      </Button>

      <div className="mt-4 p-3 bg-background/80 rounded-lg border border-warning/20">
        <div className="flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-warning mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">
              {t('results.download.disclaimer')}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
};