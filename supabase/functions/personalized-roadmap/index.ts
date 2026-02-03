import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { MASTER_PROMPT, getStateName, buildFamilyContext, buildMultiConditionContext } from "../_shared/master-prompt.ts";
import { 
  getCorsHeaders, 
  checkRateLimit, 
  getClientIP, 
  rateLimitResponse, 
  validationErrorResponse,
  PersonalizedRoadmapSchema 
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
    const parseResult = PersonalizedRoadmapSchema.safeParse(rawBody);
    
    if (!parseResult.success) {
      return validationErrorResponse(parseResult.error, corsHeaders);
    }
    
    const { screenerData, language } = parseResult.data;
    
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    const stateName = getStateName(screenerData.state);
    const context = buildFamilyContext(screenerData);
    const multiConditionContext = buildMultiConditionContext(screenerData);

    const languageInstruction = language === 'es' 
      ? 'CRITICAL: You MUST respond entirely in Spanish. All sections, headings, and content must be in Spanish.'
      : 'Respond in English.';

    // Check if multiple conditions
    const conditionsSelected = screenerData.conditions_selected || [];
    const validConditions = conditionsSelected.filter((c: string) => c !== 'none' && c !== 'not_sure');
    const hasMultipleConditions = validConditions.length > 1;

    const roadmapPrompt = `${MASTER_PROMPT}

${languageInstruction}

${multiConditionContext}

⭐ ADDITIONAL CONTEXT: LEVEL OF CARE CRITERIA

Medicaid Long-Term Care services require meeting Nursing Home Level of Care (LOC):

1. Activities of Daily Living (ADLs):
   - Bathing, dressing, toileting, transferring, eating, managing incontinence
   - Needing help with 2+ ADLs typically indicates nursing-home level of care

2. Cognitive or Behavioral Needs:
   - Dementia (Alzheimer's, FTD, LBD, vascular dementia) may qualify even with intact physical abilities
   - Wandering, disorientation, safety risks, needing supervision, impaired judgment
   - IMPORTANT: Supervision due to cognitive impairment can meet Level of Care alone

3. Medical or Nursing Needs:
   - Wound care, tube feeding, injections, complex medication management

⭐ REQUIRED FORMAT - Use these exact sections:

## Eligibility Summary
[2-3 sentences clearly stating whether they likely qualify for Medicaid LTSS and why, based on their specific situation. Reference their ADL needs, cognitive status, income, and assets. ${hasMultipleConditions ? 'Acknowledge they have multiple conditions affecting care.' : ''} Be encouraging but honest. End with: "Let's look at what to do next."]

## Next Steps

### This Week
- [2-3 immediate, simple actions]
- Include: "Write down examples of daily tasks that are unsafe or need help"
- Include: "Contact your local Area Agency on Aging"

### Next Few Weeks
- [3-4 preparation steps]
- Include gathering documents (bank statements, medical records, ID)
- Include: "Ask the doctor for documentation of cognitive or functional decline"
- If married: Include reviewing spousal protections

### When Ready
- [Timeline and process for applying in ${stateName}]
- What to expect at the interview
- How long approval typically takes

## Asset Protection Tips
[4-6 specific strategies based on their income/asset level and marital status. Explain WHY each matters. Cover:]
- Spousal protections (CSRA, income rules) if married
- Home equity exemption for ${stateName}
- What counts as "countable" vs "exempt" assets
- Legal tools that may help (trusts, POA, etc.)
- When to talk to an elder law attorney

## What Families Often Face Next
[Based on their diagnosis and care stage, write a compassionate section describing 2-4 likely upcoming care or planning inflection points. ${hasMultipleConditions ? 'When multiple conditions are involved, care needs can change in less predictable ways - acknowledge this uncertainty.' : ''} Guidelines:]
- Connect symptoms or functional changes to care needs, not disease labels
- Highlight administrative or financial moments where planning ahead reduces stress
- Use phrases like "many families," "often," or "commonly," not predictions
- Avoid specific timelines like "in X months"
- Do not give medical or legal advice
- Keep the tone steady, reassuring, and practical
- Help them anticipate without alarming them

## Care Journey Guidance
[3-4 paragraphs about how their care needs may evolve over time, based on their specific diagnosis/condition. ${hasMultipleConditions ? 'Address how multiple conditions may interact and why coordinated care planning is valuable.' : ''} Cover:]
- What benefits or options are available now
- How needs typically change with their condition
- When to reassess care settings (home → assisted living → nursing home)
- How Medicaid can flex with changing needs
- Respite care and caregiver support options

## Warnings and Pitfalls to Avoid
[5-6 specific warnings based on their scenario. Use a ⚠️ icon for each. Explain WHY each matters:]
- ⚠️ Gifting or transferring assets within 5 years (lookback period)
- ⚠️ Waiting too long to apply
- ⚠️ Not documenting care needs properly
- ⚠️ Ignoring estate recovery rules
- ⚠️ Missing deadlines or paperwork
- ⚠️ Not protecting the family home properly

## Supportive Encouragement
[3-4 sentences of genuine encouragement. Acknowledge how difficult this journey is. ${hasMultipleConditions ? 'Validate that managing multiple conditions is especially complex.' : ''} Normalize their feelings. Remind them they're doing the right thing by planning ahead. End with: "You're not alone in this. We'll take it one step at a time."]

## Important Notice
This plan is generated based on your answers, state rules, and typical care patterns for families with similar needs. ${hasMultipleConditions ? 'When more than one condition is involved, care needs can change in less predictable ways. ' : ''}This tool provides educational information about Medicaid rules. Only your state Medicaid office can make a final decision about eligibility. Rules change. Please check with local Medicaid offices, your Area Agency on Aging, or an elder law attorney in ${stateName} before making major decisions.`;

    console.log(`Generating personalized roadmap for ${clientIP}: ${screenerData.state}, Language: ${language}`);

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: roadmapPrompt },
          { role: "user", content: context }
        ],
        temperature: 0.7,
        max_tokens: 5000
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
    const roadmap = data.choices[0].message.content;

    console.log('Roadmap generated successfully');

    return new Response(JSON.stringify({ roadmap }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (error) {
    console.error('Roadmap generation error:', error);
    return new Response(JSON.stringify({ 
      error: error instanceof Error ? error.message : "Unknown error" 
    }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
