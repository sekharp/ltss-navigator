import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Download, FileText, Printer, CheckSquare, Phone, ExternalLink, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import stateProfiles from '@/data/state_profiles.json';
import careCostsData from '@/data/care_costs.json';
import { getCurrentLanguage, t } from '@/lib/i18n';

interface ActionSummaryDownloadProps {
  intakeData: any;
  evaluation?: any;
}

export const ActionSummaryDownload = ({ intakeData, evaluation }: ActionSummaryDownloadProps) => {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  
  const stateCode = intakeData?.state || 'FL';
  const stateProfile = stateProfiles.find(s => s.state_code === stateCode);
  const stateName = stateProfile?.state_name || stateCode;
  const stateCosts = (careCostsData.states as Record<string, any>)[stateCode] || careCostsData.national_median;
  const isSpanish = getCurrentLanguage() === 'es';

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Get care setting costs
  const getCareSettingInfo = () => {
    const setting = intakeData?.setting || 'nursing_facility';
    switch (setting) {
      case 'nursing_facility':
        return { 
          label: isSpanish ? 'Centro de Enfermería' : 'Nursing Facility', 
          cost: stateCosts.nursing_home_semi_private 
        };
      case 'assisted_living':
        return { 
          label: isSpanish ? 'Vida Asistida' : 'Assisted Living', 
          cost: stateCosts.assisted_living 
        };
      case 'home':
        return { 
          label: isSpanish ? 'Cuidado en el Hogar' : 'Home Care', 
          cost: stateCosts.home_health_aide 
        };
      default:
        return { 
          label: isSpanish ? 'Cuidado a Largo Plazo' : 'Long-Term Care', 
          cost: stateCosts.nursing_home_semi_private 
        };
    }
  };

  const careInfo = getCareSettingInfo();

  // Build action steps
  const getActionSteps = () => {
    const steps = [
      {
        title: isSpanish ? "Contacte su ADRC Local" : "Contact Your Local ADRC",
        description: isSpanish ? "Llame al Centro de Recursos para Envejecimiento y Discapacidad para orientación gratuita" : "Call the Aging and Disability Resource Center for free guidance",
        phone: stateProfile?.key_referral_agencies?.match(/\d{1,3}[-.\s]?\d{3}[-.\s]?\d{3}[-.\s]?\d{4}/)?.[0] || '1-800-677-1116',
        url: stateProfile?.links?.find_local_office || 'https://eldercare.acl.gov'
      },
      {
        title: isSpanish ? "Contacte SHIP para Ayuda con Medicare" : "Contact SHIP for Medicare Help",
        description: isSpanish ? "Programa de Asistencia de Seguro de Salud del Estado (consejería gratuita)" : "State Health Insurance Assistance Program (free counseling)",
        phone: '1-877-839-2675',
        url: 'https://www.shiphelp.org'
      }
    ];
    
    if (intakeData?.transfers_60mo || ['50-100k', '>100k'].includes(intakeData?.assets_bucket)) {
      steps.push({
        title: isSpanish ? "Consulte un Abogado de Derecho de Ancianos" : "Consult an Elder Law Attorney",
        description: isSpanish ? "Considere ayuda profesional para estrategias de protección de activos" : "Consider professional help for asset protection strategies",
        phone: 'NAELA: 703-942-5711',
        url: 'https://www.naela.org'
      });
    }
    
    return steps;
  };

  // Build checklist
  const getDocumentChecklist = () => {
    const items = isSpanish ? [
      'Identificación con foto (licencia de conducir o ID estatal)',
      'Tarjeta del Seguro Social o carta de beneficios',
      'Prueba de ingresos (declaraciones del Seguro Social, pensiones)',
      'Estados de cuenta bancarios (últimos 3 meses de todas las cuentas)',
      'Estados de cuenta de inversiones',
      'Tarjetas de seguro médico (Medicare, suplementario)',
    ] : [
      'Photo ID (driver\'s license or state ID)',
      'Social Security card or award letter',
      'Proof of income (Social Security statements, pension statements)',
      'Bank statements (last 3 months for all accounts)',
      'Investment account statements',
      'Health insurance cards (Medicare, any supplemental)',
    ];
    
    if (intakeData?.homeowner) {
      items.push(isSpanish ? 'Escritura de su casa o declaración de impuestos de propiedad' : 'Deed to your home or property tax statement');
      items.push(isSpanish ? 'Estado de cuenta de hipoteca (si aplica)' : 'Mortgage statement (if applicable)');
    }
    
    if (intakeData?.marital_status === 'married_community_spouse') {
      items.push(isSpanish ? 'Certificado de matrimonio' : 'Marriage certificate');
      items.push(isSpanish ? 'Documentación de ingresos y activos del cónyuge' : 'Spouse\'s income and asset documentation');
    }
    
    if (intakeData?.transfers_60mo) {
      items.push(isSpanish ? 'Registros de regalos o transferencias en los últimos 5 años' : 'Records of any gifts or transfers in past 5 years');
    }
    
    items.push(isSpanish ? 'Registros médicos o declaración del médico sobre necesidades de cuidado' : 'Medical records or doctor\'s statement of care needs');
    items.push(isSpanish ? 'Documentos de Poder Notarial (si aplica)' : 'Power of Attorney documents (if applicable)');
    
    return items;
  };

  const generatePrintableSummary = () => {
    setLoading(true);
    
    const actionSteps = getActionSteps();
    const checklist = getDocumentChecklist();
    const currentDate = new Date().toLocaleDateString(isSpanish ? 'es-ES' : 'en-US', { 
      year: 'numeric', month: 'long', day: 'numeric' 
    });

    // Translated strings
    const strings = isSpanish ? {
      title: 'Plan de Acción para Cuidado a Largo Plazo de Medicaid',
      generatedOn: 'Generado el',
      savePdfTip: '💡 Para guardar como PDF: Presione Ctrl+P (Windows) o Cmd+P (Mac) y seleccione "Guardar como PDF"',
      eligibilitySummary: '📋 Resumen de Elegibilidad',
      potentialBenefit: 'Valor Potencial del Beneficio Mensual',
      perMonth: '/mes',
      perYear: '/año en costos de cuidado cubiertos',
      incomeLimit: 'Límite de Ingresos',
      assetLimit: 'Límite de Activos',
      pathway: 'Vía de Elegibilidad',
      pathwayQIT: 'Límite de Ingresos (Fideicomiso Miller Disponible)',
      pathwaySpendDown: 'Gasto hasta el Límite (Medically Needy)',
      lookbackPeriod: 'Período de Revisión',
      months: 'meses',
      whatYouCanDo: '✅ Lo Que Puede Hacer Ahora',
      whoCanHelp: '🤝 Quién Puede Ayudar',
      eldercareLocator: 'Localizador de Cuidado de Ancianos',
      shipMedicareHelp: 'Ayuda SHIP para Medicare',
      checkEligibility: 'Verificar elegibilidad en línea',
      documentsToGather: '📄 Documentos a Reunir',
      disclaimer: 'Este documento es solo para fines informativos y no constituye asesoramiento legal o financiero. Consulte con profesionales calificados para orientación específica a su situación.',
      generatedBy: 'Generado por LTSS Benefits Navigator'
    } : {
      title: 'Medicaid Long-Term Care Action Plan',
      generatedOn: 'Generated on',
      savePdfTip: '💡 To save as PDF: Press Ctrl+P (Windows) or Cmd+P (Mac) and select "Save as PDF"',
      eligibilitySummary: '📋 Eligibility Summary',
      potentialBenefit: 'Potential Monthly Benefit Value',
      perMonth: '/month',
      perYear: '/year in covered care costs',
      incomeLimit: 'Income Limit',
      assetLimit: 'Asset Limit',
      pathway: 'Pathway',
      pathwayQIT: 'Income Cap (Miller Trust Available)',
      pathwaySpendDown: 'Medically Needy Spend-Down',
      lookbackPeriod: 'Look-Back Period',
      months: 'months',
      whatYouCanDo: '✅ What You Can Do Now',
      whoCanHelp: '🤝 Who Can Help',
      eldercareLocator: 'Eldercare Locator',
      shipMedicareHelp: 'SHIP Medicare Help',
      checkEligibility: 'Check eligibility online',
      documentsToGather: '📄 Documents to Gather',
      disclaimer: 'This document is for informational purposes only and does not constitute legal or financial advice. Consult with qualified professionals for guidance specific to your situation.',
      generatedBy: 'Generated by LTSS Benefits Navigator'
    };

    const htmlContent = `
<!DOCTYPE html>
<html lang="${isSpanish ? 'es' : 'en'}">
<head>
  <meta charset="UTF-8">
  <title>${strings.title} - ${stateName}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { 
      font-family: 'Segoe UI', Arial, sans-serif; 
      line-height: 1.5; 
      color: #1a1a1a;
      max-width: 8.5in;
      margin: 0 auto;
      padding: 0.5in;
    }
    .header {
      text-align: center;
      border-bottom: 3px solid #2563eb;
      padding-bottom: 16px;
      margin-bottom: 20px;
    }
    .header h1 { 
      color: #2563eb; 
      font-size: 24px;
      margin-bottom: 4px;
    }
    .header .subtitle {
      color: #64748b;
      font-size: 14px;
    }
    .header .date {
      color: #94a3b8;
      font-size: 12px;
      margin-top: 8px;
    }
    .section {
      margin-bottom: 20px;
      page-break-inside: avoid;
    }
    .section-header {
      background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
      color: white;
      padding: 10px 16px;
      font-size: 16px;
      font-weight: 600;
      border-radius: 6px 6px 0 0;
      margin-bottom: 0;
    }
    .section-content {
      border: 1px solid #e2e8f0;
      border-top: none;
      padding: 16px;
      border-radius: 0 0 6px 6px;
      background: #fafafa;
    }
    .eligibility-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }
    .eligibility-item {
      background: white;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      padding: 12px;
    }
    .eligibility-item .label {
      font-size: 11px;
      color: #64748b;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 4px;
    }
    .eligibility-item .value {
      font-size: 16px;
      font-weight: 600;
      color: #1e40af;
    }
    .benefit-highlight {
      background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%);
      border: 2px solid #10b981;
      border-radius: 8px;
      padding: 16px;
      text-align: center;
      margin-bottom: 16px;
    }
    .benefit-highlight .amount {
      font-size: 28px;
      font-weight: 700;
      color: #059669;
    }
    .benefit-highlight .label {
      color: #065f46;
      font-size: 13px;
    }
    .action-step {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      background: white;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      padding: 12px;
      margin-bottom: 8px;
    }
    .action-step .number {
      background: #2563eb;
      color: white;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      font-weight: 600;
      flex-shrink: 0;
    }
    .action-step .content { flex: 1; }
    .action-step .title { font-weight: 600; font-size: 14px; }
    .action-step .desc { font-size: 12px; color: #64748b; }
    .action-step .contact {
      font-size: 12px;
      color: #2563eb;
      margin-top: 4px;
    }
    .checklist {
      columns: 2;
      column-gap: 20px;
    }
    .checklist-item {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      margin-bottom: 8px;
      break-inside: avoid;
      font-size: 13px;
    }
    .checkbox {
      width: 14px;
      height: 14px;
      border: 2px solid #94a3b8;
      border-radius: 3px;
      flex-shrink: 0;
      margin-top: 2px;
    }
    .footer {
      margin-top: 20px;
      padding-top: 16px;
      border-top: 1px solid #e2e8f0;
      font-size: 11px;
      color: #64748b;
      text-align: center;
    }
    .resources-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
    }
    .resource-card {
      background: white;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      padding: 12px;
      text-align: center;
    }
    .resource-card .name { font-weight: 600; font-size: 12px; }
    .resource-card .phone { color: #2563eb; font-size: 13px; font-weight: 500; }
    .resource-card .url { color: #64748b; font-size: 10px; word-break: break-all; }
    @media print {
      body { padding: 0.25in; }
      .no-print { display: none !important; }
    }
  </style>
</head>
<body>
  <div class="no-print" style="background: #dbeafe; padding: 12px 16px; border-radius: 8px; margin-bottom: 20px; text-align: center;">
    <strong>${strings.savePdfTip}</strong>
  </div>

  <div class="header">
    <h1>${strings.title}</h1>
    <div class="subtitle">${stateName} | ${careInfo.label}</div>
    <div class="date">${strings.generatedOn} ${currentDate}</div>
  </div>

  <!-- Eligibility Summary -->
  <div class="section">
    <div class="section-header">${strings.eligibilitySummary}</div>
    <div class="section-content">
      <div class="benefit-highlight">
        <div class="label">${strings.potentialBenefit}</div>
        <div class="amount">${formatCurrency(careInfo.cost)}${strings.perMonth}</div>
        <div class="label">${formatCurrency(careInfo.cost * 12)}${strings.perYear}</div>
      </div>
      <div class="eligibility-grid">
        <div class="eligibility-item">
          <div class="label">${strings.incomeLimit}</div>
          <div class="value">${stateProfile?.income_limit || '$2,901/month'}</div>
        </div>
        <div class="eligibility-item">
          <div class="label">${strings.assetLimit}</div>
          <div class="value">${stateProfile?.asset_limit || '$2,000'}</div>
        </div>
        <div class="eligibility-item">
          <div class="label">${strings.pathway}</div>
          <div class="value">${stateProfile?.has_qit ? strings.pathwayQIT : strings.pathwaySpendDown}</div>
        </div>
        <div class="eligibility-item">
          <div class="label">${strings.lookbackPeriod}</div>
          <div class="value">${stateProfile?.transfer_lookback_months || 60} ${strings.months}</div>
        </div>
      </div>
    </div>
  </div>

  <!-- What You Can Do Now -->
  <div class="section">
    <div class="section-header">${strings.whatYouCanDo}</div>
    <div class="section-content">
      ${actionSteps.map((step, i) => `
        <div class="action-step">
          <div class="number">${i + 1}</div>
          <div class="content">
            <div class="title">${step.title}</div>
            <div class="desc">${step.description}</div>
            <div class="contact">📞 ${step.phone} &nbsp;|&nbsp; 🔗 ${step.url}</div>
          </div>
        </div>
      `).join('')}
    </div>
  </div>

  <!-- Who Can Help -->
  <div class="section">
    <div class="section-header">${strings.whoCanHelp}</div>
    <div class="section-content">
      <div class="resources-grid">
        <div class="resource-card">
          <div class="name">${strings.eldercareLocator}</div>
          <div class="phone">1-800-677-1116</div>
          <div class="url">eldercare.acl.gov</div>
        </div>
        <div class="resource-card">
          <div class="name">${strings.shipMedicareHelp}</div>
          <div class="phone">1-877-839-2675</div>
          <div class="url">shiphelp.org</div>
        </div>
        <div class="resource-card">
          <div class="name">Benefits.gov</div>
          <div class="phone">${strings.checkEligibility}</div>
          <div class="url">benefits.gov</div>
        </div>
      </div>
    </div>
  </div>

  <!-- Document Checklist -->
  <div class="section">
    <div class="section-header">${strings.documentsToGather}</div>
    <div class="section-content">
      <div class="checklist">
        ${checklist.map(item => `
          <div class="checklist-item">
            <div class="checkbox"></div>
            <span>${item}</span>
          </div>
        `).join('')}
      </div>
    </div>
  </div>

  <div class="footer">
    <strong>${isSpanish ? 'Aviso:' : 'Disclaimer:'}</strong> ${strings.disclaimer}
    <br><br>
    ${strings.generatedBy} | ${currentDate}
  </div>
</body>
</html>
    `;

    // Create blob and trigger download
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const downloadUrl = URL.createObjectURL(blob);
    const fileName = isSpanish 
      ? `Plan_Medicaid_${stateName.replace(/\s+/g, '_')}.html`
      : `Medicaid_Action_Plan_${stateName.replace(/\s+/g, '_')}.html`;
    
    // Trigger download
    const downloadLink = document.createElement('a');
    downloadLink.href = downloadUrl;
    downloadLink.download = fileName;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
    
    // Also open in new tab for printing
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(htmlContent);
      printWindow.document.close();
      toast({
        title: isSpanish ? "Resumen Generado" : "Summary Generated",
        description: isSpanish 
          ? "Su plan de acción está listo para imprimir o guardar como PDF" 
          : "Your action plan is ready to print or save as PDF",
      });
    } else {
      toast({
        title: isSpanish ? "Archivo Descargado" : "File Downloaded",
        description: isSpanish 
          ? "Abra el archivo descargado e imprímalo" 
          : "Open the downloaded file and print it",
      });
    }
    
    // Cleanup
    URL.revokeObjectURL(downloadUrl);
    setLoading(false);
  };

  return (
    <Card className="mb-8 shadow-soft overflow-hidden">
      <div className="bg-gradient-to-r from-slate-700 to-slate-800 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-heading text-lg font-semibold text-white">
              Download Your Action Plan
            </h2>
          </div>
          <Badge className="bg-white/20 text-white border-0">
            1-Page Summary
          </Badge>
        </div>
      </div>

      <div className="p-5">
        <p className="text-muted-foreground mb-2">
          Get a clean, printable summary of your eligibility, action steps, and local resources—perfect for sharing with family or bringing to appointments.
        </p>
        <p className="text-sm text-slate-600/80 dark:text-slate-400/80 italic mb-5">
          📋 Having a plan on paper can make the process feel more manageable. Share it with family members so you're all on the same page.
        </p>

        {/* Preview of what's included */}
        <div className="grid sm:grid-cols-3 gap-4 mb-6">
          <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
            <CheckSquare className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-sm">Eligibility</p>
              <p className="text-xs text-muted-foreground">State limits & pathways</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
            <Phone className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-sm">Who Can Help</p>
              <p className="text-xs text-muted-foreground">Phone numbers & URLs</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
            <FileText className="w-5 h-5 text-violet-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-sm">Document Checklist</p>
              <p className="text-xs text-muted-foreground">What to gather</p>
            </div>
          </div>
        </div>

        {/* Download buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button 
            onClick={generatePrintableSummary}
            disabled={loading}
            className="flex-1 gap-2"
            size="lg"
          >
            {loading ? (
              <>
                <Sparkles className="w-5 h-5 animate-pulse" />
                Generating...
              </>
            ) : (
              <>
                <Download className="w-5 h-5" />
                Download 1-Page Summary
              </>
            )}
          </Button>
          <Button
            variant="outline"
            onClick={() => window.print()}
            className="gap-2"
            size="lg"
          >
            <Printer className="w-5 h-5" />
            Print This Page
          </Button>
        </div>

        <p className="text-xs text-muted-foreground mt-4 text-center">
          The summary opens in a new tab. Use your browser's print function (Ctrl+P / Cmd+P) to save as PDF.
        </p>
      </div>
    </Card>
  );
};
