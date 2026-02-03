import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { MASTER_PROMPT, getStateName } from "../_shared/master-prompt.ts";
import { 
  getCorsHeaders, 
  checkRateLimit, 
  getClientIP, 
  rateLimitResponse, 
  validationErrorResponse,
  ReferralReasoningSchema 
} from "../_shared/security.ts";

serve(async (req) => {
  const corsHeaders = getCorsHeaders(req);
  
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  // Rate limiting
  const clientIP = getClientIP(req);
  const rateCheck = checkRateLimit(clientIP);
  if (!rateCheck.allowed) {
    console.warn(`Rate limit exceeded for IP: ${clientIP}`);
    return rateLimitResponse(corsHeaders);
  }

  try {
    // Parse and validate input
    const rawBody = await req.json();
    const parseResult = ReferralReasoningSchema.safeParse(rawBody);
    
    if (!parseResult.success) {
      return validationErrorResponse(parseResult.error, corsHeaders);
    }
    
    const { screenerData, language } = parseResult.data;
    
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    const stateName = getStateName(screenerData.state);
    
    // Determine asset complexity
    const hasHighAssets = ['over_100k', '500k_plus', '1m_plus'].includes(screenerData.assets_bucket || '');
    const hasHome = screenerData.homeowner === true;
    const isMarried = screenerData.marital_status === 'married_community_spouse';
    const hasTransfers = screenerData.transfers_60mo === true;
    const isVeteran = screenerData.veteran_status === 'yes';
    
    // Get health conditions - support both new and legacy formats
    const conditionsSelected = screenerData.conditions_selected || [];
    const healthConditions = conditionsSelected.length > 0 
      ? conditionsSelected 
      : (screenerData.health_conditions?.secondary_conditions || []);
    
    const validConditions = healthConditions.filter((c: string) => c !== 'none' && c !== 'not_sure');
    const hasMultipleConditions = validConditions.length > 1;
    
    const hasDementia = validConditions.some((c: string) => 
      ['alzheimers', 'ftd_bvftd', 'ftd_ppa', 'lewy_body', 'parkinsons', 'vascular_dementia', 'dementia_other', 'huntingtons', 'psp', 'cbd'].includes(c)
    );
    
    const assetComplexity = (hasHighAssets || hasHome || isMarried || hasTransfers) ? 'higher' : 'lower';

    const languageInstruction = language === 'es' 
      ? 'CRITICAL: You MUST respond entirely in Spanish. All sections, headings, and content must be in Spanish.'
      : 'Respond in English.';

    const context = `
USER INFORMATION:
- State: ${stateName}
- Marital Status: ${isMarried ? 'Married (with community spouse)' : screenerData.marital_status || 'Not specified'}
- Home Ownership: ${hasHome ? 'Yes' : 'No'}
- Asset Complexity: ${assetComplexity} (Assets: ${screenerData.assets_bucket || 'Not specified'}, Home: ${hasHome ? 'Yes' : 'No'}, Married: ${isMarried ? 'Yes' : 'No'}, Recent Transfers: ${hasTransfers ? 'Yes' : 'No'})
- Diagnosis/Conditions: ${validConditions.length > 0 ? validConditions.join(', ') : 'Not specified'}
- Multiple Conditions: ${hasMultipleConditions ? 'Yes - care coordination may be more complex' : 'No'}
- Has Dementia: ${hasDementia ? 'Yes' : 'No'}
- Care Need Level: ${screenerData.need_level || 'medium'}
- Veteran Status: ${isVeteran ? 'Yes' : 'No'}
- Income Range: ${screenerData.income_bucket || 'Not specified'}
- Recent Asset Transfers (past 5 years): ${hasTransfers ? 'Yes' : 'No or Not Sure'}
`;

    const referralPrompt = `${MASTER_PROMPT}

${languageInstruction}

⭐ REFERRAL REASONING SPECIFIC INSTRUCTIONS

CRITICAL OUTPUT FORMAT RULES:
- Output ONLY the referral recommendations - NO introductory text, NO background explanations, NO general information about Medicaid
- Start your response DIRECTLY with the first "## Why You Might Consider..." heading
- Write 2-4 referral recommendation sections ONLY
- Each section MUST use EXACTLY this heading format: "## Why You Might Consider Talking to [Helper Type]"
- Do NOT use ### headings - use ## only
- Keep each recommendation to 2-3 sentences

For each recommendation:
- Explain why this help may be relevant to the user's situation based on their specific details
- ${hasMultipleConditions ? 'If multiple conditions are involved, mention that coordinating care across conditions can benefit from professional guidance.' : ''}
- Clarify whether the help is free or paid
- Mention whether it's a good first step, or commonly used before/after applying

⭐ HELPER TYPES TO CONSIDER (pick 2-4 most relevant):

1. **Your Local Aging Office** - ALWAYS include first (FREE)
2. **Legal Aid** - If lower income (FREE)
3. **SHIP Counselor** - If Medicare/Medicaid coordination needed (FREE)  
4. **Elder Law Attorney** - If married, homeowner, or higher assets (PAID)
5. **Veterans Benefits Specialist** - ONLY if veteran
6. **Alzheimer's/Dementia Support** - ONLY if dementia diagnosis

⭐ REQUIRED OUTPUT FORMAT (follow exactly):

## Why You Might Consider Talking to Your Local Aging Office

This is a great first step because they offer free help with Medicaid applications and can connect you with local resources. Since you're caring for someone with care needs, they can also help you find respite care and support services — all at no cost.

## Why You Might Consider Talking to an Elder Law Attorney

Because you are married and own a home, Medicaid rules include protections that can affect how much your spouse can keep and how your home is treated long-term. Many families choose to talk with an elder law attorney to understand these protections before applying, especially if they want to plan ahead. This is a paid service, but many attorneys offer a first consultation at a set fee.

⭐ WHAT NOT TO DO

- Do not list ALL helper types — only the most relevant 2-4
- Do not use fear-based language ("you could lose everything")
- Do not imply they must hire anyone
- Do not give legal, financial, or medical advice
- Do not guarantee outcomes`;

    console.log(`Generating referral reasoning for ${clientIP}: ${screenerData.state}, Language: ${language}`);

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: referralPrompt },
          { role: "user", content: context }
        ],
        temperature: 0.6,
        max_tokens: 1500
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limits exceeded, please try again later." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Payment required, please add funds to your Lovable AI workspace." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(JSON.stringify({ error: "AI gateway error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await response.json();
    const reasoning = data.choices[0].message.content;

    console.log('Referral reasoning generated successfully');

    return new Response(JSON.stringify({ reasoning }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (error) {
    console.error('Referral reasoning error:', error);
    return new Response(JSON.stringify({ 
      error: error instanceof Error ? error.message : "Unknown error" 
    }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
