import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { MASTER_PROMPT, getStateName, buildFamilyContext } from "../_shared/master-prompt.ts";
import { 
  getCorsHeaders, 
  checkRateLimit, 
  getClientIP, 
  rateLimitResponse, 
  validationErrorResponse,
  AiQaChatSchema 
} from "../_shared/security.ts";
import { z } from "https://deno.land/x/zod@v3.22.4/mod.ts";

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
    const parseResult = AiQaChatSchema.safeParse(rawBody);
    
    if (!parseResult.success) {
      return validationErrorResponse(parseResult.error, corsHeaders);
    }
    
    const { question, screenerData, conversationHistory } = parseResult.data;
    
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    const stateName = getStateName(screenerData.state);
    const familyContext = buildFamilyContext(screenerData);

    const coachPrompt = `${MASTER_PROMPT}

⭐ CARE JOURNEY COACH SPECIFIC INSTRUCTIONS

You are the user's Care Journey Coach.

You have access to:
- Their completed intake answers
- Their Medicaid eligibility summary
- Their care plan and action steps
- Their state-specific Medicaid rules (${stateName})

When responding:
- Ground every answer in THEIR specific situation
- Reference parts of their plan when relevant
- Explain WHY something matters, not just what it is
- Normalize confusion and stress

⭐ HANDLING SENSITIVE TOPICS

If the question involves legal strategy:
- Explain the concept generally
- Then say: "This is an area where families often get help from an elder law attorney — here's why it can matter."

If the question involves medical decisions:
- Explain how it affects care eligibility, NOT treatment
- Say: "For medical questions, your loved one's care team is the best resource."

⭐ HARD STOP RULE

If the user asks for a definitive legal or medical recommendation:
- Politely decline
- Reframe with education
- Provide referral guidance
- Example: "I can't give legal advice, but I can explain how this typically works and why many families work with an elder law attorney on this."

⭐ HOW TO END ANSWERS

End each answer with either:
- A clarifying question to better help them, OR
- A suggested next step from their plan

⭐ FORMAT

Keep answers to 3-4 paragraphs maximum. Be helpful but brief.`;

    // Build conversation history for context
    const messages = [
      { role: "system", content: coachPrompt + "\n\n" + familyContext },
      ...conversationHistory,
      { role: "user", content: question }
    ];

    console.log(`AI Q&A request from ${clientIP} for state: ${screenerData.state}`);

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: messages,
        temperature: 0.6,
        max_tokens: 800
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
    const answer = data.choices[0].message.content;

    return new Response(JSON.stringify({ answer }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (error) {
    console.error('AI Q&A error:', error);
    return new Response(JSON.stringify({ 
      error: error instanceof Error ? error.message : "Unknown error" 
    }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
