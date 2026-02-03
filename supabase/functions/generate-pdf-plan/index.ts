import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { 
  getCorsHeaders, 
  checkRateLimit, 
  getClientIP, 
  rateLimitResponse, 
  validationErrorResponse,
  GeneratePdfPlanSchema 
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
    const parseResult = GeneratePdfPlanSchema.safeParse(rawBody);
    
    if (!parseResult.success) {
      return validationErrorResponse(parseResult.error, corsHeaders);
    }
    
    const { screenerData, roadmap, savingsData, referrals } = parseResult.data;
    
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    const stateNames: Record<string, string> = {
      'FL': 'Florida', 'NY': 'New York', 'TX': 'Texas', 'CA': 'California',
      'PA': 'Pennsylvania', 'OH': 'Ohio', 'MI': 'Michigan', 'IL': 'Illinois',
      'GA': 'Georgia', 'NC': 'North Carolina'
    };

    const context = `
Generate a comprehensive PDF-ready plan document based on this family's information:

FAMILY PROFILE:
- State: ${stateNames[screenerData.state] || screenerData.state}
- Marital Status: ${screenerData.marital_status || 'Not specified'}
- Income Range: ${screenerData.income_bucket || 'Not specified'}
- Assets Range: ${screenerData.assets_bucket || 'Not specified'}
- Care Setting: ${screenerData.setting || 'Not specified'}
- Homeowner: ${screenerData.homeowner ? 'Yes' : 'No'}
- Recent Transfers: ${screenerData.transfers_60mo ? 'Yes' : 'No'}

PERSONALIZED ROADMAP:
${roadmap}

SAVINGS PROJECTION:
- Total Potential Savings: $${savingsData?.totalSavings?.toLocaleString() || 'Not calculated'}
- Medicaid Benefit: $${savingsData?.breakdown?.medicaidBenefit?.toLocaleString() || 'Not calculated'}
- Asset Protection: $${savingsData?.breakdown?.assetProtection?.toLocaleString() || 'Not calculated'}

PREPARATION CHECKLIST (include ALL items):
${screenerData.checklist ? screenerData.checklist.map((item: string) => `- ${item}`).join('\n') : 'Standard preparation items for this situation type'}

REFERRAL CONTACTS:
${referrals?.map((ref: { name: string; phone?: string; website?: string }) => `- ${ref.name}: ${ref.phone || 'No phone'} | ${ref.website || 'No website'}`).join('\n') || 'None provided'}
`;

    const systemPrompt = `Make a PDF document for this family's Medicaid care plan. Use simple words families can understand.

Format as clean HTML that can be turned into PDF:

WHAT TO INCLUDE:
1. Header with title and date
2. Family info summary
3. Care plan (from computer analysis)
4. Money that could be saved
5. Complete list of what to gather (include ALL items)
6. Next steps timeline
7. Local help with phone numbers
8. Important info

HOW TO WRITE:
- Use words a 6th grader can read
- Keep sentences short
- No jargon - say "qualify" not "eligibility"
- Say "find out if you qualify" not "navigate"
- Say "money" not "assets"
- Be factual and neutral - not chatty

FORMAT:
- Clear headings
- Use bullet points and numbered lists
- Tables for money comparisons
- Add space for readability
- Easy to print

CHECKLIST:
- Include ALL items from the list
- Format with checkboxes
- Group similar items together
- Make items clear and easy to do

Return clean HTML ready for PDF.`;

    console.log(`Generating PDF plan for ${clientIP}: ${screenerData.state}`);

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: context }
        ],
        temperature: 0.5,
        max_tokens: 2500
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
    const pdfContent = data.choices[0].message.content;

    return new Response(JSON.stringify({ pdfContent }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (error) {
    console.error('PDF generation error:', error);
    return new Response(JSON.stringify({ 
      error: error instanceof Error ? error.message : "Unknown error" 
    }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
