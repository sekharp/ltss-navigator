// API service functions for LTSS Coach

// API service functions for LTSS Coach

export { evaluateEligibility, submitFeedback } from "@/pages/api/evaluate";

// Additional API functions can be added here
export const downloadPDF = async (evaluationData: any) => {
  // Get user's intake data for personalization
  const intakeData = sessionStorage.getItem('ltss-intake');
  const intake = intakeData ? JSON.parse(intakeData) : null;
  
  // Get current language for translations
  const language = localStorage.getItem('ltss-language') || 'en';
  
  // Generate PDF-formatted content with required footer
  const pdfContent = generatePDFPlan(evaluationData, intake, language);
  
  // Create blob and download
  const blob = new Blob([pdfContent], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement('a');
  a.href = url;
  a.download = language === 'es' ? 'Plan-de-Accion-LTSS.txt' : 'LTSS-Action-Plan.txt';
  a.click();
  
  URL.revokeObjectURL(url);
};

const generatePDFPlan = (evaluation: any, intake: any, language: string = 'en') => {
  const isSpanish = language === 'es';
  
  const stateNames: Record<string, string> = {
    'FL': isSpanish ? 'Florida' : 'Florida',
    'NY': isSpanish ? 'Nueva York' : 'New York', 
    'TX': isSpanish ? 'Texas' : 'Texas',
    'CA': isSpanish ? 'California' : 'California'
  };
  
  const stateName = stateNames[intake?.state] || intake?.state || (isSpanish ? 'Su Estado' : 'Your State');
  const timestamp = new Date().toLocaleDateString(isSpanish ? 'es-ES' : 'en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  if (isSpanish) {
    return `
================================================================================
                          PLAN DE ACCIÓN LTSS COACH
                    Guía de Planificación de Cuidado a Largo Plazo de Medicaid
================================================================================

GENERADO PARA: Residente de ${stateName}
FECHA: ${timestamp}

================================================================================
SU CAMINO PROBABLE DE MEDICAID
================================================================================

TIPO DE CAMINO: ${evaluation.likely_path?.replace(/_/g, ' ').toUpperCase()}

RESUMEN: ${evaluation.reason}

FACTORES CLAVE EN SU SITUACIÓN:
${evaluation.key_flags?.map((flag: string) => `• ${flag.replace(/_/g, ' ')}`).join('\n') || '• Se aplican factores de elegibilidad estándar'}

${evaluation.blocking_factors?.length > 0 ? `
BARRERAS POTENCIALES A ABORDAR:
${evaluation.blocking_factors.map((factor: string) => `• ${factor.replace(/_/g, ' ')}`).join('\n')}
` : ''}

================================================================================
SUS PRÓXIMOS 3 PASOS
================================================================================

${evaluation.next_steps?.slice(0, 3).map((step: string, index: number) => 
`${index + 1}. ${step}`).join('\n\n') || 'No hay pasos disponibles'}

================================================================================
LISTA DE PREPARACIÓN
================================================================================

Reúna estos documentos e información:

${evaluation.checklist?.map((item: string) => `☐ ${item}`).join('\n') || 'Se aplica la lista de documentación estándar'}

================================================================================
CONTACTOS CLAVE Y REFERENCIAS
================================================================================

CENTRO DE RECURSOS PARA EL ENVEJECIMIENTO Y DISCAPACIDAD (ADRC)
${evaluation.referrals?.adrc_or_aaa?.[0] ? 
`Organización: ${evaluation.referrals.adrc_or_aaa[0].name}
Teléfono: ${evaluation.referrals.adrc_or_aaa[0].phone}
Sitio web: ${evaluation.referrals.adrc_or_aaa[0].url}` : 
'Contacte su ADRC local para asistencia'}

ASESORAMIENTO DE SEGURO DE SALUD (SHIP/SHINE)
${evaluation.referrals?.ship?.[0] ? 
`Organización: ${evaluation.referrals.ship[0].name}
Teléfono: ${evaluation.referrals.ship[0].phone}
Sitio web: ${evaluation.referrals.ship[0].url}` : 
'Contacte su programa SHIP estatal para orientación sobre Medicare'}

ASISTENCIA LEGAL
${evaluation.referrals?.legal_aid?.[0] ? 
`Organización: ${evaluation.referrals.legal_aid[0].name}
Teléfono: ${evaluation.referrals.legal_aid[0].phone}
Sitio web: ${evaluation.referrals.legal_aid[0].url}` : 
'Contacte su organización de asistencia legal local'}

APOYO PARA LA VIDA INDEPENDIENTE
${evaluation.referrals?.cil?.[0] ? 
`Organización: ${evaluation.referrals.cil[0].name}
Teléfono: ${evaluation.referrals.cil[0].phone}
Sitio web: ${evaluation.referrals.cil[0].url}` : 
'Contacte su Centro para la Vida Independiente local'}

================================================================================
VALOR ESTIMADO DE PROTECCIÓN FAMILIAR
================================================================================

A través de la planificación adecuada de LTSS de Medicaid, las familias típicamente protegen:
• $500.000 - $1.000.000+ en valor total
• Preservación del patrimonio del hogar de la recuperación del patrimonio
• Acceso a beneficios de atención cubiertos por Medicaid
• Protección de los ingresos y la salud del cuidador familiar

================================================================================
DESCARGOS DE RESPONSABILIDAD LEGALES IMPORTANTES
================================================================================

ORIENTACIÓN EDUCATIVA SOLAMENTE - NO ES ASESORAMIENTO LEGAL

Este plan proporciona información educativa sobre la planificación de cuidado a largo plazo 
de Medicaid basada en reglas generales del programa y sus respuestas. Esto NO es asesoramiento 
legal y no crea una relación abogado-cliente.

• Las reglas de Medicaid varían por estado y cambian frecuentemente
• Las circunstancias individuales pueden afectar la elegibilidad de manera diferente
• Consulte con profesionales calificados antes de tomar decisiones financieras
• Contacte las oficinas oficiales de Medicaid del estado para detalles actuales del programa
• Esta orientación no garantiza ningún resultado específico

Para información oficial del programa, contacte su oficina de Medicaid estatal o las 
organizaciones listadas arriba.

================================================================================
Creado por LTSS Coach - Navegador de Cuidado a Largo Plazo de Medicaid
No afiliado con agencias gubernamentales
Visite: ltsscoach.com | Generado: ${timestamp}
================================================================================
    `.trim();
  }

  return `
================================================================================
                          LTSS COACH ACTION PLAN
                    Medicaid Long-Term Care Planning Guide
================================================================================

GENERATED FOR: ${stateName} Resident
DATE: ${timestamp}

================================================================================
YOUR LIKELY MEDICAID PATH
================================================================================

PATH TYPE: ${evaluation.likely_path?.replace(/_/g, ' ').toUpperCase()}

SUMMARY: ${evaluation.reason}

KEY FACTORS IN YOUR SITUATION:
${evaluation.key_flags?.map((flag: string) => `• ${flag.replace(/_/g, ' ')}`).join('\n') || '• Standard eligibility factors apply'}

${evaluation.blocking_factors?.length > 0 ? `
POTENTIAL BARRIERS TO ADDRESS:
${evaluation.blocking_factors.map((factor: string) => `• ${factor.replace(/_/g, ' ')}`).join('\n')}
` : ''}

================================================================================
YOUR NEXT 3 STEPS
================================================================================

${evaluation.next_steps?.slice(0, 3).map((step: string, index: number) => 
`${index + 1}. ${step}`).join('\n\n') || 'No steps available'}

================================================================================
PREPARATION CHECKLIST
================================================================================

Gather these documents and information:

${evaluation.checklist?.map((item: string) => `☐ ${item}`).join('\n') || 'Standard documentation checklist applies'}

================================================================================
KEY CONTACTS & REFERRALS
================================================================================

AGING & DISABILITY RESOURCE CENTER (ADRC)
${evaluation.referrals?.adrc_or_aaa?.[0] ? 
`Organization: ${evaluation.referrals.adrc_or_aaa[0].name}
Phone: ${evaluation.referrals.adrc_or_aaa[0].phone}
Website: ${evaluation.referrals.adrc_or_aaa[0].url}` : 
'Contact your local ADRC for assistance'}

HEALTH INSURANCE COUNSELING (SHIP/SHINE)
${evaluation.referrals?.ship?.[0] ? 
`Organization: ${evaluation.referrals.ship[0].name}
Phone: ${evaluation.referrals.ship[0].phone}
Website: ${evaluation.referrals.ship[0].url}` : 
'Contact your state SHIP program for Medicare guidance'}

LEGAL ASSISTANCE
${evaluation.referrals?.legal_aid?.[0] ? 
`Organization: ${evaluation.referrals.legal_aid[0].name}
Phone: ${evaluation.referrals.legal_aid[0].phone}
Website: ${evaluation.referrals.legal_aid[0].url}` : 
'Contact your local legal aid organization'}

INDEPENDENT LIVING SUPPORT
${evaluation.referrals?.cil?.[0] ? 
`Organization: ${evaluation.referrals.cil[0].name}
Phone: ${evaluation.referrals.cil[0].phone}
Website: ${evaluation.referrals.cil[0].url}` : 
'Contact your local Center for Independent Living'}

================================================================================
ESTIMATED FAMILY PROTECTION VALUE
================================================================================

Through proper Medicaid LTSS planning, families typically protect:
• $500,000 - $1,000,000+ in total value
• Home equity preservation from estate recovery
• Access to Medicaid-covered care benefits
• Protection of family caregiver income and health

================================================================================
IMPORTANT LEGAL DISCLAIMERS
================================================================================

EDUCATIONAL GUIDANCE ONLY - NOT LEGAL ADVICE

This plan provides educational information about Medicaid long-term care 
planning based on general program rules and your responses. This is NOT legal 
advice and does not create an attorney-client relationship.

• Medicaid rules vary by state and change frequently
• Individual circumstances may affect eligibility differently
• Consult with qualified professionals before making financial decisions
• Contact official state Medicaid offices for current program details
• This guidance does not guarantee any specific outcomes

For official program information, contact your state Medicaid office or the 
organizations listed above.

================================================================================
Created by LTSS Coach - Medicaid Long-Term Care Navigator
Not affiliated with government agencies
Visit: ltsscoach.com | Generated: ${timestamp}

Educational info only • Not legal advice • We do not submit applications • Verify with official sources • Nonprofit referrers not responsible • © MyFriendBen ${new Date().getFullYear()}
================================================================================
  `.trim();
};